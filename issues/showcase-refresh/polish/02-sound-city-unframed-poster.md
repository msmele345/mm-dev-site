# 02 — Sound City poster drops its amber frame

Status: ready-for-agent

## Parent

[Showcase refresh polish index](README.md)

Raised during the owner's production review of the Project wall on 2026-12-18.

## Problem

The Sound City tile's poster has a 4px amber border
(`.sound-city-tile__poster { border: 4px solid var(--tile-accent) }` in
`src/components/showcase/identities/sound-city/identity.css`). On hover and focus, the
shared shell also turns the tile's own border amber. Together they put two amber
rectangles around the Violet haze rig, which is meant to be the tile's highlight. The
heavy frame pulls the eye away from the beams and makes the poster look boxed in
rather than lit.

The [refresh spec](../../../docs/sound-city-and-elevated-decks-refresh-spec.md) keeps
amber for the flyer's signal elements (the stamp, the amber rule, the lineup). It
doesn't require a frame.

## What to build

Remove the poster's amber border so the rig runs to the poster's edge, like a printed
flyer:

- Delete the poster's `border`. Keep amber on the flyer signal elements: the
  `CHI / SOURCE VERIFIED` stamp, the 4px rule under TONIGHT, the tile index, and
  "Open case study".
- Keep the poster's size. The art band and the row alignment must not shift by the 8px
  the border took. Adjust padding or the rig's inset if needed.
- The side battens stay pinned to the poster's gutters and stay visible from 320px to
  1536px.
- The shared tile shell's hover and focus border (`.chameleon-tile:is(:hover,
  :focus-visible)`) is unchanged. It is shared by every tile and out of scope.
- No change to the rig artwork, motion, palette, or the case-study hero.

Optional, only if the owner asks during review: small amber tape tabs on two poster
corners, so it reads as a flyer pasted on a wall. Don't build this by default.

## Acceptance criteria

- [ ] A failing test, written first, checks that the Sound City poster has no visible
      border (computed border width 0, or a border colour that isn't amber). It passes
      after the change.
- [ ] `tests/sound-city-tile.spec.ts` still passes, including the amber exclusion
      check (the rig and battens never paint `#ffb000`) and the Site intro accent.
- [ ] The stamp, the TONIGHT rule, the index, and "Open case study" are still amber.
- [ ] At 1440px, the Sound City row still lines up within 1px
      (`tests/wall-row-alignment.spec.ts` passes), and the poster's height is within 1px
      of its height before the change.
- [ ] Reduced motion still shows the deliberate static rig.
- [ ] Captures at 390, 768, and 1440px, before and after, stored under
      `docs/verification/showcase-refresh/polish/02/`.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the unframed poster. Leave unchecked until the owner responds.

## Blocked by

None (can start immediately).

## Verification evidence

_Recorded by the agent working the ticket._
