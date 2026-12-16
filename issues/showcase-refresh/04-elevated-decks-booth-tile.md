# 04 — Elevated Decks booth tile and artwork

Status: ready-for-owner-review

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Elevated Decks featured project spec](../../docs/elevated-decks-featured-project-spec.md) (as amended)

[Approved ticket index](README.md)

## What to build

Build the two-deck booth chameleon tile and case-study artwork described in the
2026-12-05 spec's "Tile identity" section: Deck A amber, Deck B cyan, the MX-02
between them, and a crescendo that hands the mix from A to B. CSS and SVG only.

## Acceptance criteria

- [x] Seam 1 (fixture-app tile spec with elevated-bpm and elevated-decks side by side) is written first and fails before the art exists.
- [x] `identities/elevated-decks/` holds `Tile.tsx`, `Artwork.tsx`, and a namespaced `identity.css`. Registration is regenerated with `npm run project -- sync`. No project-specific branch is added to shared shells.
- [x] Static, ambient, and crescendo states follow the 2026-12-05 spec and the shared motion contract. Reduced motion shows the composed static art. Off-screen animation pauses.
- [x] Chakra Petch and IBM Plex Mono render, checked in the browser. No new font files. The font module comment no longer ties Chakra Petch to Elevated BPM alone.
- [x] The accent `#2ee6ff` meets AA on the ground and differs from the Chrome lime and from Elevated BPM's accent.
- [x] The tile reads as clearly different from Elevated BPM's groovebox and Sound City's rig flyer in captures at 390, 768, and 1440px.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of tile and artwork direction is requested. Leave unchecked until the owner responds.

## Blocked by

- [03 — Elevated Decks record, review notes, and plates](03-elevated-decks-record-and-plates.md)

## Verification evidence

- **TDD Red → Green (Seam 1):** Wrote [`tests/elevated-decks-tile.spec.ts`](../../tests/elevated-decks-tile.spec.ts) first against an isolated fixture app featuring `elevated-bpm` and `elevated-decks` side by side (`http://127.0.0.1:3047`). Verified initial Red failure before art existed (`Error: Showcase "elevated-decks": presentation contains onboarding:unfinished marker in Artwork.tsx, Tile.tsx, identity.css`). Implemented the bespoke booth identity and verified all 3 Seam 1 browser tests pass Green.
- **Identity & registration:**
  - [`src/components/showcase/identities/elevated-decks/Tile.tsx`](../../src/components/showcase/identities/elevated-decks/Tile.tsx) — CSS/SVG brushed-steel three-bay booth (`DK-A` amber, `MX-02` mixer with 3-band EQ, discrete clip-path LED level meters, crossfader, `DK-B` cyan, margin club lights), single `<Link>` to `/work/elevated-decks`, shared `TileMeta` + `tilePaletteStyle`, decorative stage `aria-hidden="true"`.
  - [`src/components/showcase/identities/elevated-decks/Artwork.tsx`](../../src/components/showcase/identities/elevated-decks/Artwork.tsx) — static mid-transition case-study hero booth artwork (no motion on long-form prose).
  - [`src/components/showcase/identities/elevated-decks/identity.css`](../../src/components/showcase/identities/elevated-decks/identity.css) — namespaced styles; Deck A amber (`#ff9d2e`) and tiny green status LED (`#4dff6a`) stay scoped to `identity.css`. All keyframes animate `transform` and `opacity` only; animated selectors stay `<= (0,3,0)` so `globals.css`'s `(0,4,0)` off-screen pause rule outranks them.
  - `npm run project -- sync`: `Registration is already current.` No project-specific branches added to `ProjectWall.tsx` or `CaseStudy.tsx`.
  - `npm run project -- check elevated-decks`: `Stage: authored`, `Content ready: yes`, `Presentation registered: yes`, `Presentation finished: yes`.
- **Fonts & contrast:**
  - Updated [`src/fonts.ts`](../../src/fonts.ts) comment for `grooveDisplay` (`Chakra Petch`) to cover both `elevated-bpm` and `elevated-decks`; no new font files added.
  - Browser CDP font checks (`expectRenderedFont`) confirmed `Chakra Petch` renders on the tile title and case-study `h1`, and `IBM Plex Mono` renders on tile readouts/body copy.
  - Rendered `--tile-accent` equals `#2ee6ff`, meets AA (`12.7:1` on `#0c0d0f`), and differs from Chrome lime (`#c6ff00`) and `elevated-bpm`'s rendered `--tile-accent` (`#4dff6a`). Ink (`#e8e4da`) and mute (`#8b8578`) also clear AA on `#0c0d0f`, and Site intro index row text/focus ring clear AA/3:1 on Chrome ink.
- **Motion contract:**
  - Ambient: Deck A/B phrase playheads creep forward, dual amber/cyan level meters breathe, and club-light margins glow faintly while crescendo-only controls stay poised at rest.
  - Crescendo: crossfader glides A → B, CH A low EQ drops with cut indicator while CH B low EQ opens cyan (bass swap), both decks' beat rings pulse in phase, Deck B Peak illuminates, meters hand off A → B, and club light shifts amber → cyan. Exclusivity against `elevated-bpm`, keyboard focus, Site intro index coupling, off-screen pause (`data-in-view="false"` → `paused`), and mobile touch press/release/tap verified in Chromium.
  - Reduced motion: zero running animations at rest, on hover, and on index-row hover/focus; holds the composed mid-transition booth with both decks lit, crossfader just past centre, and Deck B entering Peak.
- **Browser visual inspection & captures:**
  - [`docs/verification/showcase-refresh/04/intro-and-companions-1440.png`](../../docs/verification/showcase-refresh/04/intro-and-companions-1440.png)
  - [`docs/verification/showcase-refresh/04/wall-390.png`](../../docs/verification/showcase-refresh/04/wall-390.png)
  - [`docs/verification/showcase-refresh/04/wall-768.png`](../../docs/verification/showcase-refresh/04/wall-768.png)
  - [`docs/verification/showcase-refresh/04/wall-1440.png`](../../docs/verification/showcase-refresh/04/wall-1440.png)
  - [`docs/verification/showcase-refresh/04/tile-ambient-1440.png`](../../docs/verification/showcase-refresh/04/tile-ambient-1440.png)
  - [`docs/verification/showcase-refresh/04/tile-crescendo-1440.png`](../../docs/verification/showcase-refresh/04/tile-crescendo-1440.png)
  - [`docs/verification/showcase-refresh/04/tile-reduced-motion-1440.png`](../../docs/verification/showcase-refresh/04/tile-reduced-motion-1440.png)
  - [`docs/verification/showcase-refresh/04/case-hero-1440.png`](../../docs/verification/showcase-refresh/04/case-hero-1440.png)
  - [`docs/verification/showcase-refresh/04/case-hero-390.png`](../../docs/verification/showcase-refresh/04/case-hero-390.png)
  - Visual check confirmed the three-bay amber/cyan booth reads as unmistakably distinct from Elevated BPM's green 16-step groovebox and Sound City's Violet haze club flyer across 390, 768, and 1440px, with zero horizontal overflow (including 320px on the case study).
- **Checks:**
  - `npm run typecheck`: passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"`: passed (0 errors, 0 warnings; bare `npm run lint` trips only on an untracked local `.claude/worktrees/` build folder outside repo files)
  - `npm run build`: passed (`22/22` static pages)
  - `npm test`: passed (`537 passed, 2 skipped, 0 failed`)
- **Owner approval:** Pending owner review of the Elevated Decks booth tile and case-study artwork direction.
