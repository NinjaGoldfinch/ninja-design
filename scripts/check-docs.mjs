#!/usr/bin/env node
// Checks the documents: relative links and anchors resolve, every token a
// document names exists, every decision record is in the index and is short
// enough. No dependencies.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];

function markdownFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		if (entry.name === 'node_modules' || entry.name.startsWith('.')) return [];
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return markdownFiles(path);
		return entry.name.endsWith('.md') ? [path] : [];
	});
}

/** A heading's anchor, the way GitHub makes it. */
const slug = (heading) =>
	heading
		.toLowerCase()
		.replace(/`/g, '')
		.replace(/[^\p{L}\p{N} _-]/gu, '')
		.trim()
		.replace(/ /g, '-');

const stripCode = (text) => text.replace(/^```[\s\S]*?^```/gm, '');
const anchors = (text) =>
	new Set([...stripCode(text).matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1])));

const source = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const tokens = new Set(source.groups.flatMap((g) => g.tokens.map((t) => t.name)));
const families = /^--(color|font|text|tracking|spacing|radius|container|shadow|ease|default)\b/;

const files = markdownFiles(root);
for (const file of files) {
	const name = relative(root, file);
	const text = readFileSync(file, 'utf8');
	const prose = stripCode(text);

	for (const [, target] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
		if (/^[a-z]+:/.test(target)) continue;
		const [path, hash] = target.split('#');
		const dest = path ? resolve(dirname(file), path) : file;
		if (!existsSync(dest)) {
			problems.push(`${name}: link to ${target} does not resolve`);
			continue;
		}
		if (hash && statSync(dest).isFile() && dest.endsWith('.md')) {
			if (!anchors(readFileSync(dest, 'utf8')).has(hash)) {
				problems.push(`${name}: no heading for #${hash} in ${relative(root, dest)}`);
			}
		}
	}

	for (const [, token] of prose.matchAll(/`(--[a-z0-9-]+)`/g)) {
		if (families.test(token) && !tokens.has(token)) {
			problems.push(`${name}: names ${token}, which is not in tokens.json`);
		}
	}
}

const decisions = join(root, 'docs/decisions');
const index = readFileSync(join(decisions, 'README.md'), 'utf8');
const records = readdirSync(decisions).filter((f) => /^\d{4}-.+\.md$/.test(f)).sort();
records.forEach((record, i) => {
	const expected = String(i + 1).padStart(4, '0');
	if (!record.startsWith(expected)) {
		problems.push(`docs/decisions/${record}: expected number ${expected}; numbers run in order with no gaps`);
	}
	if (!index.includes(`(${record})`)) {
		problems.push(`docs/decisions/${record}: not in the index in docs/decisions/README.md`);
	}
	const text = readFileSync(join(decisions, record), 'utf8');
	if (!/^- \*\*Status:\*\* (Proposed|Accepted|Superseded by \d{4})/m.test(text)) {
		problems.push(`docs/decisions/${record}: needs a Status line`);
	}
	const words = text.split(/\s+/).filter(Boolean).length;
	if (words > 300) problems.push(`docs/decisions/${record}: ${words} words; the limit is 300`);
});

if (problems.length > 0) {
	console.error(problems.join('\n'));
	process.exit(1);
}
console.log(`ok: ${files.length} documents, ${records.length} decision records`);
