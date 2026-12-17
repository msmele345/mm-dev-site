# 08 — Every Project wall row lines up its art, index, and title

Status: needs-owner-approval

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

- [ ] A failing test, written first, finds the row partner of every tile in the
      featured selection, not only Elevated BPM. At 1440px it checks that the art
      bands match in height and that the index rows and title rows line up within
      1px. It reads the order from the selection, so it holds after Birdsview ticket 03.
- [ ] The same test passes for a fixture wall in Birdsview ticket 03's order (birdsview,
      elevated-bpm, elevated-decks, terminal-one, telescope, sound-city), so the
      alignment doesn't depend on today's pairs.
- [ ] Below 56rem, tiles stack with their current spacing (`tests/home-spacing.spec.ts`
      and `tests/polish-and-audit.spec.ts` responsive checks pass unchanged).
- [ ] A tile alone in the last row (an odd-length wall) renders at its natural height.
- [ ] Ticket 07's groovebox alignment test still passes, or is folded into the new
      all-rows test.
- [ ] No identity's art, palette, motif, or motion changes. Captures at 390, 768, and
      1440px show every row, stored under `docs/verification/showcase-refresh/08/`.
- [ ] Crescendo exclusivity, Site intro index coupling, off-screen pause, keyboard
      focus, and mobile touch specs pass unchanged.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the aligned wall. Leave unchecked until the owner responds.

## Blocked by

- Owner approval of this ticket, since it changes the wall layout.
- Land it before or with [Birdsview ticket 03](../birdsview-featured/03-lead-the-wall.md).
  If Birdsview ticket 03 lands first, its wall rows are out of line until this ticket
  merges.

## Verification evidence
