# 01 — Private-source tiles carry a curated ledger line

Status: ready-for-agent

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

- [ ] A failing test, written first, checks that the Birdsview and Elevated Decks tiles
      show `PRIVATE SOURCE · LIVE DEMO` and their first three stack chips between the
      pitch and "Open case study". It passes after the change.
- [ ] A test with a fixture project that has neither `links.repo` nor `links.demo`
      shows `PRIVATE SOURCE` alone.
- [ ] Public tiles (Elevated BPM, Terminal One, Telescope, Sound City) still show their
      GitHub Enrichment line unchanged. A public project with `stats: null` shows no
      ledger line.
- [ ] The ledger line uses the Enrichment tile styles (chrome lime figures and chips),
      not the project palette.
- [ ] The tile's accessible name includes the ledger text once. Keyboard focus, Enter
      activation, and crescendo are unchanged.
- [ ] At 1440px, the index and title rows in each wall row still line up within 1px
      (`tests/wall-row-alignment.spec.ts` passes).
- [ ] ADR 0004's Context is amended: private-source records show a curated ledger line
      in place of live stats. `docs/GLOSSARY.md` gains a term for the ledger line if
      the implementation names one.
- [ ] Captures at 390, 768, and 1440px of the Birdsview and Elevated Decks tiles,
      stored under `docs/verification/showcase-refresh/polish/01/`.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the ledger wording and look. Leave unchecked until the owner
      responds.

## Blocked by

None (can start immediately).

## Verification evidence

_Recorded by the agent working the ticket._
