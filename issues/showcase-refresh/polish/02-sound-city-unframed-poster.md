# 02 — Sound City poster drops its amber frame

Status: ready-for-owner-review

## Parent

[Showcase refresh polish index](README.md)

Raised during the owner's production review of the Project wall on 2026-12-18.

## Problem

The Sound City tile's poster has a 4px amber border
(`.sound-city-tile__poster { border: 4px solid var(--tile-accent) }` in
`src/components/showcase/identities/sound-city/identity.css`). On hover and focus, the
shared shell also turns the tile's own border amber. Together they put two amber
rectangles around the Violet haze rig, which is meant to be the tile's highlight. The
heavy frame pulls the eye away from the beams and makes the poster look boxed in
rather than lit.

The [refresh spec](../../../docs/sound-city-and-elevated-decks-refresh-spec.md) keeps
amber for the flyer's signal elements (the stamp, the amber rule, the lineup). It
doesn't require a frame.

## What to build

Remove the poster's amber border so the rig runs to the poster's edge, like a printed
flyer:

- Delete the poster's `border`. Keep amber on the flyer signal elements: the
  `CHI / SOURCE VERIFIED` stamp, the 4px rule under TONIGHT, the tile index, and
  "Open case study".
- Keep the poster's size. The art band and the row alignment must not shift by the 8px
  the border took. Adjust padding or the rig's inset if needed.
- The side battens stay pinned to the poster's gutters and stay visible from 320px to
  1536px.
- The shared tile shell's hover and focus border (`.chameleon-tile:is(:hover,
  :focus-visible)`) is unchanged. It is shared by every tile and out of scope.
- No change to the rig artwork, motion, palette, or the case-study hero.

Optional, only if the owner asks during review: small amber tape tabs on two poster
corners, so it reads as a flyer pasted on a wall. Don't build this by default.

## Acceptance criteria

- [x] A failing test, written first, checks that the Sound City poster has no visible
      border (computed border width 0, or a border colour that isn't amber). It passes
      after the change.
- [x] `tests/sound-city-tile.spec.ts` still passes, including the amber exclusion
      check (the rig and battens never paint `#ffb000`) and the Site intro accent.
- [x] The stamp, the TONIGHT rule, the index, and "Open case study" are still amber.
- [x] At 1440px, the Sound City row still lines up within 1px
      (`tests/wall-row-alignment.spec.ts` passes), and the poster's height is within 1px
      of its height before the change.
- [x] Reduced motion still shows the deliberate static rig.
- [x] Captures at 390, 768, and 1440px, before and after, stored under
      `docs/verification/showcase-refresh/polish/02/`.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the unframed poster. Leave unchecked until the owner responds.

## Blocked by

None (can start immediately).

## Verification evidence

- **TDD (red → green):** Added `"poster drops its amber frame while keeping amber signal elements, full-bleed rig, and visible gutter battens"` to [tests/sound-city-tile.spec.ts](../../../tests/sound-city-tile.spec.ts). Confirmed red before the CSS change (`Expected: "0px"`, `Received: "4px"` on `border-top-width`). In [src/components/showcase/identities/sound-city/identity.css](../../../src/components/showcase/identities/sound-city/identity.css), removed `border: 4px solid var(--tile-accent)` from `.sound-city-tile__poster` and absorbed the 4px per edge into `padding` (`calc(clamp(5.15rem, 9.5vw, 6.25rem) + 4px) calc(1rem + 4px) calc(0.85rem + 4px)`). Re-ran `tests/sound-city-tile.spec.ts` (4/4 passed): computed border widths are `0px` on all four edges, the rig SVG matches the poster bounds within `1px`, the stamp / 4px TONIGHT rule / index / "Open case study" stay `#ffb000`, the shared shell hover border remains `#ffb000` while the poster stays unframed, and both side battens remain pinned to the poster gutters from `320px` to `1536px`.
- **Before / after poster geometry (`reducedMotion: "reduce"`):**
  - `390px`: `308 × 272px` (`border: 4px solid rgb(255, 176, 0)`) → `308 × 272px` (`border: 0px`), height delta `0px`.
  - `768px`: `673.875 × 272px` (`border: 4px solid rgb(255, 176, 0)`) → `673.875 × 272px` (`border: 0px`), height delta `0px`.
  - `1440px`: `558 × 275.984375px` (`border: 4px solid rgb(255, 176, 0)`) → `558 × 275.984375px` (`border: 0px`), height delta `0px` (matching Telescope's `.telescope-tile__sky` `558 × 275.984375px`).
- **Captures & visual inspection:** inspected all 10 captures under `docs/verification/showcase-refresh/polish/02/` (header and Next.js dev badge hidden for clean tile crops):
  - Before: [`before-390.png`](../../../docs/verification/showcase-refresh/polish/02/before-390.png), [`before-768.png`](../../../docs/verification/showcase-refresh/polish/02/before-768.png), [`before-1440.png`](../../../docs/verification/showcase-refresh/polish/02/before-1440.png), [`before-hover-1440.png`](../../../docs/verification/showcase-refresh/polish/02/before-hover-1440.png), [`before-wall-1440.png`](../../../docs/verification/showcase-refresh/polish/02/before-wall-1440.png)
  - After: [`after-390.png`](../../../docs/verification/showcase-refresh/polish/02/after-390.png), [`after-768.png`](../../../docs/verification/showcase-refresh/polish/02/after-768.png), [`after-1440.png`](../../../docs/verification/showcase-refresh/polish/02/after-1440.png), [`after-hover-1440.png`](../../../docs/verification/showcase-refresh/polish/02/after-hover-1440.png), [`after-wall-1440.png`](../../../docs/verification/showcase-refresh/polish/02/after-wall-1440.png)
  Removing the inner 4px amber frame lets the Violet haze rig and top truss chord run cleanly to the poster's edges; side battens remain visible in both gutters at 390, 768, and 1440px; `after-hover-1440.png` shows only the single shared 1px amber shell border; Row 3 (Telescope / Sound City) remains flush in `after-wall-1440.png`. Note: the static local dev-server captures did not load mock GitHub Enrichment on public tiles (matching before and after for border/geometry comparison); live Enrichment was verified by `npm test`.
- **Commands:** `npx playwright test tests/sound-city-tile.spec.ts` (4 passed), `npx playwright test tests/wall-row-alignment.spec.ts` (2 passed), `npm run typecheck`, `npm run lint`, and `npm run build` (`24/24` static pages) all passed; full Playwright suite `npm test` exited `0` (`567 passed, 2 skipped`).
- **Docs checked:** `CONTEXT.md`, `docs/GLOSSARY.md`, `docs/adr/0002-chameleon-tile-showcase.md`, and `docs/project-review/sound-city.md` contain no stale references to a poster border/frame.
- **Owner approval pending:** visual sign-off on the unframed poster captures above.
