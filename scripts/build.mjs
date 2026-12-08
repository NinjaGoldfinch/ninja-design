#!/usr/bin/env node
// Generates every derived file from tokens/tokens.json.
//
//   node scripts/build.mjs           write the generated files
//   node scripts/build.mjs --check   fail if any generated file is out of date
//
// No dependencies, on purpose: this package installs nothing.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const source = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const problems = [];

// ---------------------------------------------------------------- validation

const GROUP_ORIGINS = ['site', 'tailwind-default'];
// `site-root`: the site declares it on `:root` in its base layer, not in `@theme`.
const TOKEN_ORIGINS = [...GROUP_ORIGINS, 'site-root'];

const seen = new Set();
for (const group of source.groups) {
	if (!GROUP_ORIGINS.includes(group.origin)) {
		problems.push(`group ${group.id}: origin must be "site" or "tailwind-default"`);
	}
	for (const token of group.tokens) {
		if (!/^--[a-z0-9]+(-[a-z0-9]+)*(--[a-z-]+)?$/.test(token.name)) {
			problems.push(`${token.name}: not a valid token name`);
		}
		if (seen.has(token.name)) problems.push(`${token.name}: declared twice`);
		seen.add(token.name);
		if (!token.value || !token.use) problems.push(`${token.name}: needs a value and a use`);
		if (token.origin !== undefined && !TOKEN_ORIGINS.includes(token.origin)) {
			problems.push(`${token.name}: origin must be one of ${TOKEN_ORIGINS.join(', ')}`);
		}
	}
}

/** Where a token comes from: its own origin, or its group's. */
const originOf = (group, token) => token.origin ?? group.origin;

// -------------------------------------------------------------------- colour

/** `oklch(L C h)` to linear sRGB, by Björn Ottosson's OKLab matrices. */
function oklchToLinear(value) {
	const m = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(value);
	if (!m) return null;
	const [L, C, h] = [Number(m[1]), Number(m[2]), (Number(m[3]) * Math.PI) / 180];
	const a = C * Math.cos(h);
	const b = C * Math.sin(h);
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s
	];
}

const inGamut = (rgb) => rgb.every((c) => c >= -0.0005 && c <= 1.0005);
const clamp = (c) => Math.min(1, Math.max(0, c));
const encode = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const toHex = (rgb) =>
	'#' +
	rgb
		.map((c) =>
			Math.round(encode(clamp(c)) * 255)
				.toString(16)
				.padStart(2, '0')
		)
		.join('');
const luminance = (rgb) => {
	const [r, g, b] = rgb.map(clamp);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** WCAG 2 contrast ratio between two linear sRGB colours. */
const contrast = (x, y) => {
	const [hi, lo] = [luminance(x), luminance(y)].sort((p, q) => q - p);
	return (hi + 0.05) / (lo + 0.05);
};

/**
 * `color-mix(in oklab, var(--color-x) N%, transparent)`: the site's lines. It
 * is the colour `x` at N% alpha, so what is seen depends on what is behind it.
 */
function parseMix(value) {
	const m = /^color-mix\(in oklab, var\(--color-([a-z0-9-]+)\) ([\d.]+)%, transparent\)$/.exec(value);
	return m ? { base: m[1], alpha: Number(m[2]) / 100 } : null;
}

const colours = source.groups.find((g) => g.id === 'colour').tokens.map((token) => {
	const linear = oklchToLinear(token.value);
	const mix = linear ? null : parseMix(token.value);
	if (!linear && !mix) {
		problems.push(
			`${token.name}: "${token.value}" is neither oklch(L C h) nor color-mix(in oklab, var(--color-x) N%, transparent)`
		);
	}
	return { ...token, linear, mix, short: token.name.replace('--color-', '') };
});

for (const c of colours) {
	if (c.mix && !colours.some((other) => other.short === c.mix.base && other.linear)) {
		problems.push(`${c.name}: mixes --color-${c.mix.base}, which is not an oklch() colour token`);
	}
}

for (const pair of source.pairs) {
	for (const short of [pair.text, pair.background]) {
		if (!colours.some((c) => c.short === short && c.linear)) {
			problems.push(`pairs: ${short} is not an oklch() colour token`);
		}
	}
}

if (problems.length > 0) {
	console.error(problems.map((p) => `tokens.json: ${p}`).join('\n'));
	process.exit(1);
}

const linearOf = (short) => colours.find((c) => c.short === short).linear;
const ratio = (n) => `${n.toFixed(2)}:1`;

const decode = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
/** A mix drawn over a background, as a browser draws it: blended in encoded sRGB. */
const over = (mix, background) => {
	const top = linearOf(mix.base).map((c) => encode(clamp(c)));
	const under = linearOf(background).map((c) => encode(clamp(c)));
	return top.map((c, i) => decode(mix.alpha * c + (1 - mix.alpha) * under[i]));
};

/** The backgrounds a colour is measured on. */
const GROUNDS = ['bg', 'surface', 'raised'];

// ------------------------------------------------------------ generated files

const banner = (comment) =>
	[
		`ninja-design ${pkg.version}`,
		'Generated from tokens/tokens.json by scripts/build.mjs. Do not edit by hand.',
		...comment
	]
		.map((line) => (line ? ` * ${line}` : ' *'))
		.join('\n');

const declarations = (tokens, indent = '\t') =>
	tokens.map((t) => `${indent}--${t.name.slice(2)}: ${t.value};`).join('\n');

const tokensCss = `/*
${banner([
	'',
	'Every token as a plain custom property, for a project that does not use',
	'Tailwind. A Tailwind project imports theme.css instead, not both.'
])}
 */

:root {
${source.groups.map((g) => `\t/* ${g.title} */\n${declarations(g.tokens)}`).join('\n\n')}
}
`;

/** A group's tokens that the site declares in the given place, under the group's title. */
const declaredIn = (origin) =>
	source.groups
		.map((g) => ({ title: g.title, tokens: g.tokens.filter((t) => originOf(g, t) === origin) }))
		.filter((g) => g.tokens.length > 0);

const themeCss = `/*
${banner([
	'',
	"What the site declares in its own theme, for a project that uses Tailwind 4:",
	'',
	"    @import 'tailwindcss';",
	"    @import 'ninja-design/theme.css';",
	'',
	'This gives the utilities bg-surface, text-text-2, border-border-strong,',
	'rounded-md, text-13, font-mono and so on. The sizes, weights, spacing and',
	"shadows that are Tailwind's own defaults are not repeated here.",
	'',
	'The fonts are named, not loaded: the project loads IBM Plex Sans and IBM',
	'Plex Mono at weights 400 and 500.'
])}
 */

@theme {
${declaredIn('site')
	.map((g) => `\t/* ${g.title} */\n${declarations(g.tokens)}`)
	.join('\n\n')}
}

/* On :root and outside the theme, as the site has it. */
@layer base {
	:root {
${declaredIn('site-root')
	.map((g) => declarations(g.tokens, '\t\t'))
	.join('\n')}
	}
}
`;

const b = source.baseline;
const md = [];
md.push('# Token reference');
md.push('');
md.push(
	'Generated from [`tokens/tokens.json`](../tokens/tokens.json) by `scripts/build.mjs`. Do not edit by hand.'
);
md.push('');
md.push(
	`The tokens marked "site" are those of \`${b.file}\` in \`${b.repository}\` at commit \`${b.commit.slice(0, 7)}\` (${b.committed}), read on ${b.read}. Those marked "Tailwind" are defaults of Tailwind ${b.tailwind}, the version the site locks, read from its \`theme.css\`.`
);
for (const group of source.groups) {
	md.push('');
	md.push(`## ${group.title}`);
	md.push('');
	md.push(group.note);
	md.push('');
	if (group.id === 'colour') {
		md.push(`| Token | Value | sRGB | ${GROUNDS.map((g) => `On \`${g}\``).join(' | ')} | Use |`);
		md.push(`|---|---|---|${GROUNDS.map(() => '---').join('|')}|---|`);
		for (const c of colours.filter((c) => c.linear)) {
			const hex = toHex(c.linear) + (inGamut(c.linear) ? '' : ' (clipped)');
			md.push(
				`| \`${c.name}\` | \`${c.value}\` | \`${hex}\` | ${GROUNDS.map((g) => ratio(contrast(c.linear, linearOf(g)))).join(' | ')} | ${c.use} |`
			);
		}
		md.push('');
		md.push(
			'The sRGB column is the nearest hex value, for the places that cannot take `oklch()`, such as a window background set in a configuration file. The token is the `oklch()` value; the hex is derived from it and is never the source.'
		);
		md.push('');
		md.push(
			'The contrast columns are WCAG 2 ratios of the token as text on that background, computed by the build. A ratio of 1.00:1 is the token on itself.'
		);
		md.push('');
		md.push('### Lines');
		md.push('');
		md.push(
			'A line is a colour mixed into transparent, so it is that colour at that alpha and what is seen depends on what is behind it. Each cell is the line as drawn over that background, and its contrast against that background.'
		);
		md.push('');
		md.push(`| Token | Value | ${GROUNDS.map((g) => `Over \`${g}\``).join(' | ')} | Use |`);
		md.push(`|---|---|${GROUNDS.map(() => '---').join('|')}|---|`);
		for (const c of colours.filter((c) => c.mix)) {
			const cells = GROUNDS.map((g) => {
				const drawn = over(c.mix, g);
				return `\`${toHex(drawn)}\` ${ratio(contrast(drawn, linearOf(g)))}`;
			});
			md.push(`| \`${c.name}\` | \`${c.value}\` | ${cells.join(' | ')} | ${c.use} |`);
		}
		md.push('');
		md.push('### Pairs that put dark text on a colour');
		md.push('');
		md.push('| Text | Background | Ratio | Where |');
		md.push('|---|---|---|---|');
		for (const pair of source.pairs) {
			md.push(
				`| \`${pair.text}\` | \`${pair.background}\` | ${ratio(contrast(linearOf(pair.text), linearOf(pair.background)))} | ${pair.where} |`
			);
		}
	} else {
		md.push('| Token | Value | From | Use |');
		md.push('|---|---|---|---|');
		for (const t of group.tokens) {
			const from = originOf(group, t) === 'tailwind-default' ? 'Tailwind' : 'site';
			md.push(`| \`${t.name}\` | \`${t.value}\` | ${from} | ${t.use} |`);
		}
	}
}
md.push('');
md.push('## Breakpoints');
md.push('');
md.push(
	'Reference only: a custom property cannot be used in a media query, so these are not variables. The site uses these two and no others.'
);
md.push('');
md.push('| Name | Minimum width |');
md.push('|---|---|');
for (const [name, width] of Object.entries(source.breakpoints)) {
	if (!name.startsWith('$')) md.push(`| \`${name}\` | \`${width}\` |`);
}
md.push('');
const tokensMd = md.join('\n');

const previewData = {
	version: pkg.version,
	baseline: b,
	colours: colours.map((c) => {
		// A line is shown as it is drawn over the page.
		const drawn = c.linear ?? over(c.mix, 'bg');
		return {
			name: c.name,
			value: c.value,
			hex: toHex(drawn),
			onBg: ratio(contrast(drawn, linearOf('bg'))),
			line: c.mix !== null,
			use: c.use
		};
	})
};
const previewJs = `// Generated from tokens/tokens.json by scripts/build.mjs. Do not edit by hand.
window.NINJA_DESIGN = ${JSON.stringify(previewData, null, '\t')};
`;

const outputs = {
	'tokens/tokens.css': tokensCss,
	'tokens/theme.css': themeCss,
	'docs/tokens.md': tokensMd,
	'preview/tokens.js': previewJs
};

let stale = 0;
for (const [path, content] of Object.entries(outputs)) {
	const file = join(root, path);
	if (check) {
		if (!existsSync(file) || readFileSync(file, 'utf8') !== content) {
			console.error(`${path} is out of date. Run: npm run build`);
			stale++;
		}
	} else {
		writeFileSync(file, content);
		console.log(`wrote ${path}`);
	}
}

if (stale > 0) process.exit(1);
if (check) console.log(`ok: ${seen.size} tokens, ${Object.keys(outputs).length} generated files up to date`);
