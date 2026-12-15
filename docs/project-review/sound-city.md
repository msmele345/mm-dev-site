# "Sound City" review notes

Source repository: `/Users/mitchmele/a_workspace/sound-city`

Source revision: `486eb39a0415ce267f2df81c48648a5721f61cbd` on `develop` (the active default integration branch in the local `sound-city` checkout; no local `main` branch exists, and `45b04a1` cited in the refresh spec was `feat/light-rig-2-02b-ticket-and-spec` merged into `develop`).

Working tree at authoring time: clean (`git -C ../sound-city status --short` returned no uncommitted source changes).

## Source paths read

- `docs/light-rig-spec.md` — Light Rig round-one spec: sanctioned exception to the warehouse system's no-glow rule, zone luminance ceilings (keeping faint text at 4.5:1 on the floor), broadcast program (wall-clock pure function so every listener sees the same look at the same moment), amber exclusion, motion caps (no strobes, blinders, or beat pulses; pan/tilt at or under 12°/s; no brightness reversal within 1 s), Lights button in the masthead, and reduced-motion still frame.
- `docs/light-rig-2-spec.md` — Light Rig 2 spec: one-point perspective warehouse room behind For You with vanishing point behind the SOUND CITY wordmark, receding lateral truss rows lined with LED strips, longitudinal spines, 16 hero heads on the front rows throwing long beams, rear-row lenses, side battens in the gutters, two drifting haze layers, six looks on an 18-minute cycle (3 minutes per look with an 8-bar / 15-second rolling dark change), wordmark converge cue, and reduced motion holding the converge pose.
- `docs/ux-redesign.md` — Industrial warehouse design system and **The rig (sanctioned exception)** invariants (invariants 1–8): scope to `/` only, rig colors isolated to the rig module, zone luminance ceilings, amber exclusion, motion caps, listener controls (Lights button and reduced motion), and structural-rule layout with no cards.
- `GLOSSARY.md` — Interface vocabulary for the rig (`Rig`, `Look`, `Broadcast program`, `Truss row`, `Spine`, `Strip`, `Hero head`, `Lens`, `Haze`, `Dark change`, `Fly space`, `Floor`, `Lights`, `House lights`).
- `src/components/dashboard/rig/looks.ts` — The six named looks as OKLCH data. Violet haze uses:
  - `violet` (`oklch(0.55 0.25 300)` → `#8c34e9`) for back wall, strips, battens, beams, and lenses
  - `magenta` (`oklch(0.6 0.26 330)` → `#ce1cc7`) for room haze
  - `coldWhite` (`oklch(0.95 0.02 250)` → `#e5f0fc`) for bare truss work light
- `src/components/dashboard/rig/color.ts` — Exact OKLCH-to-linear-sRGB conversion matrices used to derive the hex values above.
- `src/components/dashboard/rig/room.ts` — One-point perspective geometry (vanishing point behind wordmark, front row overhang, receding truss rows and spines, hanging heads and lenses).
- `docs/screenshots/light-rig-2/03-hero-heads-and-lenses/after/for-you-violet-haze-1440.png` — Visual reference for the For You page under the Violet haze rig.

## Claim provenance

- **Pitch, invitation, problem, build, stack, palette, links, and `queue.svg`:** unchanged from the previously reviewed Sound City record.
- **Result story (rewritten closing sentences):**
  - Existing points retained: dense feed of upcoming events, browser-tuned recommendations with no account, source links and verification dates, venue notes on sound/crowd/room size.
  - "Behind the For You page runs a live warehouse room that cycles slowly through six color looks, so everyone sees the same show at the same moment." — grounded in `docs/light-rig-spec.md`, `docs/light-rig-2-spec.md`, and `GLOSSARY.md` (`Rig`, `Look`, `Broadcast program`).
  - "A Lights button turns it off, and the listings stay just as readable." — grounded in `docs/ux-redesign.md` invariants 3 and 6 (`Floor` luminance ceiling keeping faint text at 4.5:1; `Lights` toggle dropping the rig to house lights).
  - No WebGL, shader, GPU, or frame-rate jargon, no performance numbers, and no mention of the admin refresh.
- **Rig plate (`public/projects/sound-city/rig.svg`):** hand-drawn vector illustration of For You under the Violet haze rig (`#8c34e9` violet, `#ce1cc7` magenta, `#e5f0fc` cold-white truss highlights), keeping `#ffb000` amber exclusively on interface signal elements (masthead kicker, Lights toggle, hazard stripe, active nav item, and event times) and reusing the prior `events.svg` listings (Smartbar 23:00, Podlasie Club 22:00, source verified).

## Agent inspection (Ticket 01)

- **Operation:** Sound City case-study refresh (`sound-city` remains published and featured in the existing wall order; no `selection.json` or identity component changes).
- **Changed files:**
  - `src/content/projects/authored/sound-city.ts` (rewritten result closing sentences; replaced `events.svg` entry with `rig.svg`)
  - `public/projects/sound-city/rig.svg` (added)
  - `public/projects/sound-city/events.svg` (removed; zero remaining references)
  - `tests/sound-city-case-study.spec.ts` (added; written red-first before source changes)
  - `docs/project-review/sound-city.md` (added)
  - `docs/verification/showcase-refresh/01/*.png` (390, 768, 1440px captures)
  - `issues/showcase-refresh/01-sound-city-story-and-rig-plate.md` (ticket checklist & verification evidence)
- **Visual inspection:** Reviewed rendered browser captures of `/work/sound-city` at 390, 768, and 1440px (`docs/verification/showcase-refresh/01/`). Confirmed zero horizontal overflow, legible Violet haze rig perspective above `SOUND CITY`, amber confined to interface signal elements, crisp diagonal hazard stripe after aligning pattern offset, balanced story columns, and intact `queue.svg`.
- **Commands verified:**
  - `npm run typecheck` — passed
  - `npm run build` — passed (22 static pages prerendered including `/work/sound-city`, `/work/sound-city/opengraph-image`, `/sitemap.xml`)
  - `npm run project -- check sound-city` — passed (`Stage: featured`, all gates `yes`, zero findings)
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"` — passed with 0 errors and 0 warnings (raw `npm run lint` tripped only on an untracked local `.claude/worktrees/musing-mirzakhani-c6c8c0/.next` build directory outside this repo's tracked files)
  - `npm test` — full Playwright suite passed

## Agent inspection (Ticket 02)

- **Operation:** Sound City chameleon tile refresh (`sound-city` remains published and featured in the existing wall order; no `selection.json`, `sound-city.ts`, or shared wall/case-study shell changes).
- **Changed files:**
  - `src/components/showcase/identities/sound-city/Tile.tsx` (replaced 12-bar `__meter` with fixed SVG one-point perspective truss ceiling, 6 beam wedges, magenta haze, violet converge pool, and pinned side battens)
  - `src/components/showcase/identities/sound-city/identity.css` (isolated Violet haze rig tokens `#8c34e9`, `#ce1cc7`, `#e5f0fc`; removed `__meter` and beat/pulse keyframes; added slow ambient drift/breathe, monotonic converge crescendo, and static reduced-motion converge pose)
  - `tests/sound-city-tile.spec.ts` (added; written red-first before rig implementation)
  - `tests/remaining-three-tiles.spec.ts` (updated Sound City assertions after removing `__meter` and `flyer-crescendo`)
  - `CONTEXT.md`, `docs/adr/0002-chameleon-tile-showcase.md`, `docs/GLOSSARY.md` (updated Sound City motif description to "club flyer under a light rig" with ADR amendment rationale)
  - `docs/verification/showcase-refresh/02/*.png` (390, 768, 1440px wall captures plus ambient, crescendo, and reduced-motion tile captures)
  - `issues/showcase-refresh/02-sound-city-rig-tile.md` (ticket checklist & verification evidence)
- **Visual & motion inspection:** Verified 0px horizontal overflow across 390, 768, and 1440px; confirmed beam angular velocities peak at `0.99°/s` (ambient) and `9.48°/s` (crescendo), both under the `12°/s` cap; confirmed monotonic opacity handoffs with zero brightness reversals within `1s`, compositor-only keyframes (`opacity`, `transform`), off-screen pause across all 9 animated rig layers, and held static converge pose under reduced motion.
- **Commands verified:**
  - `npm run project -- check sound-city` — passed (`Stage: featured`, all gates `yes`, zero findings)
  - `npm run typecheck` — passed
  - `npm run build` — passed (22 static pages)
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"` — passed (0 errors, 0 warnings)
  - `npm test` — passed (530 passed, 2 skipped, 0 failed)

## Owner review

- [ ] Review rewritten Sound City result story (`src/content/projects/authored/sound-city.ts`).
- [ ] Review rig plate (`public/projects/sound-city/rig.svg`), alt text, and caption.
- [ ] Review Violet haze rig tile (Ticket 02).
