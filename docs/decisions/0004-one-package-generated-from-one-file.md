# 0004: One package, generated from one file

- **Status:** Proposed
- **Date:** 2026-12-05
- **Rests on:** the planning conversation of 2026-12-05

## Context

The site uses Tailwind 4, which reads tokens from an `@theme` block. The
recorder's window uses plain CSS, which reads custom properties from `:root`.
Both need the same values, and agents working in either repository need to
read the rules without access to a second repository.

## Decision

- **One installed package.** Each project adds `ninja-design` as a development
  dependency, pinned to a tag. The tokens and `DESIGN.md` then sit inside that
  project's `node_modules`.
- **One source file.** `tokens/tokens.json` holds every value. A script with
  no dependencies writes the rest: `tokens.css` for plain CSS, `theme.css` for
  Tailwind, and the reference table.
- **Generated files are committed**, so installing the package runs nothing.
  `npm run check` fails when one is out of date.
- **Tokens and rules only.** No components are published until two projects
  need the same one.

## Consequences

- A colour changes in one place, and reaches a project when that project
  raises its pinned version.
- Tailwind's defaults for type, radius, spacing and shadow are copied into
  `tokens.json` for the plain CSS entry point. If the site moves to a Tailwind
  version that changes a default, the copy must be re-read.
- **Unverified:** installing from a Git tag has not been tried, because no tag
  exists yet. Installing from a packed copy of this package has.
- **Unverified:** the defaults were read from Tailwind 4.3.5. The site locks
  4.3.3, and the two have not been compared.
