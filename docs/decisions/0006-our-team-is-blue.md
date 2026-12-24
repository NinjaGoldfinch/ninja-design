# 0006: Our team is blue, theirs is red

- **Status:** Accepted
- **Date:** 2026-12-24
- **Rests on:** the owner's decision on 2026-12-24; the site, `ninjagoldfinch-lol`, at commit `ed07ee0`: `src/lib/components/TimelineChart.svelte`

## Context

[0003](0003-one-meaning-per-colour.md) took the site's meaning for `team-blue`
and `team-red`: the sides of the map. Kage's timeline is about one player, and
draws that player's team against the other. By side of the map, our own colour
would change from game to game.

## Decision

Our team is always `team-blue` and theirs is always `team-red`, whichever side
of the map each played. Our team is the team of the player the page or
recording is about.

The rest of 0003 stands and is restated here. Each meaning has its own token,
and a token is used for nothing else:

| Token | Meaning |
|---|---|
| `win`, `loss` | The result of a game |
| `ok`, `warn` | The health of a service |
| `team-blue`, `team-red` | Our team, their team |

A win is blue and a loss is red. `loss` is also an error and a critical
incident. Green is kept for `ok`. A new meaning gets a new token and a
decision.

## Consequences

- No value or token name changes.
- The colours no longer say which side of the map a team played. A view that
  needs to say so uses words.
- The names can mislead: `team-blue` is not the Blue side.
- This departs from the site, whose match chart still colours by side of the
  map. Whether the site follows is not decided.
- **Not decided:** the colours in a view with no "our team". It is listed in
  `DESIGN.md`.
