# 03 — Lead the Project wall with birdsview

Status: complete

## Parent

[Birdsview featured project spec](../../docs/birdsview-featured-project-spec.md)

[Approved ticket index](README.md)

## What to build

Feature birdsview at position 1. The Project wall and the Site intro index read
birdsview, elevated-bpm, elevated-decks, terminal-one, telescope, sound-city, numbered
01–06. (Elevated Decks was featured after elevated-bpm first, by
[showcase-refresh ticket 05](../showcase-refresh/05-elevated-decks-publish-and-feature.md).)
birdsview's index row carries its invitation and accent. Update tests that
hard-code the production order, and update the docs that list the
featured projects.

## Acceptance criteria

- [x] Tests asserting the new six-project order are written first and fail before the selection changes. Tests that hard-coded the old order read it from the selection where practical instead of hard-coding the new one.
- [x] `npm run project -- feature birdsview --position 1` reports the exact order above, and `selection.json` contains birdsview once in `featured`.
- [x] The wall shows six tiles with consecutive indices 01–06 and no duplicate or empty cards. Every tile sits in normal grid order at 390, 768, and 1440px.
- [x] The Site intro index lists birdsview first with its invitation and accent. Hovering or focusing its row crescendos the birdsview tile.
- [x] birdsview is first in keyboard order, has visible focus, and opens `/work/birdsview` on Enter. Touch press, release, and navigation work.
- [x] Only one tile crescendos at a time across all six.
- [x] The five existing tiles keep their art, slugs, invitations, and destinations; only their visible positions shift.
- [x] `npm run project -- verify birdsview` passes with featured checks, and its evidence report is linked from this ticket.
- [x] `CONTEXT.md` and ADR 0002 list birdsview and its art direction. ADR 0004 is updated if its project list would otherwise be wrong. No other stale project-count references remain in the context docs.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.

## Blocked by

- [02 — Build the globe tile and publish the case study](02-globe-tile-and-publish.md)

## Verification evidence

- [Verification evidence report](../../docs/verification/birdsview-featured/03/README.md) (copied from `.project-evidence/birdsview-twTTUz/README.md`): `Stage: featured`, all gates passing (`Content ready: yes`, `Presentation registered: yes`, `Presentation finished: yes`), `Result: passed`.
- **Owner review amendment (2026-12-17) — Elevated pair on Row 1, Birdsview at Row 2 (position 03):** During owner review of this ticket, the owner chose to keep `elevated-bpm` and `elevated-decks` together on Row 1 and move `birdsview` to position 03 (start of Row 2): `["elevated-bpm","elevated-decks","birdsview","terminal-one","telescope","sound-city"]`.
  - **TDD (red → green):** updated [tests/birdsview-leads-wall.spec.ts](../../tests/birdsview-leads-wall.spec.ts) (`APPROVED_ORDER`, Row 1/Row 2 positions, keyboard tab stops through position 03) and added a same-row guard in [tests/elevated-decks-case-study.spec.ts](../../tests/elevated-decks-case-study.spec.ts) (`elevated-bpm` starts a two-column row and shares `y` with `elevated-decks` at 1440px). Verified 3 Red failures before editing [src/content/projects/selection.json](../../src/content/projects/selection.json), then 10/10 Green after reordering.
  - **Visual inspection:** inspected refreshed `wall-390.png`, `wall-768.png`, and `wall-1440.png` in [docs/verification/birdsview-featured/03/](../../docs/verification/birdsview-featured/03/README.md) (also copied to [docs/verification/showcase-refresh/08/](../showcase-refresh/08-wall-subgrid-row-alignment.md)). All three rows (`elevated-bpm` + `elevated-decks`, `birdsview` + `terminal-one`, `telescope` + `sound-city`) align cleanly with indices `01–06`, no clipping, and clean single-column stacking at 390/768px.
- **Original TDD & feature step:** initial pass ran `npm run project -- feature birdsview --position 1` after Red tests in [tests/birdsview-leads-wall.spec.ts](../../tests/birdsview-leads-wall.spec.ts); production specs (`birdsview-case-study`, `groovebox-tile-and-motion`, `remaining-three-tiles`, `custom-domain`, `publish-case-study-plates`) derive membership, order, and indices from `selection.json` / `listWallProjects()` (with `publish-case-study-plates` scoping the no-draft-banner check to `!project.draft` while `birdsview` stays `draft: true`).
- **Row alignment & keyboard focus clearance:** landed [showcase-refresh ticket 08](../showcase-refresh/08-wall-subgrid-row-alignment.md) CSS subgrid alongside this ticket (with owner approval) so all three two-column rows align their art frames, indices, and titles within 1px. Added `scroll-margin-top: 4.5rem` on `.chameleon-tile` in `src/app/globals.css` after `tests/polish-and-audit.spec.ts` caught Row 1 scrolling under the sticky header on Tab.
- **Docs:** updated `CONTEXT.md`, `docs/GLOSSARY.md`, `docs/content-schema.md`, `docs/birdsview-featured-project-spec.md`, `docs/project-review/birdsview.md`, and ADRs 0002, 0004, and 0006; cleaned up four stale four-project code comments; ignored `.claude/worktrees/**` in `eslint.config.mjs`.
- **Verification commands:**
  - Full Playwright suite (`npm test`): `558 passed, 2 skipped`, 0 failed.
  - `npm run project -- verify birdsview` — exited `0` (`Result: passed`).
  - `npm run lint`, `npm run typecheck`, and `npm run build` (`24/24` static pages) — all passed.
- **Still with the owner:** Birdsview copy/invitation/plates and tile art-direction review (Ticket 02 and [docs/project-review/birdsview.md](../../docs/project-review/birdsview.md); `draft: true` remains set until approved) and owner sign-off on the aligned wall in [showcase-refresh ticket 08](../showcase-refresh/08-wall-subgrid-row-alignment.md). Now Building is Ticket 04.
