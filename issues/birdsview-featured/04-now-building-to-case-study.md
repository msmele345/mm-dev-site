# 04 — Point Now Building at the birdsview case study

Status: complete

## Parent

[Birdsview featured project spec](../../docs/birdsview-featured-project-spec.md)

[Approved ticket index](README.md)

## What to build

Now Building in Current Transmission links to the private birdsview repository,
which 404s for visitors. Point it at `/work/birdsview` instead. The internal
destination behaviour already exists (Current Transmission ticket 09): same-tab
client-side navigation and the "Case study →" cue. This should be a content change
with no code changes.

## Acceptance criteria

- [x] A test asserting that Now Building navigates to `/work/birdsview` in the same tab, with the internal cue, is written first and fails before the content change.
- [x] `nowBuilding.destination` is `/work/birdsview`, and `updatedOn` is set to the date of the change.
- [x] The Now Building link has no `target`, Enter reaches the case study, and the footer shows the internal cue instead of "Repository ↗".
- [x] No link to `github.com/msmele345/birdsview` remains on the site.
- [x] Headline, Latest Dispatch, and Next Experiment are unchanged. Supporting text is unchanged unless the owner revises it.
- [x] `docs/current-transmission-spec.md` notes the new Now Building destination and why it changed.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.

## Blocked by

- [02 — Build the globe tile and publish the case study](02-globe-tile-and-publish.md)

## Verification evidence

- **Test first.** [tests/birdsview-now-building.spec.ts](../../tests/birdsview-now-building.spec.ts) ran before the content edit and failed because Now Building rendered `href="https://github.com/msmele345/birdsview"` with `target="_blank"`. After updating [src/content/current-transmission.ts](../../src/content/current-transmission.ts), the test passed.
- **Content-only update.** In [src/content/current-transmission.ts](../../src/content/current-transmission.ts), `updatedOn` changed to `2026-12-17` and `nowBuilding.destination` changed to `/work/birdsview`. No application component or library code changed. Headline, supporting text, Latest Dispatch, and Next Experiment remain unchanged.
- **No remaining private repository links.** Running `git grep -n "github.com/msmele345/birdsview"` returned zero matches under `src/` and `public/`, and browser checks confirmed zero matching links on `/` and `/work/birdsview`.
- **Documentation and context review.** [docs/current-transmission-spec.md](../../docs/current-transmission-spec.md) records the `/work/birdsview` destination and explains that the private GitHub repository returned 404 for visitors. A check of [CONTEXT.md](../../CONTEXT.md) and [docs/GLOSSARY.md](../../docs/GLOSSARY.md) found no stale references.
- **Verification commands.**
  - `npm test -- tests/birdsview-now-building.spec.ts` passed with 1 test.
  - `npm test` passed with 559 tests, 2 pre-existing skips in `tests/project-verification.spec.ts`, and 0 failures.
  - `npm run lint` passed.
  - `npm run typecheck` passed.
  - `npm run build` succeeded and generated 24 static pages.
