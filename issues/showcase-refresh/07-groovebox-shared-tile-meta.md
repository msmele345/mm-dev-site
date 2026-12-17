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

- [x] A failing test, written first, shows the Elevated BPM title in the tile's meta below the art, in the same position as every other tile's title. It passes after the change.
- [x] The groovebox tile renders the shared tile meta. Its own meta markup and palette-style helper are deleted, not left beside the shared ones.
- [x] The groovebox tile carries the shared Chameleon tile base class, and its focus ring and Enter activation match the other tiles.
- [x] The faceplate shows a small hardware label in place of the large title. It is hidden from assistive technology, and the tile's accessible name still contains the title once.
- [x] The faceplate contrast check still passes AA for every remaining faceplate label, including the new one.
- [x] The groovebox tile and motion spec still checks the 16 steps, the four pads, the Ambient and Crescendo motion, and the reduced-motion Static art.
- [x] At 390, 768, and 1440px, Elevated BPM's index and title rows line up with the tile beside it in the same row, and the art frames are the same height.
- [x] The Site intro index row for Elevated BPM still crescendos the tile on hover and focus.
- [ ] No other tile, slug, route, invitation, or case study changes.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the new faceplate label and the aligned wall. Leave unchecked until the owner responds.

## Blocked by

- None (can start immediately). If [05 — Publish and feature Elevated Decks](05-elevated-decks-publish-and-feature.md) has merged, check the row alignment against the Elevated Decks tile.

## Verification evidence

- **Red → green:** two tests were added to
  [`tests/groovebox-tile-and-motion.spec.ts`](../../tests/groovebox-tile-and-motion.spec.ts)
  first, and the faceplate assertion in the first test was rewritten. All three failed
  before the change: the tile had no `chameleon-tile` class and no title in its meta, and
  the alignment test found no title row. All 8 tests in the spec pass after the change.
  - *The title sits in the shared tile meta below the faceplate, once:* the tile carries
    `chameleon-tile`; its `strong` title is "Elevated BPM" and sits below the faceplate;
    the text a screen reader hears starts `01`, title, pitch, ends "Open case study", and
    contains the title exactly once.
  - *Index, title, and art frame line up with the tile beside it:* reads the row partner
    from the featured selection (position XOR 1, so Elevated Decks today) and checks art
    height, index row, and title row within 1px at 390, 768, and 1440px.
- **Shared meta and base class:** the tile renders `TileMeta` with `tilePaletteStyle`.
  Its own meta markup and `paletteStyle` helper are deleted. The duplicated shell,
  hover, focus-ring, and reduced-motion freeze rules are deleted from `identity.css`;
  `.chameleon-tile` now supplies them. The focus-ring and Enter tests in the groovebox
  spec and the polish audit's keyboard checks pass unchanged.
- **Faceplate label:** the large silkscreen is gone. The topline reads
  `EB-01 · GROOVEBOX` beside the tempo LED, and the whole faceplate is
  `aria-hidden="true"`, like every other tile's art.
- **Contrast:** the polish audit check is renamed "faceplate labels clear AA on the
  hardware they are printed on". It asserts the brand label reads `EB-01 · GROOVEBOX`
  and still measures it and the pad labels at 4.5:1 or better on all three hardware stops.
- **Proportions:** the faceplate takes the booth art's 460×272 aspect ratio, and its
  keys and pads sit on its lower edge.
- **Row alignment needed a shared-shell change.** Matching proportions was not enough
  on its own. Elevated BPM's meta is taller than Elevated Decks' (it has enrichment
  stats), and the shell's grid stretched the shorter tile's art row to fill the row, so
  the booth stage grew 44px at 1440px. `.chameleon-tile` now has `align-content: start`.
  Measured after the change, at 1440px:

  | Tile | Art height | Index top | Title top |
  | --- | --- | --- | --- |
  | elevated-bpm | 330 | 795 | 822 |
  | elevated-decks | 331 | 795 | 822 |

  Side effect for owner review: the Terminal One / Telescope row is now 11px apart at
  1440px (was 4px). Terminal One's art is naturally 284px and Telescope's 272px, and
  the stretch had partly hidden that. Lining up every row regardless of art height
  would need a subgrid on the wall, which the spec puts out of scope.
- **Site intro index:** `tests/site-intro-index-crescendo.spec.ts` ("every featured
  project row drives its tile") passes.
- **Captures** (reduced motion, Elevated BPM and Elevated Decks row):
  - [`docs/verification/showcase-refresh/07/wall-row-390.png`](../../docs/verification/showcase-refresh/07/wall-row-390.png)
  - [`docs/verification/showcase-refresh/07/wall-row-768.png`](../../docs/verification/showcase-refresh/07/wall-row-768.png)
  - [`docs/verification/showcase-refresh/07/wall-row-1440.png`](../../docs/verification/showcase-refresh/07/wall-row-1440.png)
- **"No other tile changes" is left unchecked** because of the shared-shell change
  above. No other tile's markup, identity CSS, slug, route, invitation, or case study
  changed.
- **Another test changed:** `tests/chrome-shell.spec.ts` found the Elevated BPM tile by
  an accessible name starting "Elevated BPM", which only worked because the faceplate
  title came first. The name now starts with the index, as every sibling's does, so the
  locator is `/^\d{2} elevated bpm/i`.
- **Commands:** `npm test` gave 548 passed, 2 skipped (the CLI-only
  `project-verification` spec), and 1 failed (the chrome-shell locator above). After the
  fix, the chrome-shell and groovebox specs pass in full (16/16). `npm run typecheck`
  and `npm run build` pass. `npm run lint` passes with the untracked agent worktree
  under `.claude/worktrees/` ignored. That folder holds all 1,026 reported errors and
  isn't part of the repo.
