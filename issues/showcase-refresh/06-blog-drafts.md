# 06 — Blog drafts for both apps

Status: ready-for-agent

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Approved ticket index](README.md)

## What to build

Write two source-grounded blog drafts in `docs/blog-drafts/` with final frontmatter:

- `sound-city-light-rig.mdx`, **"Lighting a room without losing the data"** (about 700–900 words): the design system's glow ban, the contrast ceiling, the broadcast clock, motion safety as rules, and round two's room. Two or three before/after images copied into `docs/blog-drafts/images/sound-city/`.
- `elevated-decks-mix-by-ear.mdx`, **"Teaching people to mix by ear"** (about 800–1,000 words): why Sync earns no credit, the two-way handoff and `@elevated-bpm/core`, lessons checked against play, Coach Replay, and the `requestAnimationFrame` rule. It links the groovebox post, uses the three plates, and contains `{/* EMBED: drift demo — owner decides */}`.

## Acceptance criteria

- [ ] A test shows files in `docs/blog-drafts/` aren't returned by the post loader and don't appear in RSS or the sitemap.
- [ ] Both drafts parse with the real frontmatter validator. Dates are placeholders for the owner to set.
- [ ] Every claim traces to the source repo's docs or code. Sources are listed in a comment at the top of each draft.
- [ ] Voice matches the published groovebox post: first-person, plain English, no usage numbers, performance figures, or "launched" language.
- [ ] Nothing under `src/content/blog/` or `public/` changes.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner edit and publish decision. Leave unchecked until the owner responds.

## Blocked by

- [01 — Sound City result story and rig plate](01-sound-city-story-and-rig-plate.md)
- [03 — Elevated Decks record, review notes, and plates](03-elevated-decks-record-and-plates.md)

## Verification evidence
