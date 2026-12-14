# 03 — Elevated Decks record, review notes, and plates

Status: blocked (needs owner's production URL)

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Elevated Decks featured project spec](../../docs/elevated-decks-featured-project-spec.md) (as amended)

[Approved ticket index](README.md)

## What to build

Run `npm run project -- create elevated-decks --title "Elevated Decks" --source ../elevated-decks`,
then author a source-grounded record that describes elevated-decks `main` at the
commit Vercel's production deployment serves. Draw three SVG plates: the Booth, a
lesson in progress, and Coach Replay.

## Acceptance criteria

- [ ] The owner has supplied the production URL, and it loads the Booth.
- [ ] `docs/project-review/elevated-decks.md` records the sources and the deployed elevated-decks commit.
- [ ] The record has `draft: true`, slug `elevated-decks`, `links.demo` set to the production URL, no `links.repo`, and stack labels matching Elevated BPM's for shared technologies.
- [ ] Problem and build stories follow the 2026-12-05 spec. The result story leads with v2 (Arcs counted from the `ARCS` registry, Practice Gym, Coach Replay, mix recording, two-way Elevated BPM handoff). Planned work is named only if it is still open.
- [ ] DJ terms are explained or avoided. No usage numbers, performance figures, or "launched" language.
- [ ] `booth.svg`, `lesson.svg`, and `replay.svg` sit in `public/projects/elevated-decks/`, drawn in the tile palette, with labels from the source glossary and lesson JSON, alt text describing what's visible, and visitor-facing captions.
- [ ] `npm run project -- check elevated-decks` reports content ready.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner picks the invitation and reviews the pitch. Leave unchecked until the owner responds.

## Blocked by

- Owner supplies the Elevated Decks production URL.

## Verification evidence
