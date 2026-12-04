# Design

How ninjagoldfinch.lol looks today, written down so that a second project can
look the same and so that nobody has to re-derive it from the components.

Read this before changing anything visual in a project that uses this package.

## What this document is

- **A record of the site as it is.** Everything under "The system" was read from
  `NinjaGoldfinch/ninjagoldfinch-lol` at commit `4f1cfb0` (2026-12-02) on
  2026-12-05. Where a rule is in the site's own files it says so. Where it is
  only a habit seen in the components it is called **observed**.
- **Not a wish list.** Nothing here was invented to fill a gap. The gaps are
  listed under [Not decided](#not-decided), and stay there until a
  [decision](docs/decisions/README.md) closes them.
- **Not taken from the old recorder.** The styles in `ninja-recorder` are not a
  source for anything in this package
  ([0001](docs/decisions/0001-the-site-is-the-baseline.md)).

The values are in [`docs/tokens.md`](docs/tokens.md). This document says when to
use them.

## The rules, in short

1. **Colour comes from a token.** No hex value, no `rgb()`, no one-off `oklch()`
   in a component. (The site's rule: "No inline hex colours".)
2. **Dark only.** There is one theme
   ([0002](docs/decisions/0002-dark-theme-only.md)).
3. **A colour has one meaning.** A win is `win`, a healthy server is `ok`, the
   Blue side of the map is `team-blue`. They are three tokens because they are
   three ideas ([0003](docs/decisions/0003-one-meaning-per-colour.md)).
4. **One accent.** `accent` marks the brand, a link, the primary action and the
   current choice. Nothing else is purple.
5. **Flat.** Depth is a one-pixel `border` and the step from `bg` to `surface`.
   A shadow means the thing floats above the page: a tooltip or a modal.
6. **Small and dense.** The working text size is `--text-sm`. Numbers line up.
7. **Works without JavaScript.** A filter is a link or a form that has its own
   URL; script improves it afterwards. (The site's rule; it shapes several
   patterns below.)

## The system

### Colour

Three neutrals carry the layout. All of them, and the two text colours, share
one hue (260) at very low chroma, so the greys lean slightly blue.

| Token | Role |
|---|---|
| `bg` | The page. Also the *inside* of things set into a surface: an input, an empty bar track, an icon placeholder. |
| `surface` | Anything raised off the page: the header, a card, a row, a secondary button. |
| `border` | Every line. Borders are one pixel wide. |
| `text` | Body text and headings. |
| `muted` | Secondary text: labels, units, timestamps, placeholders. |
| `accent` | The brand, links, the primary button, focus, the current choice. |

Six more carry meaning. Use them only for that meaning.

| Token | Means | Does not mean |
|---|---|---|
| `win` | A won game | A healthy state; the Blue side |
| `loss` | A lost game, a death count, a form error, a critical incident | The Red side |
| `ok` | A healthy state | A win |
| `warn` | Degraded but not down | An error |
| `team-blue` | The Blue side of the map, in a chart | A win |
| `team-red` | The Red side of the map, in a chart | A loss |

**Tints.** A lighter version of a token is that token with an alpha value, never
a new colour. The ones in use (observed):

| Tint | Where |
|---|---|
| `accent` at 10% | Background of the viewer's own row in a table; background of an accent pill |
| `accent` at 40% | Border of an accent pill |
| `ok` at 15% | The halo round the healthy-status dot |
| `bg` at 75% | The backdrop behind a modal |
| `bg` at 95% | A chart tooltip |
| `border` at 40% to 70% | Grid lines and axes inside a chart; a lighter rule between table rows |
| `muted` at 50% to 60% | The crosshair and the zero line in a chart |

A team's chip in the chart is that team's colour mixed 25% into `surface`
(`color-mix(in oklab, …)`), with the team colour as its text.

**Colour is never the only signal** (observed). A result row carries the word
"Victory" or "Defeat" beside its coloured edge. A status dot sits beside a
headline that says the same thing.

**Contrast.** `text`, `muted` and every meaning colour clear 4.5:1 as text on
both `bg` and `surface`; the lowest is `loss` on `surface` at 5.14:1. The
figures are computed by the build and listed in
[`docs/tokens.md`](docs/tokens.md).

### Type

The system font, through `--font-sans`. No web font is loaded and no monospace
face is used anywhere.

| Role | Size | Weight | Notes |
|---|---|---|---|
| Page heading | `--text-2xl` | semibold | One per page |
| Front page heading | `--text-3xl`, `--text-4xl` from `sm` | semibold | The front page only |
| Section heading | `--text-base` or `--text-lg` | semibold | |
| Label heading | `--text-xs`, sometimes `--text-sm` | medium | Upper case, `--tracking-wide`, `muted`. Names a group of figures |
| Body, tables, controls | `--text-sm` | normal | The size most of the site is set in |
| Meta | `--text-xs` | normal | `muted`: times, captions, footnotes |
| Prose | `--text-base` | normal | The about page; the lead under a heading, in `muted` |

Emphasis inside a row is weight, not size: the figure that matters is semibold
and the ones beside it are `muted`.

Numbers that sit in a column use tabular figures and are right-aligned.

Two sizes below the scale are in use for badges set on top of an icon: 11px (a
champion's level) and 10px (a "Low sample" tag, a chart marker). They are
written as literals in the site and are **not tokens yet**; see
[Not decided](#not-decided).

### Space

Everything is a multiple of `--spacing` (0.25rem). The steps that recur
(observed):

- **Inside a control:** 0.5rem to 1rem across, and a fixed height (below).
- **Inside a card or row:** 1rem across, 0.75rem down. The larger status card
  takes 1rem all round.
- **Between items in a line:** 0.5rem, or 0.25rem for a tight group of icons.
- **Between a heading and what it names:** 0.25rem to 0.75rem.
- **Between sections:** 1.5rem; 3rem under the front page's search.

### Shape

| Corner | Used for |
|---|---|
| `--radius-sm` (0.25rem) | The default: controls, rows, cards, icons |
| `--radius-lg` (0.5rem) | The large search box and button on the front page, and the status card |
| `--radius-full` | Dots, pills, level badges, bar tracks |

### Elevation

| Level | Looks like | Used for |
|---|---|---|
| Page | `bg` | |
| Raised | `surface` with a `border` | Header, cards, rows |
| Floating | `--shadow-lg`, `bg` at 95%, a `border` | A tooltip |
| Modal | `--shadow-2xl` over a `bg` at 75% backdrop | A dialog |

### Layout

- **The page** is one centred column, `--container-6xl` (72rem) wide, with 1rem
  of padding at each side. The header and footer span the window; their
  contents sit in the same column.
- **The header** is `surface` with a `border` below it: the site name in
  `accent`, the navigation, the search.
- **The footer** has a `border` above it and is set in `--text-xs`, `muted`.
- **Two breakpoints** and no others: `sm` (40rem) and `lg` (64rem). Layouts are
  written for a narrow screen first.
- **A wide table scrolls inside its own box.** The page never scrolls sideways.
- **A narrow centred block**, such as the front page's search, is
  `--container-2xl` (42rem).

### Motion

There is none. The site has no transition and no animation (observed: no
transition, duration or animation class in any component). A state changes at
once. See [Not decided](#not-decided).

### States

| State | Treatment (observed) |
|---|---|
| Hover, on a link | Turns `accent`, or gains an underline. A `muted` link turns `text` |
| Hover, on a bordered button | Its border turns `accent` |
| Hover, on an icon button | A `bg` background and `text` colour |
| Focus, on an input or select | The border turns `accent`; the browser's outline is removed |
| Focus, on anything else | The browser's default outline |
| Current | `aria-current`, and the accent treatment for that pattern (below) |
| Selected icon | A two-pixel `accent` ring. On hover, a `border` ring |
| Error | The message below the field in `loss`, tied to it by `aria-describedby` |
| Unavailable or historical | 60% opacity and greyscale (a banned champion) |
| Empty or failed | One line of `muted` text saying what is missing. No illustration |

## Patterns

Each pattern is given as the site writes it, in Tailwind classes, because that
is the exact record. The same patterns in plain CSS, using only the tokens, are
in [`preview/preview.css`](preview/preview.css), and
[`preview/index.html`](preview/index.html) shows them all on one page.

### Buttons

| Kind | Classes |
|---|---|
| Primary | `h-9 rounded bg-accent px-4 text-sm font-medium text-bg` |
| Primary, large | `h-12 rounded-lg bg-accent px-6 text-base font-medium text-bg` |
| Secondary | `h-9 rounded border border-border bg-surface px-3 text-sm` |
| Link styled as a button | `rounded border border-border bg-surface px-3 py-1.5 text-sm hover:border-accent` |
| Icon | `rounded p-1 text-muted hover:bg-bg hover:text-text`, holding a 16px icon |

The site's only primary button is Search. Its text is `bg` on `accent`, which
is 9.52:1.

### Fields

| Kind | Classes |
|---|---|
| Text input | `h-9 w-full rounded border border-border bg-bg px-3 text-sm placeholder:text-muted focus:border-accent focus:outline-none` |
| Text input, large | as above with `h-12 rounded-lg bg-surface px-4 text-base` |
| Select | `h-9 rounded border border-border bg-bg px-2 text-sm focus:border-accent focus:outline-none` |

A control is 2.25rem high, or 3rem for the large pair on the front page. A field
set on `surface` is filled with `bg`; the large field, set on the page, is
filled with `surface`. Every field has a label. In the site each one is
visually hidden, because the placeholder or the first option names the field.

### Choosing between views

Both are links with `aria-current="page"` on the current one, so each view has
a URL.

| Kind | Container | Item | Current | Other |
|---|---|---|---|---|
| Segments | `flex flex-wrap gap-1` | `block rounded border px-3 py-1.5 text-sm` | `border-accent bg-accent text-bg` | `border-border bg-surface hover:text-accent` |
| Tabs | `flex gap-1 border-b border-border` | `-mb-px border-b-2 px-3 py-2 text-sm` | `border-accent text-text` | `border-transparent text-muted hover:text-text` |

Segments filter what a page shows (a role). Tabs switch between views of one
thing (a match's scoreboard and its timeline).

### Links

| Kind | Classes |
|---|---|
| Action | `text-accent hover:underline` |
| Navigation | `text-sm hover:text-accent` |
| Quiet | `text-muted underline-offset-4 hover:text-text hover:underline` |
| In a sentence | `text-text underline decoration-border hover:text-accent` |

### Containers

| Kind | Classes |
|---|---|
| Card | `rounded border border-border bg-surface px-4 py-3` |
| Card, large | `rounded-lg border border-border bg-surface p-4` |
| Card with a header | the header is `border-b border-border px-4 py-3 font-semibold` |
| Result row | `rounded border border-l-4 border-border bg-surface px-4 py-3`, with the left edge `border-l-win`, `border-l-loss` or left as `border` for a remake |

### Headings

| Kind | Classes |
|---|---|
| Page | `text-2xl font-semibold` |
| Section | `font-semibold`, or `text-lg font-semibold` |
| Label | `text-xs font-medium tracking-wide text-muted uppercase` (three headings use `text-sm`) |

### Small marks

| Kind | Classes |
|---|---|
| Pill, accent | `rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs text-accent` |
| Pill, neutral | `rounded-full border border-border px-2.5 py-0.5 text-xs text-muted` |
| Tag | `rounded border border-border px-1 text-[10px] leading-4 text-muted` |
| Count on an icon | `rounded-full border border-border bg-bg px-1 text-[11px] font-semibold`, hung off the icon's lower corner |
| Status dot | `size-2.5 rounded-full` and one of `bg-loss` (critical), `bg-warn` (warning), `bg-muted` (information), `bg-accent` (maintenance) |
| Healthy status | a `size-3 rounded-full bg-ok` dot centred in a `size-10 rounded-full bg-ok/15` halo |

### Tables

- The table is `w-full text-sm` inside an `overflow-x-auto` box.
- The head is `text-left text-xs text-muted`; each heading is `font-medium`.
- Cells are padded `px-2 py-2`, with `px-4` on the first and last so the text
  lines up with the card's own padding.
- Rows are separated by `divide-y divide-border`. There are no vertical rules
  and no striping.
- Numbers are right-aligned with tabular figures.
- The viewer's own row is `bg-accent/10` with a three-pixel `accent` bar inside
  its left edge, and carries `aria-current`.

### Bars

A share of a maximum is a thin bar under or beside the figure: a
`h-1 rounded-full bg-bg` track with a `h-1 rounded-full bg-muted` fill. The bar
is `aria-hidden`; the figure beside it is the information.

### Images and icons

- Game icons are square, `rounded`, with `bg-surface` behind them while they
  load, an explicit width and height, and lazy loading below the fold.
- A missing icon is a `rounded bg-bg` square of the same size.
- Interface icons are drawn inline as SVG at 16px, `stroke="currentColor"`,
  1.5 wide, with round caps and joins, and are `aria-hidden`. The site has one
  so far, a chevron. There is no icon set.

### Tooltip

`rounded border border-border bg-bg/95 px-2 py-1 text-xs whitespace-nowrap shadow-lg`.

### Dialog

A native `<dialog>`. Without JavaScript its content is part of the page; with
it, the same element opens as a modal.

- At most 60rem wide and never closer than 1rem to the window's edge; at most
  the window's height less 2rem, scrolling inside.
- `rounded`, `--shadow-2xl`, over a backdrop of `bg` at 75%.
- A click on the backdrop closes it.
- The page behind does not scroll (`html:has(dialog:modal)`, in
  [`base.css`](tokens/base.css)).

### Charts

- The two sides are `team-blue` and `team-red`, never `win` and `loss`.
- A filled area fades from 50% of its colour at the line to 4% at the axis.
- Grid lines and axes are `border` at reduced alpha, so the data sits above
  them.
- A chart that needs JavaScript for a detail (a crosshair) is still readable
  without it.

### The mark

[`assets/mark.svg`](assets/mark.svg) is the site's favicon: a pale purple "N"
on a deep purple square with rounded corners.

Its three colours are hex values written into the file: `#6B3FB8` (the square),
`#C4A2F2` (the letter) and `#14161C` (the letter's outline). **None of them is
a token.** The letter is close to `accent` (`#c9a8fb`) and the outline is close
to `bg` (`#0d1014`), but neither is equal, and the square's purple is used
nowhere else. See [Not decided](#not-decided).

## Not decided

These are open. Do not settle one inside a feature; write a
[decision](docs/decisions/README.md) first.

| Question | What is known |
|---|---|
| A light theme | Not planned. The site's plan says dark only for its first version |
| Motion | The site has none. Whether a desktop application should have any is unasked |
| A visible focus style for links and buttons | Only inputs and selects have one of their own. Everything else relies on the browser's outline |
| The 10px and 11px sizes | In use as literals. Could become one or two tokens below `--text-xs` |
| The mark's colours | Three hex values that are not tokens. Either they become tokens or the mark is redrawn from the existing ones |
| An icon set | The site draws one icon by hand. A project with a toolbar will need a set |
| Desktop-only surfaces | A title bar, a settings window, a tray menu, an overlay. The site has no equivalent of any of them |
| A video player and a timeline | Neither exists in the site yet. Both projects will need them |
| Shared components | None are published. This package is tokens and rules until two projects need the same component |

## Changing this

- A value changes in [`tokens/tokens.json`](tokens/tokens.json) and nowhere
  else; `npm run build` rewrites the rest.
- A change to a colour's value or meaning, a new token, or a new pattern needs
  a decision record.
- Recording something the site already does needs no decision. Say that it is
  observed, and where.
