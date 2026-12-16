# 05 — Publish and feature Elevated Decks

Status: ready-for-owner-review

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Elevated Decks featured project spec](../../docs/elevated-decks-featured-project-spec.md) (as amended)

[Approved ticket index](README.md)

## What to build

After owner copy review, set `draft: false`, publish `/work/elevated-decks`, and
feature it directly after elevated-bpm with
`npm run project -- feature elevated-decks --position <elevated-bpm position + 1>`.

## Acceptance criteria

- [x] Owner copy review is complete before `draft` becomes `false`.
- [x] Seam 2 (published case-study spec) is written first and fails with 404 before publication. It covers three plates, the demo link with the exact URL, no repo link, no enrichment stats, metadata, social image, and sitemap entry.
- [x] `npm run project -- publish elevated-decks` changes `published` only. `verify` passes and its evidence is linked.
- [x] Wall-order tests read the order from the selection where practical, and fail before featuring.
- [x] After featuring, `featured` contains elevated-decks once, immediately after elevated-bpm. The wall shows five tiles with indices 01–05 and no duplicate or empty cards.
- [x] The Site intro index lists Elevated Decks after Elevated BPM with its invitation and accent. Its row crescendos the tile. Keyboard, Enter, and touch work. One crescendo at a time.
- [x] `verify` passes again after featuring, and its evidence is linked.
- [x] `CONTEXT.md` and ADR 0002 list elevated-decks as "two-deck DJ booth". Birdsview ticket 03's expected order is updated to include elevated-decks if it is still open.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner confirms cyan reads as distinct from Birdsview's mint and Telescope's blue in the rendered index. Leave unchecked until the owner responds.

## Blocked by

- [04 — Elevated Decks booth tile and artwork](04-elevated-decks-booth-tile.md)

## Verification evidence

- **Owner copy review:** recorded in [ticket 03](03-elevated-decks-record-and-plates.md)
  on 2026-12-16 ("I approve the current wording of both the invite and pitch"), with
  tile and artwork direction approved in [ticket 04](04-elevated-decks-booth-tile.md).
  `draft` was set to `false` before `publish` ran.
- **Seam 2, red → green:** [`tests/elevated-decks-case-study.spec.ts`](../../tests/elevated-decks-case-study.spec.ts)
  was written first. Before publication all 5 tests failed (`/work/elevated-decks`
  returned 404; `featured` had no elevated-decks). After `publish` the case-study test
  passed and the 4 wall tests still failed. After `feature` all 5 passed. The spec
  covers the reviewed copy with no draft banner, story order, stack, the three plates
  with alt text and captions, the demo link at exactly
  `https://elevated-decks-silk.vercel.app`, no repo link, no enrichment stats,
  canonical and Open Graph metadata, the social image, and the sitemap entry.
- **Publish:** `npm run project -- publish elevated-decks` reported
  `Published project "elevated-decks".` The diff touches only `published` in
  `selection.json`.
- **Verify after publishing:** `Stage: published`, `Result: passed`.
  [Evidence report](../../docs/verification/showcase-refresh/05/publish/README.md).
- **Feature:** elevated-bpm was at position 1, so
  `npm run project -- feature elevated-decks --position 2` reported
  `Project wall order: ["elevated-bpm","elevated-decks","terminal-one","telescope","sound-city"]`.
- **Verify after featuring:** `Stage: featured`, `Result: passed`, including wall
  membership, indices, keyboard, touch, and shared motion.
  [Evidence report](../../docs/verification/showcase-refresh/05/feature/README.md).
- **Wall-order tests read the selection:** `publish-case-study-plates`,
  `polish-and-audit`, `birdsview-case-study`, `published-case-studies`, and
  `new-project-readiness-build` now derive the order from `selection.json` or
  `listWallProjects()`. The plate-count check uses each record's own plate count.
  The reviewed-invitations unit test stays explicit and now includes
  `"elevated-decks": "Mix your beats"`. The new wall tests assert that elevated-decks
  appears once, at elevated-bpm's position + 1, and that the rendered wall, indices,
  and index rows follow `selection.featured`. `featured-selection-rotation.spec.ts`
  and `site-intro.spec.ts` keep explicit lists on purpose. Each one writes its own
  selection into a fixture app, so the production order doesn't reach them.
- **Site intro index:** row 02 reads `Mix your beats` / `Elevated Decks`, and its
  position number renders in `#2ee6ff`. Hover and focus on the row crescendo the
  tile, one crescendo at a time against elevated-bpm, Enter opens the case study, and
  a mobile tap navigates without a stray crescendo. The tile's touch press and
  release are covered by seam 1 (`tests/elevated-decks-tile.spec.ts`).
- **Captures (five-tile wall and index):**
  - [`intro-index-390.png`](../../docs/verification/showcase-refresh/05/intro-index-390.png),
    [`intro-index-768.png`](../../docs/verification/showcase-refresh/05/intro-index-768.png),
    [`intro-index-1440.png`](../../docs/verification/showcase-refresh/05/intro-index-1440.png)
  - [`wall-390.png`](../../docs/verification/showcase-refresh/05/wall-390.png),
    [`wall-768.png`](../../docs/verification/showcase-refresh/05/wall-768.png),
    [`wall-1440.png`](../../docs/verification/showcase-refresh/05/wall-1440.png)
  - The agent checked the 1440px captures: tiles 01–05 in selection order, with no
    duplicate or empty cards.
- **Docs:** `CONTEXT.md`, ADR 0002 (mapping, plus a 2026-12-16 amendment), and
  `docs/GLOSSARY.md` list elevated-decks as "two-deck DJ booth".
  [Birdsview ticket 03](../birdsview-featured/03-lead-the-wall.md) is still open, so
  its expected order now reads birdsview, elevated-bpm, elevated-decks, terminal-one,
  telescope, sound-city (01–06).
- **Owner approval pending:** whether cyan reads as distinct from Birdsview's mint
  and Telescope's blue in the rendered index.
- **Shared-name fix:** the Elevated Decks tile's accessible name includes its pitch
  ("…the beats you made in Elevated BPM"). That made `/elevated bpm/i` link lookups
  in `chrome-shell`, `groovebox-tile-and-motion`, and `github-build-time-enrichment`
  match two tiles. Those tests now find the Elevated BPM tile by slug or by
  anchored name. `remaining-three-tiles` counts tiles from `selection.featured`
  instead of a fixed four.
- **Review:** a two-axis review (Standards and Spec) ran. Accepted fix: the
  plate-count check now also asserts that each record has at least one plate.
- **Checks:**
  - `npm test`: `544 passed, 2 skipped`
  - `npm run typecheck`: passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"`: passed. Bare
    `npm run lint` fails only on the untracked local `.claude/worktrees/` build
    output, as in tickets 03–04.
  - `npm run build`: passed (`24/24` static pages)
