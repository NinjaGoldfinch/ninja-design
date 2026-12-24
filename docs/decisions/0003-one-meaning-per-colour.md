# 0003: One meaning per colour

- **Status:** Superseded by 0006
- **Date:** 2026-12-05 (recorded; the decision is older)
- **Rests on:** `ninjagoldfinch-lol` at commit `4f1cfb0`: the comments in `src/app.css`, and how the components use the tokens

## Context

A statistics site has several pairs of opposites that could share colours: a
win and a loss, a healthy server and a broken one, the Blue side of the map
and the Red side. Sharing them makes a chart or a status line say something it
does not mean. The Blue side can lose.

The site's stylesheet keeps them apart, and says so in its comments: the
healthy state is "green, not the win blue", and the map sides are "Blue and
Red, not win and loss".

## Decision

Each meaning has its own token, and a token is used for nothing else.

| Token | Meaning |
|---|---|
| `win`, `loss` | The result of a game |
| `ok`, `warn` | The health of a service |
| `team-blue`, `team-red` | The side of the map |

A win is blue and a loss is red. Green is kept for `ok`.

`loss` is also the colour of an error and of a critical incident. That is how
the site uses it today.

## Consequences

- A new meaning gets a new token and a decision, not a borrowed colour.
- `win` and `team-blue` are close, as are `loss` and `team-red`. They are kept
  as separate tokens so that either can move without the other.
- Why a win is blue and not green is not written down in the site. The reason
  is unknown here.
