# 07 — Groovebox tile uses the shared tile meta

Status: ready-for-agent

## Parent

[Approved ticket index](README.md)

Found during owner review of [Elevated Decks — Featured Project Spec](../../docs/elevated-decks-featured-project-spec.md) on 2026-12-16.

## What to build

On the Project wall, Elevated BPM is the only Chameleon tile with its title above the
art. Its groovebox faceplate prints the title as a large silkscreen, and the meta below
the faceplate has no title. Every other tile shows the index, the title, the pitch,
the stats, and "Open case study" below its art, using the shared tile meta. The
groovebox is older than that shared meta and builds its own copy.

Make the groovebox tile match its siblings, with no change to its identity:

- Use the shared tile meta and the shared palette-style helper in place of the
  groovebox's own copies, so the title appears below the faceplate.
- Add the shared Chameleon tile base class, so the groovebox gets the same shared
  spacing, focus, and crescendo styles as every other tile.
- Change the large faceplate silkscreen to a small hardware label in the faceplate's
  top line (for example `EB-01 · GROOVEBOX` beside the tempo LED), the same way the
  Elevated Decks booth shows `ED-01 · TWO-DECK BOOTH`. The label is decorative and
  hidden from assistive technology, so screen readers don't hear the title twice.
- Give the faceplate the same proportions as the other tiles' art, so the index and
  title rows line up across each wall row.
- Update the tests that expect the title on the faceplate: the groovebox tile and
  motion spec, and the polish audit's faceplate contrast check.

The 16-step key row, the four pads, the palette, and the three motion states (Static,
Ambient, Crescendo) stay as they are.

## Acceptance criteria

- [ ] A failing test, written first, shows the Elevated BPM title in the tile's meta below the art, in the same position as every other tile's title. It passes after the change.
- [ ] The groovebox tile renders the shared tile meta. Its own meta markup and palette-style helper are deleted, not left beside the shared ones.
- [ ] The groovebox tile carries the shared Chameleon tile base class, and its focus ring and Enter activation match the other tiles.
- [ ] The faceplate shows a small hardware label in place of the large title. It is hidden from assistive technology, and the tile's accessible name still contains the title once.
- [ ] The faceplate contrast check still passes AA for every remaining faceplate label, including the new one.
- [ ] The groovebox tile and motion spec still checks the 16 steps, the four pads, the Ambient and Crescendo motion, and the reduced-motion Static art.
- [ ] At 390, 768, and 1440px, Elevated BPM's index and title rows line up with the tile beside it in the same row, and the art frames are the same height.
- [ ] The Site intro index row for Elevated BPM still crescendos the tile on hover and focus.
- [ ] No other tile, slug, route, invitation, or case study changes.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the new faceplate label and the aligned wall. Leave unchecked until the owner responds.

## Blocked by

- None (can start immediately). If [05 — Publish and feature Elevated Decks](05-elevated-decks-publish-and-feature.md) has merged, check the row alignment against the Elevated Decks tile.

## Verification evidence
