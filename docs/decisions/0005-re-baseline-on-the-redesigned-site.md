# 0005: Re-baseline on the redesigned site

- **Status:** Proposed
- **Date:** 2026-12-08
- **Rests on:** the owner's instruction on 2026-12-08; `ninjagoldfinch-lol` at commit `ed07ee0`: `src/app.css`, its ADR-080 to ADR-085, and `docs/design/unslop/BRIEF.md`

## Context

Version 0.1.0 was read from the site at commit `4f1cfb0` (2026-12-02). On
2026-12-05 the site was redesigned from a design brief: its colours, type,
radii, borders, focus ring and several patterns changed. By
[0001](0001-the-site-is-the-baseline.md) the site is right and this package is
corrected.

## Decision

- **Version 0.2.0 is the site at `ed07ee0`.** Every token, and every rule in
  `DESIGN.md`, was read again from it.
- **Tokens.** Added: `raised`, `border-strong`, `text-2`, `accent-hover`,
  `accent-ink`, the mono family, an 8px radius, the four sizes the site
  declares, `--ease` and the two transition defaults. Changed: `surface`,
  `border`, `muted`, `win`, `loss`, the sans family and two radii. Removed,
  because the site stopped using them: the 30px and 36px sizes, the 600 weight
  and the wide tracking.
- **A line may be a mix.** The site writes its two borders as
  `color-mix(in oklab, var(--color-text) N%, transparent)`. The build accepts
  that form beside `oklch()`, and reports each line as drawn over each surface.
- **`theme.css` carries everything the site declares**, not the colours alone.
  Each token records whether it is the site's or Tailwind's default.

## Consequences

- Values changed and four tokens went, so this is a minor version.
- Tailwind's defaults were re-read from 4.3.3, the version the site locks.
  Compiled with it, `theme.css` and `base.css` give the same custom properties
  as the site's own stylesheet.
- The package names two fonts and an icon set and ships neither. The gaps are
  under "Not decided" in `DESIGN.md`.
- The site does not use this package yet.
- **Unverified:** installing from a Git tag. No tag exists.
