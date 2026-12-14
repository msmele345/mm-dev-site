# 02 — Sound City Violet haze rig tile

Status: ready-for-agent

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

- [ ] Tile tests are written first and fail before the rig exists: one link to `/work/sound-city`, Bebas Neue rendered, decorative art hidden from assistive technology, reduced motion shows static art with no running animations, index-row hover/focus crescendos the tile, one crescendo at a time.
- [ ] The `__meter` element and its styles are removed.
- [ ] Rig colors live only in `identities/sound-city/identity.css`. The record's palette and accent (`#ffb000`) are unchanged, and amber appears only on flyer elements.
- [ ] Motion caps hold, checked in the browser and recorded as evidence: no strobes or beat pulses, beam rotation ≤ 12°/s, no brightness reversal within 1 s. Off-screen animation pauses.
- [ ] No project-specific branch is added to shared wall or case-study shells.
- [ ] `CONTEXT.md` and ADR 0002 describe Sound City as "club flyer under a light rig", and ADR 0002 says why. Glossary motif examples are updated if they list motifs.
- [ ] Wall inspected at 390, 768, and 1440px, plus a crescendo capture. Captures recorded.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of the tile art direction is requested. Leave unchecked until the owner responds.

## Blocked by

- [01 — Sound City result story and rig plate](01-sound-city-story-and-rig-plate.md)

## Verification evidence
