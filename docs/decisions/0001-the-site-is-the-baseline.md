# 0001: The site is the baseline; the old recorder's styles are not a source

- **Status:** Accepted
- **Date:** 2026-12-05
- **Rests on:** the owner's instruction on 2026-12-05; `ninjagoldfinch-lol` at commit `4f1cfb0`

## Context

Two projects are meant to look alike: the site, ninjagoldfinch.lol, and the
recorder. Each has styles of its own today. The site's are twelve colour
tokens in `src/app.css` and Tailwind's defaults for everything else. The
recorder's are a separate set of custom properties in plain CSS.

A shared package has to start from one of them, or from a blend.

## Decision

The package starts from the site as it stands, and only from the site.

Nothing is carried over from `ninja-recorder`: no colour, no size, no
component style. The owner considers those styles out of date. The recorder is
restyled to match this package, not the other way round.

## Consequences

- The site can adopt the package without any visible change: the values are
  the ones it already has.
- The recorder's interface is restyled from these tokens. Its existing
  stylesheet is not a reference for that work.
- The site was designed for web pages. It has no title bar, settings window,
  video player or timeline. Those are gaps in this package, listed under "Not
  decided" in `DESIGN.md`, and each needs its own decision when the recorder
  reaches it.
