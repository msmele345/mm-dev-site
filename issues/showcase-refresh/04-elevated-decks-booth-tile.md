# 04 — Elevated Decks booth tile and artwork

Status: ready-for-agent

## Parent

[Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md)

[Elevated Decks featured project spec](../../docs/elevated-decks-featured-project-spec.md) (as amended)

[Approved ticket index](README.md)

## What to build

Build the two-deck booth chameleon tile and case-study artwork described in the
2026-12-05 spec's "Tile identity" section: Deck A amber, Deck B cyan, the MX-02
between them, and a crescendo that hands the mix from A to B. CSS and SVG only.

## Acceptance criteria

- [ ] Seam 1 (fixture-app tile spec with elevated-bpm and elevated-decks side by side) is written first and fails before the art exists.
- [ ] `identities/elevated-decks/` holds `Tile.tsx`, `Artwork.tsx`, and a namespaced `identity.css`. Registration is regenerated with `npm run project -- sync`. No project-specific branch is added to shared shells.
- [ ] Static, ambient, and crescendo states follow the 2026-12-05 spec and the shared motion contract. Reduced motion shows the composed static art. Off-screen animation pauses.
- [ ] Chakra Petch and IBM Plex Mono render, checked in the browser. No new font files. The font module comment no longer ties Chakra Petch to Elevated BPM alone.
- [ ] The accent `#2ee6ff` meets AA on the ground and differs from the Chrome lime and from Elevated BPM's accent.
- [ ] The tile reads as clearly different from Elevated BPM's groovebox and Sound City's rig flyer in captures at 390, 768, and 1440px.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner review of tile and artwork direction is requested. Leave unchecked until the owner responds.

## Blocked by

- [03 — Elevated Decks record, review notes, and plates](03-elevated-decks-record-and-plates.md)

## Verification evidence
