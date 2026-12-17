# 08 — Every Project wall row lines up its art, index, and title

Status: ready-for-owner-review

## Parent

[Approved ticket index](README.md)

Follow-up to [07 — Groovebox tile uses the shared tile meta](07-groovebox-shared-tile-meta.md),
raised during its review on 2026-12-16. This ticket changes the wall's layout. The
[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md#out-of-scope)
lists wall layout changes as out of scope, so the owner's approval of this ticket is
what authorises it.

## Problem

In two-column layout, the two tiles in a Project wall row line up only when their art
happens to be the same height. Each tile is its own grid, so its art and meta rows are
sized on their own:

- Ticket 07 lined up Elevated BPM with Elevated Decks. It did this by giving the
  groovebox faceplate the booth art's 460×272 proportions and by making the shared
  `.chameleon-tile` pack its rows to the top. That works only while those two share a
  row.
- At 1440px, Terminal One's art is 284px tall and Telescope's is 272px. Their index
  and title rows are 11px apart.
- [Birdsview ticket 03](../birdsview-featured/03-lead-the-wall.md) puts Birdsview at
  position 1. That changes every pair: Birdsview + Elevated BPM, Elevated Decks +
  Terminal One, Telescope + Sound City. With today's art heights, none of those rows
  line up. Elevated BPM's faceplate is about 330px tall at 1440px, and Birdsview's
  stage about 280px.

Tuning each tile's proportions to match its neighbour breaks every time the featured
order changes.

## What to build

Let the wall size each row's art band and meta band once, for both tiles in the row,
using CSS subgrid:

- Each wall item spans two rows of the wall grid, and the wrappers between the item
  and the tile's art and meta pass those rows down with `grid-template-rows: subgrid`.
  Those wrappers are the list item, `.tile-motion`, and the `.chameleon-tile` link.
- In a row, the art band is as tall as the taller art and the meta band as tall as
  the taller meta, so the index and title rows line up whatever the pairing.
- Keep today's spacing: the gap between art and meta and the gap between wall rows
  stay `1rem`, and the tile's padding and border keep framing both bands.
- In one-column layout (below 56rem), each tile keeps its own height, as today.
- Each identity's art must look right when its band is taller than the art. Decide
  per tile whether the art frame fills the band or holds its own height. Elevated
  Decks centres its booth SVG in its stage, and the groovebox faceplate keeps its
  aspect ratio. No identity's own look changes.
- Once the subgrid aligns rows, check whether ticket 07's `align-content: start` on
  `.chameleon-tile` and the faceplate's fixed `460 / 272` ratio are still needed. Keep
  them only if they still do something useful.
- Crescendo, the off-screen pause, the focus ring, Enter activation, and tap-and-hold
  are unchanged. The `.tile-motion` wrapper stays the element that carries
  `data-crescendo` and `data-in-view`.

## Acceptance criteria

- [x] A failing test, written first, finds the row partner of every tile in the
      featured selection, not only Elevated BPM. At 1440px it checks that the art
      bands match in height and that the index rows and title rows line up within
      1px. It reads the order from the selection, so it holds after Birdsview ticket 03.
- [x] The same test passes for a fixture wall in Birdsview ticket 03's order (birdsview,
      elevated-bpm, elevated-decks, terminal-one, telescope, sound-city), so the
      alignment doesn't depend on today's pairs.
- [x] Below 56rem, tiles stack with their current spacing (`tests/home-spacing.spec.ts`
      and `tests/polish-and-audit.spec.ts` responsive checks pass unchanged).
- [x] A tile alone in the last row (an odd-length wall) renders at its natural height.
- [x] Ticket 07's groovebox alignment test still passes, or is folded into the new
      all-rows test.
- [x] No identity's art, palette, motif, or motion changes. Captures at 390, 768, and
      1440px show every row, stored under `docs/verification/showcase-refresh/08/`.
- [x] Crescendo exclusivity, Site intro index coupling, off-screen pause, keyboard
      focus, and mobile touch specs pass unchanged.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the aligned wall. Leave unchecked until the owner responds.

## Blocked by

Resolved — owner approved on 2026-12-17 to land alongside [Birdsview ticket 03](../birdsview-featured/03-lead-the-wall.md).

## Verification evidence

- **TDD (red → green):** [tests/wall-row-alignment.spec.ts](../../tests/wall-row-alignment.spec.ts) was written first and failed red on `terminal-one / telescope art height` (`11.56px` offset before subgrid). After adding CSS subgrid in `src/app/globals.css`, both tests passed: the live featured selection at `1440px` + stacked spacing at `390px`/`768px`, and the fixture build covering both the 6-tile Birdsview-first order and an odd 3-tile wall.
- **Visual inspection & regression catch:** inspecting `wall-1440.png` caught the Elevated BPM faceplate (`aspect-ratio: 460 / 272`) widening past its column when stretched to Birdsview's taller art band. Added a horizontal inner-padding bounds check to `tests/wall-row-alignment.spec.ts` (confirmed red: `1410.14 <= 1352`), then locked `.project-wall__grid .chameleon-tile > :first-child` to `width: 100%; min-width: 0; height: 100%;` (preserving identity `min-height: 17rem` rules verified by `tests/new-project-readiness.spec.ts`). Ticket 07's redundant `align-content: start` on `.chameleon-tile` was removed; `.groovebox-tile__faceplate`'s `aspect-ratio: 460 / 272` stays so the faceplate holds its proportions when unstretched. Ticket 07's single-pair alignment test was folded into `tests/wall-row-alignment.spec.ts`.
- **Captures:**
  - [`docs/verification/showcase-refresh/08/wall-390.png`](../../docs/verification/showcase-refresh/08/wall-390.png)
  - [`docs/verification/showcase-refresh/08/wall-768.png`](../../docs/verification/showcase-refresh/08/wall-768.png)
  - [`docs/verification/showcase-refresh/08/wall-1440.png`](../../docs/verification/showcase-refresh/08/wall-1440.png)
- **Commands:** full Playwright suite `558 passed, 2 skipped` (0 failed); `npm run lint`, `npm run typecheck`, and `npm run build` (`24/24` static pages) all passed.
- **Owner approval pending:** visual sign-off on the aligned wall captures above.
