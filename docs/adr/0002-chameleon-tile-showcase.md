# ADR 0002 — Chameleon-tile showcase

Status: accepted — 2026-08-17

## Context

The brief is "dazzling, high contrast, poppy." The featured projects already carry strong
visual identities of their own: elevated-bpm is a hardware-styled groovebox, terminal-one
an NYSE-floor-meets-slot-machine cockpit, telescope a night-sky renderer, sound-city a
dark club-scene event finder. Generic screenshot cards would flatten that. Alternatives
considered: typographic poster wall, immersive scroll-driven chapters (too heavy),
bento grid (too generic).

## Decision

Each featured project is showcased as a **chameleon tile**: a card rendered as a
mini-world in that project's own visual identity —

- **elevated-bpm** → groovebox faceplate: step-sequencer LEDs over a BL-303 acid bass lane (pitch, accent, and slide), 909-style pads, and the bass filter knobs (cutoff, resonance, decay, Env Mod)
- **elevated-decks** → two-deck DJ booth: amber Deck A, the MX-02 mixer, cyan Deck B, and a crossfader that hands the mix from A to B
- **birdsview** → painted-miniature globe: ink-blue ground, electric-mint Hotspots, a Fly-in that lands a Passport Stamp beside a Fact card
- **terminal-one** → trading terminal: scrolling ticker tape, green phosphor numbers
- **telescope** → star field: twinkling stars, a constellation that draws itself
- **sound-city** → club flyer under a light rig: grainy dark poster beneath a one-point perspective Violet haze truss ceiling, side battens, and converging beams behind "TONIGHT"

Clicking a tile opens a full **case-study page** continuing that identity: in-theme hero,
problem → build → result story, screenshots/GIFs, stack badges, repo + demo links.

## Consequences

- Each tile is a bespoke component — more build effort per project, but each one is a
  small portfolio piece in itself.
- The site chrome must stay neutral so tiles carry the color (see [ADR 0003](0003-ink-black-chrome-electric-lime.md)).
- Adding a future project means designing it a tile identity — a feature, not a chore.
- Motion is governed by [ADR 0006](0006-motion-ambient-plus-hover-crescendo.md).

## Amendment — 2026-12-15 (Sound City light rig)

Sound City shipped Light Rig and Light Rig 2, turning its For You home page into a live warehouse room with a one-point perspective truss ceiling, side battens, haze, and moving-head beams. Keeping the tile as a bare club flyer with a 12-bar level meter no longer represented the app. We updated the Sound City tile to a **club flyer under a light rig** — adding a fixed SVG/CSS Violet haze rig in the top fly space, removing the level meter so nothing pulses on a beat, converging the beams behind "TONIGHT" on crescendo, and holding that converge pose under reduced motion — while preserving the flyer typography, amber signal accent (`#ffb000`), and record palette.

## Amendment — 2026-12-16 (Elevated Decks)

Elevated Decks, Elevated BPM's DJ companion, joins the featured selection directly after
elevated-bpm, so the two read as one story: make a beat, then mix it. Its tile is a
**two-deck DJ booth** in brushed hardware panels, distinct from the groovebox's step
grid and from Sound City's poster grain. Amber is a deck light here, not signage, and
the identity's accent is Deck B's cyan (`#2ee6ff`).

## Amendment — 2026-12-17 (Birdsview)

Birdsview joins the featured selection at position 3 (start of Row 2), keeping
elevated-bpm and elevated-decks paired on Row 1 (see the
[birdsview spec](../birdsview-featured-project-spec.md)). Its tile is a
**painted-miniature globe** on an ink-blue ground with electric-mint Hotspots
(`#45ffd0`), a Fact card in Libre Caslon Display, and a Fly-in crescendo that lands a
Passport Stamp, distinct from Telescope's star field.
