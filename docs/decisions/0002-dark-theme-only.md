# 0002: Dark theme only

- **Status:** Accepted
- **Date:** 2026-12-05 (recorded; the decision is older)
- **Rests on:** `ninjagoldfinch-lol` at commit `4f1cfb0`: `docs/IMPLEMENTATION.md`, "Shared layout", and the comment at the top of `src/app.css`

## Context

The site's plan says: "Dark theme only for v1. One theme is less CSS to
maintain." Its stylesheet sets `color-scheme: dark` and defines one set of
colours.

This record copies that decision here so that it holds for every project that
uses the package.

## Decision

There is one theme, and it is dark. The package publishes one value for each
token.

## Consequences

- No token has a light counterpart, and no component needs a second set of
  colours.
- `base.css` sets `color-scheme: dark`, so form controls and scroll bars drawn
  by the browser are dark too.
- The site's plan limits this to its first version. A light theme later would
  be a new decision, and would mean a second value for every colour token and
  a contrast check of each.
