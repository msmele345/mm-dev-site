# 05 — Publish and feature Elevated Decks

Status: ready-for-agent

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Elevated Decks featured project spec](../../docs/elevated-decks-featured-project-spec.md) (as amended)

[Approved ticket index](README.md)

## What to build

After owner copy review, set `draft: false`, publish `/work/elevated-decks`, and
feature it directly after elevated-bpm with
`npm run project -- feature elevated-decks --position <elevated-bpm position + 1>`.

## Acceptance criteria

- [ ] Owner copy review is complete before `draft` becomes `false`.
- [ ] Seam 2 (published case-study spec) is written first and fails with 404 before publication. It covers three plates, the demo link with the exact URL, no repo link, no enrichment stats, metadata, social image, and sitemap entry.
- [ ] `npm run project -- publish elevated-decks` changes `published` only. `verify` passes and its evidence is linked.
- [ ] Wall-order tests read the order from the selection where practical, and fail before featuring.
- [ ] After featuring, `featured` contains elevated-decks once, immediately after elevated-bpm. The wall shows five tiles with indices 01–05 and no duplicate or empty cards.
- [ ] The Site intro index lists Elevated Decks after Elevated BPM with its invitation and accent. Its row crescendos the tile. Keyboard, Enter, and touch work. One crescendo at a time.
- [ ] `verify` passes again after featuring, and its evidence is linked.
- [ ] `CONTEXT.md` and ADR 0002 list elevated-decks as "two-deck DJ booth". Birdsview ticket 03's expected order is updated to include elevated-decks if it is still open.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner confirms cyan reads as distinct from Birdsview's mint and Telescope's blue in the rendered index. Leave unchecked until the owner responds.

## Blocked by

- [04 — Elevated Decks booth tile and artwork](04-elevated-decks-booth-tile.md)

## Verification evidence
