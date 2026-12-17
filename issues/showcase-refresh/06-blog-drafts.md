# 06 — Blog drafts for both apps

Status: ready-for-owner-review

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Approved ticket index](README.md)

## What to build

Write two source-grounded blog drafts in `docs/blog-drafts/` with final frontmatter:

- `sound-city-light-rig.mdx`, **"Lighting a room without losing the data"** (about 700–900 words): the design system's glow ban, the contrast ceiling, the broadcast clock, motion safety as rules, and round two's room. Two or three before/after images copied into `docs/blog-drafts/images/sound-city/`.
- `elevated-decks-mix-by-ear.mdx`, **"Teaching people to mix by ear"** (about 800–1,000 words): why Sync earns no credit, the two-way handoff and `@elevated-bpm/core`, lessons checked against play, Coach Replay, and the `requestAnimationFrame` rule. It links the groovebox post, uses the three plates, and contains `{/* EMBED: drift demo — owner decides */}`.

## Acceptance criteria

- [x] A test shows files in `docs/blog-drafts/` aren't returned by the post loader and don't appear in RSS or the sitemap.
- [x] Both drafts parse with the real frontmatter validator. Dates are placeholders for the owner to set.
- [x] Every claim traces to the source repo's docs or code. Sources are listed in a comment at the top of each draft.
- [x] Voice matches the published groovebox post: first-person, plain English, no usage numbers, performance figures, or "launched" language.
- [x] Nothing under `src/content/blog/` or `public/` changes.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner edit and publish decision. Leave unchecked until the owner responds.

## Blocked by

- [01 — Sound City result story and rig plate](01-sound-city-story-and-rig-plate.md)
- [03 — Elevated Decks record, review notes, and plates](03-elevated-decks-record-and-plates.md)

## Verification evidence

- **TDD red-green:** Added [`tests/unit/blog-drafts.spec.ts`](../../tests/unit/blog-drafts.spec.ts) first; verified initial run failed (`2 failed` on missing `docs/blog-drafts/`). Added both drafts and copied three before/after screenshots into [`docs/blog-drafts/images/sound-city/`](../../docs/blog-drafts/images/sound-city/), then verified all 3 checks passed.
- **Drafts & word counts (after `/unslop` and `/code-review` edits):**
  - [`docs/blog-drafts/sound-city-light-rig.mdx`](../../docs/blog-drafts/sound-city-light-rig.mdx): 870 prose words (within 700–900), valid frontmatter (`date: 2026-12-31 # placeholder - owner sets publish date`, no `draft` key), sources listed at top (`sound-city` `develop` @ `486eb39a0415ce267f2df81c48648a5721f61cbd`), 3 copied before/after images (`violet-haze-before.png`, `violet-haze-after.png`, `cyan-cut-after.png`).
  - [`docs/blog-drafts/elevated-decks-mix-by-ear.mdx`](../../docs/blog-drafts/elevated-decks-mix-by-ear.mdx): 880 prose words (within 800–1,000), valid frontmatter (`date: 2026-12-31 # placeholder - owner sets publish date`, no `draft` key), sources listed at top (`elevated-decks` `origin/main` @ `595899d827bb55545367394fc8e66088078373f4`), groovebox post link, all three SVG plates, and `{/* EMBED: drift demo — owner decides */}`.
  - Verified both `.mdx` files compile cleanly under `@mdx-js/mdx` with `remark-frontmatter` and `remark-mdx-frontmatter`.
- **`/unslop` & `/code-review`:** Ran `/unslop` pass against `.agents/skills/unslop/SKILL.md` and `shipping-a-groovebox-that-teaches-techno.mdx`, followed by parallel Standards and Spec code reviews; applied all findings (cut prose em-dashes, parentheses, passive voice, dense comma clauses, and unexplained `SP-04` acronym; extracted `readDraft` helper in `tests/unit/blog-drafts.spec.ts`).
- **Checks:**
  - `npm run typecheck` — passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"` — passed (0 errors, 0 warnings; bare `npm run lint` trips only on untracked local `.claude/worktrees/` build output)
  - `npm run build` — passed (`24/24` static pages; only `/blog/shipping-a-groovebox-that-teaches-techno` prerendered under `/blog/[slug]`)
  - `npm test` — passed (`547 passed, 2 skipped, 0 failed`)
- **Owner approval:** Pending owner review of both drafts, embed decision, and publish dates.
