# 01 — Private-source tiles carry a curated ledger line

Status: ready-for-owner-review

## Parent

[Showcase refresh polish index](README.md)

Raised during the owner's production review of the Project wall on 2026-12-18.

## Problem

Every Chameleon tile ends with the shared tile meta: index, title, pitch, an
Enrichment line, and "Open case study". The Enrichment line (commits, last active,
language chips, in chrome lime) comes from GitHub at build time (ADR 0004).

Birdsview and Elevated Decks keep their repositories private, so their records have no
`links.repo` and `ProjectStats` renders nothing. Their tiles skip straight from the
pitch to "Open case study". Next to the public tiles, the lower edge looks unfinished,
as if data failed to load rather than as a deliberate choice.

Both projects already have a live demo (`links.demo`), and their case studies link to
it. The tile just doesn't say so.

## What to build

When a featured project has no `links.repo`, the tile meta shows a curated ledger line
where the Enrichment line would be:

- **Figures:** `PRIVATE SOURCE`, then `LIVE DEMO` when `links.demo` is set, separated
  the same way as the Enrichment figures.
- **Chips:** the first three entries of the curated `stack`, styled like the
  Enrichment language chips.
- Chrome lime, like Enrichment: this is the site talking about the project, not part
  of the project's identity.
- Everything comes from the curated content file. No new schema field: a missing
  `links.repo` is the signal. Don't build any GitHub lookup for this.
- It is plain text, not a link. The whole tile is already one `<Link>` to the case
  study, so a demo link inside it would nest interactive elements.
- A public project whose Enrichment fetch failed at build time (it has `links.repo`
  but `stats` is `null`) keeps today's behaviour and shows no line. That state stays
  "curated content only", as ADR 0004 describes.

Out of scope: a "request a demo" contact action (both private projects already have a
public demo), changes to the case study's links section, and the More-projects rail's
`unlinkedNote` cards.

## Acceptance criteria

- [x] A failing test, written first, checks that the Birdsview and Elevated Decks tiles
      show `PRIVATE SOURCE · LIVE DEMO` and their first three stack chips between the
      pitch and "Open case study". It passes after the change.
- [x] A test with a fixture project that has neither `links.repo` nor `links.demo`
      shows `PRIVATE SOURCE` alone.
- [x] Public tiles (Elevated BPM, Terminal One, Telescope, Sound City) still show their
      GitHub Enrichment line unchanged. A public project with `stats: null` shows no
      ledger line.
- [x] The ledger line uses the Enrichment tile styles (chrome lime figures and chips),
      not the project palette.
- [x] The tile's accessible name includes the ledger text once. Keyboard focus, Enter
      activation, and crescendo are unchanged.
- [x] At 1440px, the index and title rows in each wall row still line up within 1px
      (`tests/wall-row-alignment.spec.ts` passes).
- [x] ADR 0004's Context is amended: private-source records show a curated ledger line
      in place of live stats. `docs/GLOSSARY.md` gains a term for the ledger line if
      the implementation names one.
- [x] Captures at 390, 768, and 1440px of the Birdsview and Elevated Decks tiles,
      stored under `docs/verification/showcase-refresh/polish/01/`.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the ledger wording and look. Leave unchecked until the owner
      responds.

## Blocked by

None (can start immediately).

## Verification evidence

- **TDD (red → green):** [tests/unit/tile-meta.spec.ts](../../../tests/unit/tile-meta.spec.ts) and [tests/private-source-tile-ledger.spec.ts](../../../tests/private-source-tile-ledger.spec.ts) were written first and confirmed red (`.tile-ledger` missing on `birdsview` and `TileMeta.tsx` lacking React JSX pragma for unit rendering). Added [src/components/tiles/TileLedger.tsx](../../../src/components/tiles/TileLedger.tsx), wired it into [src/components/tiles/TileMeta.tsx](../../../src/components/tiles/TileMeta.tsx) when `links.repo` is omitted, and shared the existing `.enrichment--tile` CSS rules with `.tile-ledger` in [src/app/globals.css](../../../src/app/globals.css) (keeping `.enrichment` reserved for live GitHub Enrichment). Added no-demo (`links: {}`), public `stats: null`, and public-tile regression checks in `tests/unit/tile-meta.spec.ts`, `tests/private-source-tile-ledger.spec.ts`, and [tests/new-project-readiness.spec.ts](../../../tests/new-project-readiness.spec.ts).
- **Regression catch (sticky-header focus):** the full Playwright suite caught a deterministic failure in `tests/polish-and-audit.spec.ts` (`home never parks focus under the sticky header`) at `1280×720`: adding the ledger line brought Row 2 (`birdsview` / `terminal-one`) to `688.59px`, so Chromium centered the `scroll-margin-top: 4.5rem` box and parked the tile top at `51.45px` behind the `58.58px` sticky header. Raised `.chameleon-tile`'s `scroll-margin-top` to `7rem` in `src/app/globals.css` so both the tile and its outer lime focus ring clear the sticky header without altering artwork proportions or weakening the audit test.
- **Docs updated:** amended [ADR 0004](../../../docs/adr/0004-curated-content-plus-build-time-github-enrichment.md), added **Tile ledger** to [docs/GLOSSARY.md](../../../docs/GLOSSARY.md), and added `Tile ledger` to [CONTEXT.md](../../../CONTEXT.md) vocabulary.
- **Captures & visual inspection:** inspected all 7 captures (reduced motion, mock GitHub Enrichment active on public tiles, header and Next.js dev badge hidden for clean tile crops):
  - [`docs/verification/showcase-refresh/polish/01/birdsview-390.png`](../../../docs/verification/showcase-refresh/polish/01/birdsview-390.png)
  - [`docs/verification/showcase-refresh/polish/01/birdsview-768.png`](../../../docs/verification/showcase-refresh/polish/01/birdsview-768.png)
  - [`docs/verification/showcase-refresh/polish/01/birdsview-1440.png`](../../../docs/verification/showcase-refresh/polish/01/birdsview-1440.png)
  - [`docs/verification/showcase-refresh/polish/01/elevated-decks-390.png`](../../../docs/verification/showcase-refresh/polish/01/elevated-decks-390.png)
  - [`docs/verification/showcase-refresh/polish/01/elevated-decks-768.png`](../../../docs/verification/showcase-refresh/polish/01/elevated-decks-768.png)
  - [`docs/verification/showcase-refresh/polish/01/elevated-decks-1440.png`](../../../docs/verification/showcase-refresh/polish/01/elevated-decks-1440.png)
  - [`docs/verification/showcase-refresh/polish/01/wall-1440.png`](../../../docs/verification/showcase-refresh/polish/01/wall-1440.png)
  At 390px, chips wrap cleanly below `PRIVATE SOURCE · LIVE DEMO` with no orphaned middot or overflow; at 768px and 1440px, both lines sit cleanly on one row matching the chrome-lime Enrichment strips on Elevated BPM, Terminal One, Telescope, and Sound City.
- **Commands:** `npm run typecheck`, `npm run lint`, and `npm run build` (`24/24` static pages) all passed; full Playwright suite `npm test` exited `0` (`566 passed, 2 skipped`).
- **Owner approval pending:** ledger wording and visual sign-off on the captures above.
