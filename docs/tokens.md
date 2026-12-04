# Token reference

Generated from [`tokens/tokens.json`](../tokens/tokens.json) by `scripts/build.mjs`. Do not edit by hand.

The colours are those of `src/app.css` in `NinjaGoldfinch/ninjagoldfinch-lol` at commit `4f1cfb0` (2026-12-02), read on 2026-12-05. The other groups are the defaults of Tailwind 4.3.5, read from its `theme.css`.

## Colour

Copied exactly from the site's `@theme` block. The only group the Tailwind entry point declares.

| Token | Value | sRGB | On `bg` | On `surface` | Use |
|---|---|---|---|---|---|
| `--color-bg` | `oklch(0.17 0.01 260)` | `#0d1014` | 1.00:1 | 1.10:1 | The page. Also the inside of an input and the empty track of a bar. |
| `--color-surface` | `oklch(0.22 0.012 260)` | `#171b20` | 1.10:1 | 1.00:1 | Anything raised off the page: header, card, row, secondary button. |
| `--color-border` | `oklch(0.32 0.012 260)` | `#2f3339` | 1.51:1 | 1.36:1 | Every line: outlines, dividers, the neutral edge of a row. |
| `--color-text` | `oklch(0.93 0.005 260)` | `#e6e8eb` | 15.56:1 | 14.09:1 | Body text and headings. |
| `--color-muted` | `oklch(0.7 0.01 260)` | `#9b9fa5` | 7.16:1 | 6.48:1 | Secondary text: labels, units, timestamps, placeholders. The fill of a neutral bar. |
| `--color-accent` | `oklch(0.79 0.12 302)` | `#c9a8fb` | 9.52:1 | 8.62:1 | The one brand colour: the site name, links, the primary button, focus, the current choice. |
| `--color-win` | `oklch(0.72 0.13 240)` | `#4baeed` | 7.84:1 | 7.10:1 | A won game. Blue, not green. |
| `--color-loss` | `oklch(0.66 0.17 25)` | `#e8605b` | 5.68:1 | 5.14:1 | A lost game, a death count, a form error, a critical incident. |
| `--color-ok` | `oklch(0.76 0.15 150)` | `#61cb7c` | 9.44:1 | 8.54:1 | A healthy state, such as server status. Green, and never used for a win. |
| `--color-warn` | `oklch(0.8 0.14 80)` | `#edb345` | 10.10:1 | 9.14:1 | Degraded but not down: a warning incident, a maintenance under way. |
| `--color-team-blue` | `oklch(0.7 0.12 245)` | `#58a5e4` | 7.23:1 | 6.55:1 | The Blue side of the map in a chart. Not a win. |
| `--color-team-red` | `oklch(0.66 0.16 20)` | `#e36368` | 5.70:1 | 5.16:1 | The Red side of the map in a chart. Not a loss. |

The sRGB column is the nearest hex value, for the places that cannot take `oklch()`, such as a window background set in a configuration file. The token is the `oklch()` value; the hex is derived from it and is never the source.

The two contrast columns are WCAG 2 ratios of the token as text on that background, computed by the build. A ratio of 1.00:1 is the token on itself.

### Pairs that put dark text on a colour

| Text | Background | Ratio | Where |
|---|---|---|---|
| `bg` | `accent` | 9.52:1 | The primary button, the current segment |

## Type

The site sets no font and no sizes of its own. These are the Tailwind defaults it uses, copied so a project without Tailwind gets the same values.

| Token | Value | Use |
|---|---|---|
| `--font-sans` | `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'` | All text. The system font; no web font is loaded. |
| `--text-xs` | `0.75rem` | Meta text, captions, label headings. |
| `--text-xs--line-height` | `calc(1 / 0.75)` | Line height for `--text-xs`. |
| `--text-sm` | `0.875rem` | The working size: tables, rows, controls. |
| `--text-sm--line-height` | `calc(1.25 / 0.875)` | Line height for `--text-sm`. |
| `--text-base` | `1rem` | Prose, section headings, the large search box. |
| `--text-base--line-height` | `calc(1.5 / 1)` | Line height for `--text-base`. |
| `--text-lg` | `1.125rem` | A headline figure inside a card. |
| `--text-lg--line-height` | `calc(1.75 / 1.125)` | Line height for `--text-lg`. |
| `--text-2xl` | `1.5rem` | The page heading. |
| `--text-2xl--line-height` | `calc(2 / 1.5)` | Line height for `--text-2xl`. |
| `--text-3xl` | `1.875rem` | The front page heading on a narrow screen. |
| `--text-3xl--line-height` | `calc(2.25 / 1.875)` | Line height for `--text-3xl`. |
| `--text-4xl` | `2.25rem` | The front page heading from `sm` up. |
| `--text-4xl--line-height` | `calc(2.5 / 2.25)` | Line height for `--text-4xl`. |
| `--font-weight-normal` | `400` | Body text. |
| `--font-weight-medium` | `500` | Button text, table headings, label headings. |
| `--font-weight-semibold` | `600` | Headings and the figure that matters in a row. |
| `--tracking-wide` | `0.025em` | Upper-case label headings only. |

## Shape and space

Tailwind defaults the site uses.

| Token | Value | Use |
|---|---|---|
| `--spacing` | `0.25rem` | The unit. Every gap, padding and fixed size is a multiple of it. |
| `--radius-sm` | `0.25rem` | The default corner: controls, rows, cards, icons. Tailwind's `rounded` and `rounded-sm`. |
| `--radius-lg` | `0.5rem` | The two large front-page pieces: the big search box and the status card. |
| `--radius-full` | `calc(infinity * 1px)` | Dots, pills, level badges, bar tracks. Tailwind's `rounded-full`, which has no variable of its own. |
| `--container-2xl` | `42rem` | A narrow centred column: the front page search. |
| `--container-6xl` | `72rem` | The page width. |

## Elevation

Tailwind defaults the site uses. Only things that float take a shadow.

| Token | Value | Use |
|---|---|---|
| `--shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` | A tooltip over a chart. |
| `--shadow-2xl` | `0 25px 50px -12px rgb(0 0 0 / 0.25)` | A modal dialog. |

## Breakpoints

Reference only: a custom property cannot be used in a media query, so these are not variables. The site uses these two and no others.

| Name | Minimum width |
|---|---|
| `sm` | `40rem` |
| `lg` | `64rem` |
