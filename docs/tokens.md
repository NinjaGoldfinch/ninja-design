# Token reference

Generated from [`tokens/tokens.json`](../tokens/tokens.json) by `scripts/build.mjs`. Do not edit by hand.

The tokens marked "site" are those of `src/app.css` in `NinjaGoldfinch/ninjagoldfinch-lol` at commit `ed07ee0` (2026-12-08), read on 2026-12-08. Those marked "Tailwind" are defaults of Tailwind 4.3.3, the version the site locks, read from its `theme.css`.

## Colour

Copied exactly from the site's `@theme` block, in its order.

| Token | Value | sRGB | On `bg` | On `surface` | On `raised` | Use |
|---|---|---|---|---|---|---|
| `--color-bg` | `oklch(0.17 0.01 260)` | `#0d1014` | 1.00:1 | 1.06:1 | 1.16:1 | The page and the header. Also the fill of a badge that sits on an icon, and the backdrop behind a modal. |
| `--color-surface` | `oklch(0.2 0.011 260)` | `#13161b` | 1.06:1 | 1.00:1 | 1.10:1 | A card. Also the fill of an input, a select and the segmented control's container. |
| `--color-raised` | `oklch(0.24 0.012 260)` | `#1c1f25` | 1.16:1 | 1.10:1 | 1.00:1 | What is selected or lifted off a card: the active segment, the current nav link, a secondary button, a hover, an empty slot, an icon's placeholder, a block inside a card. |
| `--color-text` | `oklch(0.93 0.005 260)` | `#e6e8eb` | 15.56:1 | 14.73:1 | 13.39:1 | Primary text: headings, names, the figure that matters. |
| `--color-text-2` | `oklch(0.78 0.01 260)` | `#b4b8be` | 9.55:1 | 9.05:1 | 8.22:1 | Secondary text and table values. A link at rest. The fill of a win-rate bar above 50%. |
| `--color-muted` | `oklch(0.66 0.012 260)` | `#8e929a` | 6.15:1 | 5.82:1 | 5.29:1 | Labels, meta and captions only. Placeholders. The fill of a neutral bar. |
| `--color-accent` | `oklch(0.79 0.12 302)` | `#c9a8fb` | 9.52:1 | 9.01:1 | 8.19:1 | Lavender, only where it means something: the primary action, the logo mark, the focus ring, the 50% line of a win-rate bar, and League points. |
| `--color-accent-hover` | `oklch(0.83 0.11 302)` | `#d4b6ff (clipped)` | 10.90:1 | 10.32:1 | 9.38:1 | The primary button under the pointer. |
| `--color-accent-ink` | `oklch(0.2 0.04 302)` | `#191125` | 1.05:1 | 1.01:1 | 1.11:1 | Text on lavender. |
| `--color-win` | `oklch(0.74 0.1 218)` | `#56bad5` | 8.55:1 | 8.09:1 | 7.35:1 | A won game. Blue nudged toward teal, so it never blurs into the lavender. |
| `--color-loss` | `oklch(0.67 0.15 22)` | `#e26b6a` | 5.96:1 | 5.64:1 | 5.13:1 | A lost game, a death count, a form error, a critical incident. |
| `--color-ok` | `oklch(0.76 0.15 150)` | `#61cb7c` | 9.44:1 | 8.93:1 | 8.12:1 | A healthy state, such as server status. Green, and never used for a win. |
| `--color-warn` | `oklch(0.8 0.14 80)` | `#edb345` | 10.10:1 | 9.56:1 | 8.69:1 | Degraded but not down: a warning incident, a maintenance under way. |
| `--color-team-blue` | `oklch(0.7 0.12 245)` | `#58a5e4` | 7.23:1 | 6.85:1 | 6.22:1 | Our team in a chart, whichever side of the map it played. Not a win, and not the Blue side. |
| `--color-team-red` | `oklch(0.66 0.16 20)` | `#e36368` | 5.70:1 | 5.39:1 | 4.90:1 | Their team in a chart, whichever side of the map it played. Not a loss, and not the Red side. |

The sRGB column is the nearest hex value, for the places that cannot take `oklch()`, such as a window background set in a configuration file. The token is the `oklch()` value; the hex is derived from it and is never the source.

The contrast columns are WCAG 2 ratios of the token as text on that background, computed by the build. A ratio of 1.00:1 is the token on itself.

### Lines

A line is a colour mixed into transparent, so it is that colour at that alpha and what is seen depends on what is behind it. Each cell is the line as drawn over that background, and its contrast against that background.

| Token | Value | Over `bg` | Over `surface` | Over `raised` | Use |
|---|---|---|---|---|---|
| `--color-border` | `color-mix(in oklab, var(--color-text) 9%, transparent)` | `#202327` 1.21:1 | `#26292e` 1.24:1 | `#2e3137` 1.27:1 | The hairline: a card's edge, a row divider, a table line. |
| `--color-border-strong` | `color-mix(in oklab, var(--color-text) 14%, transparent)` | `#2b2e32` 1.40:1 | `#313438` 1.44:1 | `#383b41` 1.47:1 | The edge of a control: inputs, selects, secondary buttons, the ring of what is selected, a badge on an icon. Also the underline of a link in a sentence. |

### Pairs that put dark text on a colour

| Text | Background | Ratio | Where |
|---|---|---|---|
| `accent-ink` | `accent` | 9.08:1 | The primary button |
| `accent-ink` | `accent-hover` | 10.41:1 | The primary button under the pointer |
| `bg` | `text-2` | 9.55:1 | A filled square in the skill order |

## Type

The site declares the two families and the four sizes Tailwind lacks. The rest are the Tailwind defaults it uses, copied so a project without Tailwind gets the same values. No weight is above 500 and no size is below `--text-xs`.

| Token | Value | From | Use |
|---|---|---|---|
| `--font-sans` | `'IBM Plex Sans', system-ui, sans-serif` | site | All text. The site loads weights 400 and 500 only. |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, monospace` | site | Headline figures, League points, a badge on an icon, the rank column, and meta lines made of figures. |
| `--text-xs` | `0.75rem` | Tailwind | 12/16. Meta, captions, badges, table headings. The smallest size. |
| `--text-xs--line-height` | `calc(1 / 0.75)` | Tailwind | Line height for `--text-xs`. |
| `--text-13` | `13px` | site | 13/20. A small label that names a group, such as a queue. The footer. |
| `--text-13--line-height` | `20px` | site | Line height for `--text-13`. |
| `--text-sm` | `0.875rem` | Tailwind | 14/20. The body: tables, rows, controls. |
| `--text-sm--line-height` | `calc(1.25 / 0.875)` | Tailwind | Line height for `--text-sm`. |
| `--text-15` | `15px` | site | 15/20. The score in a match row, an incident's title, the large Search button. |
| `--text-15--line-height` | `20px` | site | Line height for `--text-15`. |
| `--text-base` | `1rem` | Tailwind | 16/24. Section headings, the wordmark, the large search box. |
| `--text-base--line-height` | `calc(1.5 / 1)` | Tailwind | Line height for `--text-base`. |
| `--text-lg` | `1.125rem` | Tailwind | 18/28. The lead under the front page's heading, and nowhere else. |
| `--text-lg--line-height` | `calc(1.75 / 1.125)` | Tailwind | Line height for `--text-lg`. |
| `--text-xl` | `1.25rem` | Tailwind | 20/28. A headline figure, in the mono family. |
| `--text-xl--line-height` | `calc(1.75 / 1.25)` | Tailwind | Line height for `--text-xl`. |
| `--text-2xl` | `1.5rem` | Tailwind | 24/32. A tier's name in the rank block. The profile name on a narrow screen. |
| `--text-2xl--line-height` | `calc(2 / 1.5)` | Tailwind | Line height for `--text-2xl`. |
| `--text-32` | `32px` | site | 32/40. The page heading. |
| `--text-32--line-height` | `40px` | site | Line height for `--text-32`. |
| `--text-44` | `44px` | site | 44/48. The front page's heading only, from `sm` up. |
| `--text-44--line-height` | `48px` | site | Line height for `--text-44`. |
| `--text-44--letter-spacing` | `-0.02em` | site | Letter spacing for `--text-44`. |
| `--font-weight-normal` | `400` | Tailwind | Body text, table headings, and the muted half of a name. |
| `--font-weight-medium` | `500` | Tailwind | Headings, names, buttons, the figure that matters. The heaviest weight. |

## Shape and space

The site declares the three radii. The rest are the Tailwind defaults it uses.

| Token | Value | From | Use |
|---|---|---|---|
| `--spacing` | `0.25rem` | Tailwind | The unit, 4px. Every gap, padding and fixed size is a multiple of it. |
| `--radius-sm` | `6px` | site | Small things: champion icons, tags, a badge on an icon. |
| `--radius-md` | `8px` | site | Controls: buttons, inputs, selects, segments, nav links, a block inside a card. |
| `--radius-lg` | `12px` | site | Cards. |
| `--radius-full` | `calc(infinity * 1px)` | Tailwind | Status dots, round icons, thin bar tracks. Tailwind's `rounded-full`, which has no variable of its own. |
| `--container-xl` | `36rem` | Tailwind | The lead under the front page's heading; the search page's form. |
| `--container-2xl` | `42rem` | Tailwind | A narrow column: the about page, the front page's recent searches. |
| `--container-6xl` | `72rem` | Tailwind | The page width. |

## Motion

A hover changes colour and background only. The site sets the two defaults in `@theme` and the curve on `:root` in its base layer.

| Token | Value | From | Use |
|---|---|---|---|
| `--ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | site | The one curve. |
| `--default-transition-duration` | `150ms` | site | How long a colour transition takes. |
| `--default-transition-timing-function` | `var(--ease)` | site | The curve a transition follows. |

## Elevation

Tailwind defaults the site uses. Only things that float take a shadow.

| Token | Value | From | Use |
|---|---|---|---|
| `--shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | Tailwind | A tooltip over a chart. |
| `--shadow-2xl` | `0 25px 50px -12px rgb(0 0 0 / 0.25)` | Tailwind | A modal dialog. |

## Breakpoints

Reference only: a custom property cannot be used in a media query, so these are not variables. The site uses these two and no others.

| Name | Minimum width |
|---|---|
| `sm` | `40rem` |
| `lg` | `64rem` |
