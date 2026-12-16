# 03 — Elevated Decks record, review notes, and plates

Status: ready-for-owner-review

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

- [x] The owner has supplied the production URL, and it loads the Booth.
- [x] `docs/project-review/elevated-decks.md` records the sources and the deployed elevated-decks commit.
- [x] The record has `draft: true`, slug `elevated-decks`, `links.demo` set to the production URL, no `links.repo`, and stack labels matching Elevated BPM's for shared technologies.
- [x] Problem and build stories follow the 2026-12-05 spec. The result story leads with v2 (Arcs counted from the `ARCS` registry, Practice Gym, Coach Replay, mix recording, two-way Elevated BPM handoff). Planned work is named only if it is still open.
- [x] DJ terms are explained or avoided. No usage numbers, performance figures, or "launched" language.
- [x] `booth.svg`, `lesson.svg`, and `replay.svg` sit in `public/projects/elevated-decks/`, drawn in the tile palette, with labels from the source glossary and lesson JSON, alt text describing what's visible, and visitor-facing captions.
- [x] `npm run project -- check elevated-decks` reports content ready.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [X] Owner picks the invitation and reviews the pitch. Leave unchecked until the owner responds. Owner note 12/16 - I approve the current wording of both the invite and pitch

## Blocked by

Resolved — owner supplied `https://elevated-decks-silk.vercel.app` (verified live on `main` commit `595899d827bb55545367394fc8e66088078373f4`).

## Verification evidence

- **Live production URL:** `curl -sS -i https://elevated-decks-silk.vercel.app` returned `HTTP/2 200` serving `<title>Elevated Decks — ED-01</title>` from `elevated-decks` `origin/main` `595899d827bb55545367394fc8e66088078373f4` (`fc1bf9d44f9b57904760bd1b55c51900e8280325` locally with identical app tree).
- **TDD authoring test:** `tests/unit/elevated-decks-authoring.spec.ts` written first (`4 failed`), then passed (`4 passed`).
- **Visual SVG inspection:** `booth.svg`, `lesson.svg`, and `replay.svg` rendered at `960×540` in headless Chromium and visually inspected via `read_file` (re-inspected `booth.png` after removing inactive `Outro loop` badges and adding `−8%`/`+8%` pitch labels).
- **Code review:** Parallel Standards + Spec review completed; feedback applied before final verification.
- **Commands:**
  - `npm test` — `534 passed, 2 skipped`
  - `npm run project -- check elevated-decks` — `Content ready: yes`, `Presentation registered: yes` (`Presentation finished: no` expected until Ticket 04)
  - `npm run typecheck` — passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"` — passed (0 errors, 0 warnings; bare `npm run lint` only fails on untracked local `.claude/worktrees/` build output)
  - `npm run build` — passed (`22/22` static pages)
