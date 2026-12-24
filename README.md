# ninja-design

The design tokens and design rules shared by
[ninjagoldfinch.lol](https://github.com/NinjaGoldfinch/ninjagoldfinch-lol) and
the recorder.

It is a small package that a project installs. The colours, sizes and spacing
are then one set of values that the build reads, and the written rules sit
inside the project where anyone working on it, a person or an agent, can read
them.

## What is in it

| Path | What it is |
|---|---|
| [`DESIGN.md`](DESIGN.md) | The rules: what each token is for, the patterns, and what is not decided. **Start here** |
| [`docs/tokens.md`](docs/tokens.md) | Every token with its value, its nearest hex colour and its contrast. Generated |
| [`docs/decisions/`](docs/decisions/README.md) | One short record for each choice that was argued about |
| [`tokens/tokens.json`](tokens/tokens.json) | The one source of the values |
| [`tokens/tokens.css`](tokens/tokens.css) | The tokens as plain custom properties. Generated |
| [`tokens/theme.css`](tokens/theme.css) | What the site declares in its theme, as a Tailwind 4 theme. Generated |
| [`tokens/base.css`](tokens/base.css) | The few base rules every page starts from |
| [`assets/mark.svg`](assets/mark.svg) | The mark |
| [`preview/index.html`](preview/index.html) | Every token and pattern on one page. Open the file in a browser |

## State

Version 0.2.0 is the site's design as it stood on 2026-12-08, at commit
`ed07ee0` of `ninjagoldfinch-lol`: the site after its redesign of 2026-12-05
([0005](docs/decisions/0005-re-baseline-on-the-redesigned-site.md)). Nothing
was added to it and nothing was taken from the old recorder.

- **In it:** the site's seventeen colours, its two font families, its type
  scale, its radii and its transition defaults; the Tailwind defaults it
  relies on for the rest; its base rules, including the focus ring; its
  patterns written down; and its mark.
- **Different from the site:** what `team-blue` and `team-red` mean. Here they
  are our team and theirs; on the site they are the sides of the map
  ([0006](docs/decisions/0006-our-team-is-blue.md)). The values are the site's.
- **Not in it:** the font files, the icons, components, the site's shared
  utility classes, a light theme, and anything a desktop window needs that a
  web page does not. `DESIGN.md` lists these under "Not decided".
- **Version 0.1.0** was the site at commit `4f1cfb0` (2026-12-02), before the
  redesign. It was never tagged.
- **The site does not use it yet.** It still carries its own copy of the
  tokens in `src/app.css`.

## Use it

Pin a tag, so a change here reaches a project only when that project asks for
it. Until `v0.2.0` is tagged, pin a commit.

```sh
pnpm add -D github:NinjaGoldfinch/ninja-design#v0.2.0
```

The package names IBM Plex Sans and IBM Plex Mono and does not ship them. Load
both at weights 400 and 500; the site does it with `@fontsource/ibm-plex-sans`
and `@fontsource/ibm-plex-mono`. Icons are [lucide](https://lucide.dev), which
a project also installs itself.

### In a project that uses Tailwind 4

```css
@import 'tailwindcss';
@import 'ninja-design/theme.css';
@import 'ninja-design/base.css' layer(base);
```

This gives the utilities `bg-surface`, `text-text-2`, `border-border-strong`,
`rounded-md`, `text-13`, `font-mono` and the rest. For the site, these three
lines replace the `@theme` block and the base layer in `src/app.css`; its
`@utility` blocks stay where they are.

### In a project that uses plain CSS

```css
@import 'ninja-design/tokens.css';
@import 'ninja-design/base.css';

.card {
	background: var(--color-surface);
	border: 1px solid var(--color-border);
	border-radius: var(--radius-lg);
	padding: calc(var(--spacing) * 5);
}
```

[`preview/preview.css`](preview/preview.css) has every pattern written this
way.

### Where `oklch()` cannot be used

A window's background colour in a configuration file, for instance. Take the
hex value from the sRGB column of [`docs/tokens.md`](docs/tokens.md), and note
beside it which token it came from. A line is a mix, so its hex depends on what
is behind it; the same document gives it over each surface.

### Tell agents about it

Add a line to the project's `CLAUDE.md`:

```markdown
- Design: read `node_modules/ninja-design/DESIGN.md` before changing anything
  visual. Colours, sizes and spacing come from its tokens; do not add a literal.
```

## Change it

```sh
npm run build    # rewrite the generated files from tokens/tokens.json
npm run check    # fail if a generated file is stale, a link is broken,
                 # or a document names a token that does not exist
```

There is nothing to install: the scripts use Node 22 and no packages.

1. Edit `tokens/tokens.json`, or `DESIGN.md` for a rule.
2. Add a [decision record](docs/decisions/README.md) if the change is a new
   token, a new value, a new meaning or a new pattern.
3. `npm run build`, then `npm run check`.
4. Raise the version in `package.json` and tag it. A changed value or a removed
   token is a new minor version until 1.0; an added token is a patch.

## Licence

[MIT](LICENSE), as the site is.
