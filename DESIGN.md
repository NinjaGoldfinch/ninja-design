# Design

How ninjagoldfinch.lol looks today, written down so that a second project can
look the same and so that nobody has to re-derive it from the components.

Read this before changing anything visual in a project that uses this package.

## What this document is

- **A record of the site as it is.** Everything under "The system" and
  "Patterns" was read from `NinjaGoldfinch/ninjagoldfinch-lol` at commit
  `ed07ee0` (2026-12-08) on 2026-12-08. That is the site after its redesign of
  2026-12-05 (its ADR-080 to ADR-084), the status card fix that followed, and
  the footer's link to Kage (its ADR-085). The re-baseline is
  [0005](docs/decisions/0005-re-baseline-on-the-redesigned-site.md).
- **Marked by where a rule comes from.** "The site's rule" means the rule is
  written in the site's own files: `src/app.css`, `docs/DECISIONS.md`, the
  design brief at `docs/design/unslop/BRIEF.md`, or
  `tests/unit/design-rules.test.ts`, which fails the site's build when a rule
  is broken. **Observed** means a habit seen in the components and written
  nowhere.
- **Not a wish list.** Nothing here was invented to fill a gap. The gaps are
  listed under [Not decided](#not-decided), and stay there until a
  [decision](docs/decisions/README.md) closes them.
- **In one place, not the site's rule.** What `team-blue` and `team-red` mean
  is this package's own decision
  ([0006](docs/decisions/0006-our-team-is-blue.md)). The site uses them for the
  sides of the map.
- **Not taken from the old recorder.** The styles in `ninja-recorder` are not a
  source for anything in this package
  ([0001](docs/decisions/0001-the-site-is-the-baseline.md)).

The values are in [`docs/tokens.md`](docs/tokens.md). This document says when to
use them.

## The rules, in short

Each of these is the site's rule.

1. **Colour comes from a token.** No hex value, no `rgb()`, no one-off `oklch()`
   in a component.
2. **Dark only.** There is one theme
   ([0002](docs/decisions/0002-dark-theme-only.md)).
3. **A colour has one meaning.** A win is `win`, a healthy server is `ok`, the
   player's own team is `team-blue`. That last meaning is this package's, not
   the site's ([0006](docs/decisions/0006-our-team-is-blue.md)).
4. **Lavender only where it means something.** `accent` is on the primary
   action, the logo mark, the focus ring, the 50% line of a win-rate bar, and
   League points. Nothing else is lavender: not a link, not a selected filter,
   not a pill.
5. **Two families, two weights.** IBM Plex Sans, and IBM Plex Mono for figures,
   at 400 and 500. No weight is above 500. Hierarchy comes from size and
   colour.
6. **Nothing below 12px, and no tracked uppercase.** `--text-xs` is the floor.
   A label is sentence case.
7. **A 4px grid.** Every gap, padding and fixed size is a multiple of
   `--spacing`.
8. **Hairlines.** A card, a divider and a table line take `border`. A control
   takes `border-strong`. Borders are one pixel wide.
9. **Flat.** Depth is the step from `bg` to `surface` to `raised`. A shadow
   means the thing floats above the page: a tooltip or a modal.
10. **One focus ring**, the same on everything focusable, from the keyboard
    only.
11. **A hover changes colour and background only**, over 150ms. No
    `transition-all`, no scaling on hover.
12. **Icons are lucide**, at 16px with a 1.5 stroke, in the colour of the text
    around them.
13. **Works without JavaScript.** A filter is a link or a form that has its own
    URL; script improves it afterwards.

## The system

### Colour

Three surfaces, two lines and three text colours carry the layout. All share
one hue (260) at very low chroma, so the greys lean slightly blue.

| Token | Role |
|---|---|
| `bg` | The page and the header. Also the fill of a badge that sits on an icon. |
| `surface` | A card. Also the fill of an input, a select and the segmented control's container. |
| `raised` | What is selected or lifted off a card: the active segment, the current nav link, a secondary button, a hover, an empty item slot, an icon's placeholder, a block inside a card. |
| `border` | The hairline: a card's edge, a row divider, a table line. |
| `border-strong` | The edge of a control: inputs, selects, secondary buttons, the ring of what is selected, a badge on an icon. Also the underline of a link in a sentence. |
| `text` | Primary text: headings, names, the figure that matters. The sorted column. |
| `text-2` | Secondary text and table values. A link at rest. |
| `muted` | Labels, meta and captions only. Placeholders. |

`border` and `border-strong` are not greys. Each is `text` mixed into
transparent (9% and 14%), so a line is a little lighter than whatever it lies
on. [`docs/tokens.md`](docs/tokens.md) gives each as drawn over `bg`, `surface`
and `raised`.

Three tokens are the lavender.

| Token | Role |
|---|---|
| `accent` | The lavender itself |
| `accent-hover` | The primary button under the pointer |
| `accent-ink` | Text on lavender |

**Where lavender is allowed** (the site's rule; its tests fail on any other
use):

| Place | Since |
|---|---|
| The primary action: the Search button | ADR-081 |
| The logo mark in the header | ADR-081 |
| The focus ring | ADR-081 |
| The line at 50% on a win-rate bar, and its key in the caption | ADR-082 |
| League points and the bar that shows them | ADR-084 |

What used to be lavender and is not now: a link is `text-2`, the selected
filter and the current nav link are `raised` with a ring, the selected build's
ring and the viewer's own row are `text-2`, the current tab's underline is
`text`.

Six more tokens carry meaning. Use them only for that meaning.

| Token | Means | Does not mean |
|---|---|---|
| `win` | A won game | A healthy state; our team |
| `loss` | A lost game, a death count, a form error, a critical incident | Their team |
| `ok` | A healthy state | A win |
| `warn` | Degraded but not down | An error |
| `team-blue` | Our team, in a chart, whichever side of the map it played | A win; the Blue side |
| `team-red` | Their team, in a chart, whichever side of the map it played | A loss; the Red side |

"Our team" is the team of the player the page or recording is about. When that
team played the Red side it is still `team-blue`, so these two colours never
say which side of the map a team was on
([0006](docs/decisions/0006-our-team-is-blue.md)). What they mean in a view
with no such player is [not decided](#not-decided).

A figure drawn from one or two games takes no win or loss colour: the record
beside a champion on a profile is `text-2` whether it is 0% or 100%.

**Tints.** A lighter version of a token is that token with an alpha value or
mixed into the surface it lies on, never a new colour. The ones in use:

| Tint | Where |
|---|---|
| `text` at 3% | A table row under the pointer |
| `text` at 5% | The chart's column under the pointer |
| `text` at 6% | The track of a win-rate bar |
| `text` at 8% | The track of the League points bar |
| `text` at 30% | A win-rate bar below 50% |
| `ok` at 15% | The halo round the healthy-status dot |
| `win` mixed 70% into `surface` | A won game in the rank block's strip |
| `loss` mixed 65% into `surface` | A lost game in the same strip |
| A team colour mixed 25% into `surface` | That team's marker in the chart, with the team colour as its text |
| `bg` at 75% | The backdrop behind a modal |
| `bg` at 95% | A chart tooltip |
| `border` at 40% and 70% | Grid lines inside a chart; the key's glyph box |
| `muted` at 50% and 60% | The crosshair and the zero line in a chart |

Two highlights are white and are not tokens: an inset top edge of
`rgb(255 255 255 / 0.25)` on the primary button and of
`rgb(255 255 255 / 0.06)` on anything raised and ringed. They are written in
the site's `src/app.css`. See [Not decided](#not-decided).

**Colour is never the only signal** (observed). A match row carries the word
"Victory" or "Defeat" beside its stripe. A status dot sits beside a headline
that says the same thing. Each cell of the rank block's strip has a title and
text for a screen reader.

**Contrast.** Every text and meaning colour clears 4.5:1 as text on `bg`,
`surface` and `raised`. The lowest are `team-red` at 4.90:1 and `loss` at
5.13:1, both on `raised`; `muted` is 5.29:1 there. The figures are computed by
the build and listed in [`docs/tokens.md`](docs/tokens.md).

### Type

IBM Plex Sans through `--font-sans`, and IBM Plex Mono through `--font-mono`.
The site hosts both itself and loads weights 400 and 500 only. This package
names the fonts and does not ship them; see [Not decided](#not-decided).

**The scale.** These sizes and no others. Each is written size/line height in
pixels.

| Size | Token | Used for |
|---|---|---|
| 12/16 | `--text-xs` | Meta, captions, table headings, badges. The floor |
| 13/20 | `--text-13` | A small label that names a group ("Ranked Solo/Duo"). The footer |
| 14/20 | `--text-sm` | The body: tables, rows, controls |
| 15/20 | `--text-15` | The score in a match row, an incident's title, the large Search button |
| 16/24 | `--text-base` | Section headings, the wordmark, the large search box |
| 18/28 | `--text-lg` | The lead under the front page's heading, and nowhere else |
| 20/28 | `--text-xl` | A headline figure, in mono |
| 24/32 | `--text-2xl` | A tier's name in the rank block. The profile name below `sm` |
| 32/40 | `--text-32` | The page heading |
| 44/48 | `--text-44` | The front page's heading only, from `sm` up, with `--text-44--letter-spacing` |

**Weight.** `--font-weight-medium` (500) for headings, names, buttons and the
figure that matters. `--font-weight-normal` (400) for everything else. There is
no 600. Emphasis inside a row is weight and colour, not size: the figure that
matters is medium in `text`, and the ones beside it are `text-2` or `muted`.

**Labels.** Sentence case, never upper case, never tracked. A section heading
is 16/24 medium in `text`. A small label is 13/20 or 12/16 in `muted`.

**Numbers.** Every figure uses tabular figures. In a column they are
right-aligned.

**Mono** is for figures that stand alone: a headline figure (the current
patch, a champion's rates), League points, the rank column of a table, a badge
on an icon, and a meta line made of figures ("All patches · min. 800 games").
The line under a match's result ("38:43 · 1 day ago") stays in the sans, so it
fits its column.

### Space

Everything is a multiple of `--spacing` (4px). The site's rule replaced its
6px and 10px steps with 4, 8 or 12. The steps that recur:

| Step | Where |
|---|---|
| 32px | The page's side padding from `sm` up; 16px below. The gap between the profile's two columns |
| 20px | Padding inside a card. 16px in a compact card, such as a list or a table's header |
| 16px | The gap between cards. Side padding of a table cell |
| 12px | The gap between an icon and its name; between the parts of a row |
| 8px | The gap between controls in a row; between rows that are each a card |
| 4px | The gap inside a tight group of icons |
| 48px | Between the sections of the front page |

Observed: a 2px step appears inside tight groups (the segmented control's
padding, a pair of icons, a sort arrow beside its heading), and 6px survives in
a few places on the match page, such as the gaps in the build panel's item row
and the chart's grid.

### Shape

| Corner | Used for |
|---|---|
| 4px | Item, spell and rune icons, an empty item slot, a cell in the rank block's strip, a chart marker, a tooltip. Tailwind's plain `rounded`. **Not a token**; see [Not decided](#not-decided) |
| `--radius-sm` (6px) | Champion icons in a row, tags, a badge on an icon |
| `--radius-md` (8px) | Controls: buttons, inputs, selects, segments, nav links. A block inside a card. The 56px champion icon in a match row |
| `--radius-lg` (12px) | Cards. The profile icon |
| `--radius-full` | Status dots, the round icons (keystone, lane badge, a recent search's icon), the thin damage bar |

The segmented control's container is 10px, so that its 8px items sit 2px
inside it. Bars a few pixels thick take 1px to 3px. These are literals in the
site.

### Elevation

| Level | Looks like | Used for |
|---|---|---|
| Page | `bg` | The page, the header |
| Card | `surface` with a `border` hairline | Cards, the table header that sticks |
| Raised | `raised` with an inset `border-strong` ring and a faint white top edge | The selected segment, the current nav link, a secondary button |
| Raised, plain | `raised`, sometimes with an inset `border` ring | A block inside a card, an empty slot, a hover |
| Floating | `--shadow-lg`, `bg` at 95%, a `border` | A tooltip |
| Modal | `--shadow-2xl` over a `bg` at 75% backdrop | A dialog |

### Layout

- **The page** is one centred column, `--container-6xl` (72rem) wide, with 32px
  of padding at each side from `sm` up and 16px below. The header and footer
  span the window; their contents sit in the same column.
- **Two breakpoints** and no others: `sm` (40rem) and `lg` (64rem). Layouts are
  written for a narrow screen first.
- **A wide table scrolls inside its own box.** The page never scrolls sideways.
- **A page starts with its heading**, at 32/40 medium.
- **Narrow blocks**: prose is `--container-2xl` (42rem), a lead or a lone form
  is `--container-xl` (36rem). The front page's search is 560px, a literal.

### Motion

A hover changes colour and background only, with `transition-colors` over
`--default-transition-duration` (150ms) on `--ease`. The site's rule forbids
`transition-all` and scaling on hover.

One thing moves: a button scales to 0.98 while it is pressed. There is no
animation, and nothing else changes size or place. A chevron that turns over
when its panel opens does so at once.

### States

| State | Treatment |
|---|---|
| Hover, on a link | `text-2` turns `text`. A name in a table gains an underline in `border-strong` |
| Hover, on a ghost button, a nav link or a chip | A `raised` background and `text` |
| Hover, on the primary button | `accent-hover` |
| Hover, on a table row | `text` at 3% |
| Hover, on a card that is a link | `raised`, and its border turns `border-strong` |
| Pressed, on a button | Scales to 0.98 |
| Focus | A 2px `accent` outline, offset 2px, on `:focus-visible`. The same for every input, button, link, segment and select. Nothing removes it |
| Current or selected | `aria-current`, `raised` and the ring. No lavender |
| Selected icon | A two-pixel `text-2` ring. On hover, a `border` ring |
| The viewer's own row | `raised` with a three-pixel `text-2` bar inside its left edge |
| Disabled | 50% opacity and a not-allowed cursor |
| Error | The message below the field in `loss`, tied to it by `aria-describedby` |
| Unavailable or historical | 60% opacity and greyscale (a banned champion) |
| Low sample | The figure in `muted`, with a "Low sample" tag |
| Empty or failed | One line of `muted` text saying what is missing. No illustration |

The focus ring is in [`tokens/base.css`](tokens/base.css). Every element's
outline colour is `accent`, so a colour transition never fades the ring in.

### Icons

Interface icons are [lucide](https://lucide.dev), at 16px with a 1.5 stroke,
in the colour of the text around them, and `aria-hidden` (the site's rule,
ADR-081). The sort arrow in a table heading is 12px. The site uses six:

| Icon | Where |
|---|---|
| `search` | Inside a search box, at its left, in `muted` |
| `chevron-down` | A select's arrow, in `muted`. The control that opens a match row |
| `arrow-down` | The sorted column |
| `arrow-right` | A link onward ("All champions") |
| `arrow-up-right` | A link that leaves the site ("Status page") |
| `refresh-cw` | The Refresh button |

Observed: a few text glyphs remain on the match and champion pages, which the
redesign did not rebuild: "←" and "‹" on two back links, "›" between steps of
a build, and "×" to close the build panel.

This package ships no icons; a project installs lucide itself.

## Patterns

Each pattern is given as the site writes it, in Tailwind classes, because that
is the exact record. `card`, `control`, `btn`, `btn-primary`, `btn-secondary`,
`btn-ghost`, `chip` and `raised-ring` are utilities the site defines in its
`src/app.css`; their contents are given below. This package does not publish
them. The same patterns in plain CSS, using only the tokens, are in
[`preview/preview.css`](preview/preview.css), and
[`preview/index.html`](preview/index.html) shows them all on one page.

### Shared utilities

| Utility | Classes |
|---|---|
| `card` | `rounded-lg border border-border bg-surface` |
| `control` | `rounded-md border border-border-strong bg-surface text-text transition-colors placeholder:text-muted` |
| `raised-ring` | `bg-raised text-text shadow-[inset_0_0_0_1px_var(--color-border-strong),inset_0_1px_0_rgb(255_255_255/0.06)]` |
| `chip` | `rounded-md text-text-2 transition-colors hover:bg-raised hover:text-text` |
| `btn` | `inline-flex h-9 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-[color,background-color,scale] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100` |
| `btn-primary` | `bg-accent text-accent-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] hover:bg-accent-hover` |
| `btn-secondary` | `raised-ring` |
| `btn-ghost` | `bg-transparent text-text-2 hover:bg-raised hover:text-text` |

### The header

56px tall from `sm` up, `bg`, with a `border` hairline below it. Below `sm` it
wraps, with 12px above and below.

- **The logo mark**: an 8px `accent` square turned 45°, with 2px corners.
- **The wordmark**: the site's name at 16px medium, split at its last dot, with
  the part from the dot on in `muted` at 400: "ninjagoldfinch" and ".lol".
- **Nav links**: 32px tall, 12px side padding. `chip` at rest; `rounded-md
  raised-ring` and `aria-current="page"` on the section being shown.
- **The search**: 360px wide at the right, 36px tall, with the `search` icon
  inside and **no button**: Enter submits it, with or without JavaScript. It is
  left out on the front page, whose hero has the search, so a page never shows
  two boxes.

### The footer

`mt-16 border-t border-border pt-8 pb-12 text-13 text-muted`: 64px above its
hairline, then 13/20 in `muted`.

- **A row of links**, 16px apart: "About", and "Kage", which goes straight to
  `https://kagerec.gg/` (the site's ADR-085). Each is `font-medium text-text-2
  hover:text-text`.
- **The legal notice** under it, at most 72 characters wide. On the site this
  is Riot's required wording and is on every page.

### Buttons

| Kind | Classes | Notes |
|---|---|---|
| Primary | `btn btn-primary` | One per page: the site's is Search |
| Primary, large | `btn btn-primary h-12 px-5 text-15` | The front page's hero |
| Secondary | `btn btn-secondary` | Refresh, Older, "Back to search" |
| Secondary, small | `btn h-8 btn-secondary px-3` | Beside a 32px select: the Apply button a form shows without JavaScript |
| Ghost | `rounded-md px-2 py-1 text-xs text-text-2 transition-colors hover:bg-raised hover:text-text` | "Details" on a match row, over a `chevron-down` button of the same look |

A button is 36px tall, 48px in the hero, 32px beside a select. `btn-ghost` is
defined and not yet used (observed); the ghost buttons in the match row write
the same look out.

A link can be a button: "Older" and "Back to search" are links with
`btn btn-secondary`.

### Fields

| Kind | Classes |
|---|---|
| Search box | `h-9 w-full control pr-3 pl-9 text-sm`, with the `search` icon at `left-3` |
| Search box, large | `h-12 w-full control pr-4 pl-11 text-base`, with the icon at `left-4` |
| Select | `h-8 appearance-none control pr-8 pl-3`, with a `chevron-down` at `right-2` in place of the browser's arrow |

A field is filled with `surface` and edged with `border-strong`, on the page or
on a card. Its only focus style is the ring. Every field has a label; in the
site each is visually hidden, because the placeholder or the first option names
the field.

### Segmented control

For a filter with a few choices: the patch, the role. Each item is a link with
`aria-current="page"` on the current one, so each view has a URL.

| Part | Classes |
|---|---|
| Container | `inline-flex flex-wrap gap-0.5 rounded-[10px] bg-surface p-0.5 ring-1 ring-border ring-inset` |
| Item | `flex h-7 items-center gap-2 rounded-md px-3` |
| Current | `raised-ring` |
| Other | `text-text-2 transition-colors hover:text-text` |

A role's item carries League's position icon at 14px before its label, kept
grey (`grayscale brightness-110`) and at 70% opacity when not selected.

A longer list of choices is a row of `chip` links with `raised-ring` on the
current one (the builds on a champion page).

### Tabs

For switching between views of one thing: a match's scoreboard and its
timeline.

| Part | Classes |
|---|---|
| Container | `flex gap-1 border-b border-border` |
| Item | `-mb-px border-b-2 px-3 py-2 text-sm` |
| Current | `border-text text-text` |
| Other | `border-transparent text-muted hover:text-text` |

### Links

| Kind | Classes |
|---|---|
| Onward, with an icon | `inline-flex items-center gap-1 text-text-2 transition-colors hover:text-text` |
| In a sentence | `text-text-2 underline decoration-border-strong underline-offset-3 hover:text-text` |
| A name in a table | `decoration-border-strong underline-offset-3 hover:underline`, in the cell's own colour |
| In the footer | `font-medium text-text-2 hover:text-text` |

No link is lavender.

### Cards

| Kind | Classes |
|---|---|
| Card | `card p-5` |
| Compact card | `card` with `px-4` on its parts: a list, a table |
| Card with a header | the header is `border-b border-border px-4 py-3`, its heading `font-medium` |
| Card with a footer | the footer is `border-t border-border px-5 py-4` |
| Block inside a card | `rounded-md bg-raised p-4 ring-1 ring-border ring-inset` |
| Card that is a link | `card px-3 py-2 transition-colors hover:border-border-strong hover:bg-raised` |

Cards in a column are 16px apart. Rows that are each a card are 8px apart.

### Headings

| Kind | Classes |
|---|---|
| Page | `text-32 font-medium` |
| Front page | `text-32 font-medium text-balance sm:text-44` |
| Profile name | `text-2xl font-medium sm:text-32`, the tag after it `font-normal text-muted` |
| Section | `text-base font-medium` |
| Small label | `text-13 text-muted`, or `text-xs text-muted` above a figure |
| Headline figure | `font-mono text-xl font-medium tabular-nums`, under a small label |

### Small marks

| Kind | Classes |
|---|---|
| Tag | `rounded-sm border border-border px-1 text-xs font-normal whitespace-nowrap text-muted` ("Low sample") |
| Level, on a 56px icon | `absolute -right-2 -bottom-2 flex h-5 min-w-5 items-center justify-center rounded-sm bg-bg px-1 font-mono text-xs font-medium ring-1 ring-border-strong ring-inset` |
| Lane, on a 56px icon | `absolute -bottom-2 -left-2 size-6 rounded-full bg-bg p-0.5 ring-1 ring-border-strong brightness-110 grayscale ring-inset` |
| Count or level, on a small icon | `absolute -right-1 -bottom-1 min-w-4 rounded-sm border border-border-strong bg-bg px-0.5 text-center font-mono text-xs font-medium` |
| Status dot | `size-2 shrink-0 rounded-full` and one of `bg-loss` (critical), `bg-warn` (warning, or a maintenance under way), `bg-muted` (information), `ring-1 ring-muted ring-inset` (a scheduled maintenance: hollow, the least of the four) |
| Healthy status | a `size-3 rounded-full bg-ok` dot centred in a `size-10 rounded-full bg-ok/15` halo |

There are no pills. The front page's patch and its count of games, once pills,
are headline figures under small labels.

### Tables

The two boards, the front page's and `/champions`:

- The table is `w-full` inside a `card`, in the body size.
- The head row is 36px tall, `text-xs text-muted`, with `font-normal` headings
  and a hairline under it. A heading that sorts is a link; the sorted one is
  `text` and carries a 12px `arrow-down`.
- Cells have 16px side padding. Values are `text-2` with tabular figures,
  right-aligned; the sorted column is `text`. The rank column is mono
  `text-xs` in `muted`.
- The first cell is a 28px champion icon, a 12px gap, then the name at medium
  in `text`.
- Rows are 44px tall on the front page and 40px on `/champions`, separated by
  a `border` hairline, with no vertical rules and no striping. A row under the
  pointer is `text` at 3%.
- On `/champions` the head row sticks to the top of the window from `sm` up
  (`sticky top-0 bg-surface`, its hairline an inset shadow). Below `sm` the
  table scrolls sideways inside its card instead.

The match page's scoreboard was not rebuilt and differs (observed): its cells
are padded `px-2 py-2` with `px-4` on the first and last, its headings are
`font-medium`, and its rows are divided with `divide-y divide-border`.

### Win-rate bar

The site's signature. Every champion win rate is drawn around 50%, so that
52.6% and 52.1% look different (the site's ADR-082).

- **Track**: 160px by 6px, 3px corners, `text` at 6%.
- **Bar**: grows from the middle of the track. Above 50 it runs right in
  `text-2`; below 50 it runs left in `text` at 30%. Its width is
  `min(|value − 50| / 4, 1) × 50%` of the track, so it reaches the end at 46%
  and at 54%.
- **The line at 50%**: 2px wide, `accent`, reaching 4px above and below the
  track. It is always there, even when the bar has no width.
- **The value**: beside the bar in a 48px column, to one decimal, medium, in
  `text`, or in `muted` for a low sample.
- **The caption** under the table, in `text-xs text-muted`: "Bars run from 46%
  to 54% win rate, the lavender line marks 50%". On `/champions` a short
  `accent` line stands before it as a key. On the front page a mono scale,
  46, 50 and 54, sits under the track.
- The bar is `aria-hidden`; the value is the information. Below `sm` only the
  value shows.

### Rank block

A ranked queue on a profile (the site's ADR-084). A `card p-5`:

- The queue, `text-13 text-muted`.
- **The emblem** of the tier at 88px, overlapping its box by a few pixels,
  beside the tier at 24/32 medium and the League points in mono 14px medium
  `accent`.
- **The LP bar**: a 4px track in `text` at 8%, filled with `accent` to the
  League points. Under it, mono `text-xs` in `muted`: "0" at the left and
  what is left to the next division at the right ("37 LP to Emerald III"). It is a `meter`. From Master up there
  are no divisions, so there is no bar.
- A `border` hairline, then the record at the left and the win rate at the
  right, both `text-2`.
- **The newest games**, for Solo/Duo only: a caption in `text-xs text-muted`,
  then a ten-column strip of 20px cells with 4px corners and 4px gaps. A win
  is `win` mixed 70% into `surface`, a loss is `loss` mixed 65% into
  `surface`, a remake is `raised` with an inset `border-strong` ring. Each
  cell has a title.
- An unranked player gets the same card with the queue and "Unranked".

**Emblems** are Riot's art. The site keeps ten PNGs of its own in
`static/ranked-emblems/`, cropped from CommunityDragon's files to one centre
square and saved at 176px for drawing at 88px. They are not in this package.

### Status card

Riot's status for a region, on the front page beside the hero (the site's
ADR-082 and ADR-083). A `card p-5` that ends at its own content:

- **A header row**: the heading "Server status" at 16/24 medium, and the region
  select at the right.
- **When all is well**: the healthy halo centred, a medium headline, and one
  line of `text-xs text-muted`.
- **Otherwise a summary line**: the worst entry's status dot and a headline in
  `text-2`. The headline names a maintenance by its state: "1 maintenance in
  progress" only when Riot says it is under way, "1 scheduled maintenance"
  when it is not.
- **Each entry in a block** (`rounded-md bg-raised p-4 ring-1 ring-border
  ring-inset`), 8px apart: its title at 15px medium, a meta line in
  `text-xs text-muted`, then the newest update in `text-2`, clamped to three
  lines.
- **A footer row**, `flex items-end justify-between gap-3`: the caption "Riot
  status feed for Oceania, checked 3 minutes ago" in `text-xs text-muted` at
  the left, and a "Status page" link with `arrow-up-right` at the right. The
  caption wraps in its own column (`min-w-0`) and the link never shrinks
  (`shrink-0`, `ml-auto`), so a long region name cannot push the link onto a
  line of its own; the link sits level with the caption's last line.

From `lg` up the hero is a grid, `minmax(0,7fr) minmax(0,5fr)` with a 48px
gap and its items centred, the card in the second column. Below `lg` they
stack: the hero's text, the card, then the board.

### Match row

One card per match on a profile, 88px tall, 8px apart (the site's ADR-082).
`relative flex min-h-22 flex-wrap items-center gap-3 card py-3 pr-3 pl-5`.

- **The result stripe**: 3px wide on the left edge, inset 12px from the top
  and bottom, its right corners rounded: `win`, `loss`, or `muted` for a
  remake.
- **The result**, at least 112px wide: "Victory", "Defeat" or "Remake" at
  medium in `win`, `loss` or `text-2`; the queue in `text-2`; the length and
  age in `text-xs text-muted`, never wrapping.
- **The champion**, 56px with 8px corners, the level badge on its lower right
  corner and the lane badge on its lower left.
- **Spells and runes**, 60px: a two by two grid of 28px icons, 4px apart.
- **The score**, 112px: K / D / A at 15px medium with the deaths in `loss`;
  the ratio in `text-xs text-text-2`; the CS line in `text-xs text-muted`.
- **The items**: 34px slots with 4px corners, 4px apart, the trinket 4px
  further off. An empty slot is `raised` with an inset `border` ring.
- **Details**: a ghost link over a ghost `chevron-down` button.

It is a wrapping row, not a grid: when the items do not fit, they and Details
wrap to a second line together.

### Bars

A share of a maximum is a thin bar under or beside the figure: a
`h-1 rounded-full bg-raised` track with a `h-1 rounded-full bg-muted` fill. The
bar is `aria-hidden`; the figure beside it is the information.

### Images and icons

- Game icons are square with an explicit width and height, and load lazily
  below the fold. A champion icon has `raised` behind it while it loads. Corners follow
  [Shape](#shape): 4px for items, spells and runes, 6px for a champion in a
  row.
- The first screen's icons load eagerly and at high priority (the site's
  ADR-080).
- A missing icon is a `raised` square of the same size and corner.
- League's position icons are kept grey: `grayscale brightness-110`.

### Tooltip

`rounded border border-border bg-bg/95 px-2 py-1 text-xs whitespace-nowrap shadow-lg`.

### Dialog

A native `<dialog>`. Without JavaScript its content is part of the page; with
it, the same element opens as a modal.

- At most 60rem wide and never closer than 1rem to the window's edge; at most
  the window's height less 2rem, scrolling inside.
- 4px corners, `--shadow-2xl`, over a backdrop of `bg` at 75%.
- A click on the backdrop closes it.
- The page behind does not scroll (`html:has(dialog:modal)`, in
  [`base.css`](tokens/base.css)).

### Charts

- Our team is `team-blue` and theirs is `team-red`, whichever side of the map
  each played, and never `win` and `loss`
  ([0006](docs/decisions/0006-our-team-is-blue.md)). The site's one chart, the
  gold difference on the match page, colours by side of the map instead:
  `team-blue` is the Blue side (observed at `ed07ee0`).
- A filled area fades from 50% of its colour at the line to 4% at the axis.
- Grid lines and axes are `border` at reduced alpha, so the data sits above
  them.
- A chart that needs JavaScript for a detail (a crosshair) is still readable
  without it.

### The mark

[`assets/mark.svg`](assets/mark.svg) is the site's favicon: a pale purple "N"
on a deep purple square with rounded corners. It is unchanged by the redesign.

Its three colours are hex values written into the file: `#6B3FB8` (the square),
`#C4A2F2` (the letter) and `#14161C` (the letter's outline). **None of them is
a token.** The letter is close to `accent` (`#c9a8fb`) and the outline is close
to `bg` (`#0d1014`), but neither is equal, and the square's purple is used
nowhere else.

The header does not use this file. Its logo mark is the small lavender diamond
described under [The header](#the-header). See [Not decided](#not-decided).

## Not decided

These are open. Do not settle one inside a feature; write a
[decision](docs/decisions/README.md) first.

| Question | What is known |
|---|---|
| A light theme | Not planned. The site's plan says dark only for its first version |
| How a project gets the fonts | The site installs `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono` and hosts the files itself. This package names the families and ships no font. Whether it should carry them, or each project loads its own, is unasked |
| The 4px corner | Item, spell and rune icons, empty slots, the tooltip and the dialog use Tailwind's plain `rounded`, which has no variable. A project without Tailwind has to write 4px as a literal. A token for it would be this package's invention |
| The 10px corner and the small bar corners | The segmented control's container is `rounded-[10px]`; bars take 1px to 3px. Literals in the site |
| The two white highlights | `rgb(255 255 255 / 0.06)` on a raised ring and `rgb(255 255 255 / 0.25)` on the primary button are literals in the site's `src/app.css`. They are the only colours there that are not tokens |
| Publishing the shared utilities | `card`, `control`, `btn` and the rest live in the site's `src/app.css`. This package publishes no classes. A second project writes them again from [Shared utilities](#shared-utilities) until a decision says otherwise |
| Motion beyond a colour change | The site has a 150ms colour transition and a pressed scale. Whether a desktop application should have more is unasked |
| Team colours where there is no "our team" | A match opened by itself, with no player picked out, has two teams and neither is ours. [0006](docs/decisions/0006-our-team-is-blue.md) does not cover it. The site colours such a match by side of the map |
| The site's match page when a player is picked out | Opened from a profile, the page knows whose match it is, and its chart still colours by side of the map. Whether the site changes to follow 0006 is unasked |
| `team-blue` beside the lavender | The site's brief says to check it in the match details and nudge it as `win` was nudged only if the two blur. It is unchanged. Unverified whether the check was made |
| The mark's colours, and two marks | Three hex values that are not tokens. The header draws a lavender diamond instead of this mark. Which one a second project shows, and where, is unasked |
| The pages the redesign did not rebuild | The match page and the champion page keep text glyphs for arrows, 6px steps and `font-medium` table headings. Whether they follow the boards' pattern is the site's to settle |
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
- When the site moves on, re-read it and correct this package, as
  [0005](docs/decisions/0005-re-baseline-on-the-redesigned-site.md) did.
