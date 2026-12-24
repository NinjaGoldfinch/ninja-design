# Decisions

One short record for each design choice that was argued about, so it is not
reopened every time.

| No. | Decision | Status |
|---|---|---|
| [0001](0001-the-site-is-the-baseline.md) | The site is the baseline; the old recorder's styles are not a source | Accepted |
| [0002](0002-dark-theme-only.md) | Dark theme only | Accepted |
| [0003](0003-one-meaning-per-colour.md) | One meaning per colour | Superseded by 0006 |
| [0004](0004-one-package-generated-from-one-file.md) | One package, generated from one file | Proposed |
| [0005](0005-re-baseline-on-the-redesigned-site.md) | Re-baseline on the redesigned site | Proposed |
| [0006](0006-our-team-is-blue.md) | Our team is blue, theirs is red | Accepted |

## Rules

- Numbered in order from `0001`. A number is never reused, renumbered or
  deleted.
- A record is not edited once it is `Accepted`. A decision that changes gets a
  new record, and the old one gains a `Superseded by NNNN` line in its status.
- Moving a record from `Proposed` to `Accepted` is the owner's call.
- Under 300 words. Say what the record rests on: a file and a commit, or a
  conversation and its date.
- A new record is added to the table above in the same change.
  `npm run check` fails if it is not.

## Template

```markdown
# NNNN: The decision, as a short statement

- **Status:** Proposed
- **Date:** YYYY-MM-DD
- **Rests on:** where this comes from

## Context

What forced a choice.

## Decision

What was chosen.

## Consequences

What follows, good and bad. What is still unknown.
```
