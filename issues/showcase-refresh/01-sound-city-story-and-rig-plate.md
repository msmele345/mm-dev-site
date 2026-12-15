# 01 — Sound City result story and rig plate

Status: ready-for-owner-review

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Approved ticket index](README.md)

## What to build

Bring the Sound City case study up to date with Light Rig. Rewrite only the result
story's closing sentence so it describes the live light show in plain English. Replace
`events.svg` with `rig.svg` ("For You under the rig"): a Violet haze room in
one-point perspective with beams converging behind the SOUND CITY wordmark, above
legible event rows. Keep `queue.svg`.

## Acceptance criteria

- [x] `docs/project-review/sound-city.md` records the source files and sound-city revision used.
- [x] Case-study tests for the new plate (alt text, caption) and the rewritten result story are written first and fail before the change.
- [x] The result story keeps its existing points and replaces the closing sentence with one or two plain-English sentences about the light show, each traceable to the light-rig specs. No WebGL, GPU, or performance language, and no admin-refresh mention.
- [x] The pitch, problem and build stories, stack, palette, invitation, and slug are unchanged.
- [x] `public/projects/sound-city/rig.svg` uses Violet haze colors from `looks.ts`, keeps amber only on interface signal elements, and reuses the existing plate's venues and times.
- [x] `events.svg` is removed if nothing references it.
- [x] `/work/sound-city` keeps its URL, metadata, social image, and sitemap entry.
- [x] Plates inspected in a browser at 390, 768, and 1440px. Captures recorded.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of the result story and rig plate is requested. Leave unchecked until the owner responds.

## Blocked by

None.

## Verification evidence

- **TDD red-green:** Added [`tests/sound-city-case-study.spec.ts`](../../tests/sound-city-case-study.spec.ts) first; verified initial run failed against the old result story (`Expected pattern: /For You/i`). Implemented [`public/projects/sound-city/rig.svg`](../../public/projects/sound-city/rig.svg), updated [`src/content/projects/authored/sound-city.ts`](../../src/content/projects/authored/sound-city.ts), removed `public/projects/sound-city/events.svg`, and verified the test passed.
- **Source provenance:** Recorded in [`docs/project-review/sound-city.md`](../../docs/project-review/sound-city.md) (`sound-city` `develop` at `486eb39a0415ce267f2df81c48648a5721f61cbd`, clean tree).
- **Browser inspection & captures (390, 768, 1440px):**
  - [`docs/verification/showcase-refresh/01/case-study-390.png`](../../docs/verification/showcase-refresh/01/case-study-390.png) / [`plates-390.png`](../../docs/verification/showcase-refresh/01/plates-390.png)
  - [`docs/verification/showcase-refresh/01/case-study-768.png`](../../docs/verification/showcase-refresh/01/case-study-768.png) / [`plates-768.png`](../../docs/verification/showcase-refresh/01/plates-768.png)
  - [`docs/verification/showcase-refresh/01/case-study-1440.png`](../../docs/verification/showcase-refresh/01/case-study-1440.png) / [`plates-1440.png`](../../docs/verification/showcase-refresh/01/plates-1440.png) / [`rig-plate-1440.png`](../../docs/verification/showcase-refresh/01/rig-plate-1440.png)
  - Visual check confirmed zero horizontal overflow across all widths, crisp Violet haze perspective trusses/beams/battens/haze, amber restricted to interface signal elements, readable Smartbar/Podlasie Club rows, and intact `queue.svg`.
- **Checks:**
  - `npm run project -- check sound-city`: `Stage: featured`, `Content ready: yes`, `Presentation registered: yes`, `Presentation finished: yes` (0 findings)
  - `npm run typecheck`: passed
  - `npm run build`: passed (22 static pages including `/work/sound-city`, `/work/sound-city/opengraph-image`, `/sitemap.xml`)
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"`: passed (0 errors, 0 warnings; raw `npm run lint` only reported errors inside an untracked local `.claude/worktrees/musing-mirzakhani-c6c8c0/.next` directory)
  - `npm test`: passed (full Playwright suite, 527 passed, 2 skipped, 0 failed)
- **Owner approval:** Pending owner review of the rewritten result story and `rig.svg` plate.
