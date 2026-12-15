# 02 — Sound City Violet haze rig tile

Status: ready-for-owner-review

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Approved ticket index](README.md)

## What to build

Add the rig to Sound City's club-flyer tile. A fixed SVG truss grid in one-point
perspective, beam wedges, side battens, and haze fill the fly space (top ~40%), all in
the Violet haze look. The flyer keeps the rest. Remove the 12-bar meter.

- **Static:** the converge pose, held.
- **Ambient:** slow beam drift and breathing haze.
- **Crescendo:** lights come up and beams converge behind TONIGHT.

SVG and CSS only. No WebGL, canvas, or new dependency.

## Acceptance criteria

- [x] Tile tests are written first and fail before the rig exists: one link to `/work/sound-city`, Bebas Neue rendered, decorative art hidden from assistive technology, reduced motion shows static art with no running animations, index-row hover/focus crescendos the tile, one crescendo at a time.
- [x] The `__meter` element and its styles are removed.
- [x] Rig colors live only in `identities/sound-city/identity.css`. The record's palette and accent (`#ffb000`) are unchanged, and amber appears only on flyer elements.
- [x] Motion caps hold, checked in the browser and recorded as evidence: no strobes or beat pulses, beam rotation ≤ 12°/s, no brightness reversal within 1 s. Off-screen animation pauses.
- [x] No project-specific branch is added to shared wall or case-study shells.
- [x] `CONTEXT.md` and ADR 0002 describe Sound City as "club flyer under a light rig", and ADR 0002 says why. Glossary motif examples are updated if they list motifs.
- [x] Wall inspected at 390, 768, and 1440px, plus a crescendo capture. Captures recorded.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of the tile art direction is requested. Leave unchecked until the owner responds.

## Blocked by

- [01 — Sound City result story and rig plate](01-sound-city-story-and-rig-plate.md)

## Verification evidence

- **TDD red-green:** Added [`tests/sound-city-tile.spec.ts`](../../tests/sound-city-tile.spec.ts) first; verified initial run failed red against the pre-rig tile (2 failed: missing decorative `<svg>` rig in both default and reduced-motion views). Implemented the Violet haze SVG/CSS rig in [`src/components/showcase/identities/sound-city/Tile.tsx`](../../src/components/showcase/identities/sound-city/Tile.tsx) and [`src/components/showcase/identities/sound-city/identity.css`](../../src/components/showcase/identities/sound-city/identity.css), removed `.sound-city-tile__meter` and old beat/pulse keyframes (`club-idle`, `club-crescendo`, `flyer-crescendo`), updated [`tests/remaining-three-tiles.spec.ts`](../../tests/remaining-three-tiles.spec.ts) to stop targeting the removed meter, and verified all tests passed green.
- **Color isolation & amber exclusion:** Violet haze tokens (`--rig-violet: #8c34e9`, `--rig-magenta: #ce1cc7`, `--rig-cold-white: #e5f0fc`) are declared only in [`src/components/showcase/identities/sound-city/identity.css`](../../src/components/showcase/identities/sound-city/identity.css). [`src/content/projects/authored/sound-city.ts`](../../src/content/projects/authored/sound-city.ts) is untouched (`accent: "#ffb000"`). Browser audit confirmed zero rig SVG elements paint amber (`rgb(255, 176, 0)`).
- **Motion caps audit (Chromium):**
  - **Ambient loops:** Haze (`sc-rig-haze-breathe`, `12s`, half-cycle `6s`), converge pool (`sc-rig-pool-idle`, `14s`, half-cycle `7s`), side battens (`sc-rig-batten-breathe`, `10s`, half-cycle `5s`), and 6 beam wedges (`sc-rig-drift`, `14s`–`18s`, half-cycles `7s`–`9s`, `4°` sweep, average `0.44`–`0.57°/s`, peak `0.77`–`0.99°/s` ≤ `12°/s`). Zero brightness reversals within `1s`; zero strobes or beat pulses.
  - **Crescendo (`data-crescendo="true"`):** One-shot monotonic transitions (`iterationCount: 1`, `forwards`) whose starting opacities match ambient peaks so entry never dips: haze/pool/battens (`1.8s ease-in-out`) and beams (`sc-rig-converge`, `5°`–`11° → 0°` over `2.0s ease-in-out`, average `2.5`–`5.5°/s`, peak `4.31`–`9.48°/s` ≤ `12°/s`).
  - **Compositor-only & off-screen pause:** `polish-and-audit.spec.ts` verified every wall keyframe animates only `opacity` and `transform`; all 9 `[data-anim]` elements pause off-screen (`data-in-view="false"` → `animationPlayState: "paused"`).
  - **Reduced motion:** Zero running animations at rest, on tile hover, and on Site intro index-row hover/focus; deliberate static converge pose held (`rotate(0deg)`).
- **Browser inspection & captures (390, 768, 1440px, crescendo, reduced motion):**
  - [`docs/verification/showcase-refresh/02/wall-390.png`](../../docs/verification/showcase-refresh/02/wall-390.png) (0px horizontal overflow)
  - [`docs/verification/showcase-refresh/02/wall-768.png`](../../docs/verification/showcase-refresh/02/wall-768.png) (0px horizontal overflow)
  - [`docs/verification/showcase-refresh/02/wall-1440.png`](../../docs/verification/showcase-refresh/02/wall-1440.png) (0px horizontal overflow)
  - [`docs/verification/showcase-refresh/02/tile-ambient-1440.png`](../../docs/verification/showcase-refresh/02/tile-ambient-1440.png)
  - [`docs/verification/showcase-refresh/02/tile-crescendo-1440.png`](../../docs/verification/showcase-refresh/02/tile-crescendo-1440.png)
  - [`docs/verification/showcase-refresh/02/tile-reduced-motion-1440.png`](../../docs/verification/showcase-refresh/02/tile-reduced-motion-1440.png)
  - Visual check confirmed one-point perspective 4-row / 5-spine truss ceiling in the top ~40% fly space, pinned violet side battens visible across 390/768/1440px, clear ambient-to-crescendo beam convergence behind `TONIGHT`, crisp flyer contrast, and balanced row height beside Telescope.
- **Docs updated:** [`CONTEXT.md`](../../CONTEXT.md), [`docs/adr/0002-chameleon-tile-showcase.md`](../../docs/adr/0002-chameleon-tile-showcase.md) (with amendment rationale), [`docs/GLOSSARY.md`](../../docs/GLOSSARY.md), and [`docs/project-review/sound-city.md`](../../docs/project-review/sound-city.md).
- **Checks:**
  - `npm run project -- check sound-city`: `Stage: featured`, `Content ready: yes`, `Presentation registered: yes`, `Presentation finished: yes` (0 findings)
  - `npm run typecheck`: passed
  - `npm run build`: passed (22 static pages)
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"`: passed (0 errors, 0 warnings; raw `npm run lint` only tripped on the untracked local `.claude/worktrees/musing-mirzakhani-c6c8c0/.next` directory)
  - `npm test`: passed (full Playwright suite, 530 passed, 2 skipped, 0 failed)
- **Owner approval:** Pending owner review of the Violet haze rig tile art direction.
