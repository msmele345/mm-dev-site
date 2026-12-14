# 01 — Sound City result story and rig plate

Status: ready-for-agent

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

- [ ] `docs/project-review/sound-city.md` records the source files and sound-city revision used.
- [ ] Case-study tests for the new plate (alt text, caption) and the rewritten result story are written first and fail before the change.
- [ ] The result story keeps its existing points and replaces the closing sentence with one or two plain-English sentences about the light show, each traceable to the light-rig specs. No WebGL, GPU, or performance language, and no admin-refresh mention.
- [ ] The pitch, problem and build stories, stack, palette, invitation, and slug are unchanged.
- [ ] `public/projects/sound-city/rig.svg` uses Violet haze colors from `looks.ts`, keeps amber only on interface signal elements, and reuses the existing plate's venues and times.
- [ ] `events.svg` is removed if nothing references it.
- [ ] `/work/sound-city` keeps its URL, metadata, social image, and sitemap entry.
- [ ] Plates inspected in a browser at 390, 768, and 1440px. Captures recorded.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of the result story and rig plate is requested. Leave unchecked until the owner responds.

## Blocked by

None.

## Verification evidence
