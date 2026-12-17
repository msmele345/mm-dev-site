# 09 — Groovebox acid line faceplate

Status: ready-for-agent

## Parent

[Approved ticket index](README.md)

Raised during owner review of [07 — Groovebox tile uses the shared tile meta](07-groovebox-shared-tile-meta.md)
on 2026-12-16. The owner chose this direction (the acid line faceplate) from three
options: a filter scope in the empty band, and a two-module rack laid out like the
Elevated Decks booth.

## Problem

Ticket 07 gave the groovebox faceplate the booth art's 460×272 proportions and pushed
the keys and pads to its lower edge. That left an empty band about 110px tall at 1440px,
roughly a third of the art, between the `EB-01 · GROOVEBOX` top line and the step keys.

The faceplate also shows less of the instrument than the app now has. It shows one drum
step row and four large pads. Elevated BPM v3 added an acid bass voice, and the tile
shows none of it:

- The **Bass Line** panel (`MONO SYNTH · BL-303`) has a note row with a pitch and length
  per step, an **Accent** row, and a **Slide** row. A slide into a following note shows
  a tie on the note row.
- Its knobs are **Cutoff**, **Resonance**, **Decay**, and **Env Mod**.
- The curriculum has an **Acid** track ending in "BL-303 certified".

Source: `../elevated-bpm` commits EB3-09a, EB3-09b, and EB3-10, and
`learning/field-guide/04-acid-accent-slide-env-mod.md`.

Crescendo is 16 separate glow animations doing a chase, plus pads that shrink. It has
no playhead and no filter movement.

## What to build

Fill the faceplate with the deck in miniature: drums on top, the BL-303 line in the
band, and pads and knobs on a bottom strip.

### Layout, top to bottom

1. **Top line:** `EB-01 · GROOVEBOX`, a small amber 7-segment `130` tempo readout
   (the app's default tempo, in its amber readout style), and the tempo LED.
2. **Drum keys:** the existing 16 step keys, slimmer, keeping the palette's four step
   colors.
3. **Bass lane** (fills the empty band): 16 columns lined up under the drum keys. Each
   note is a short bar at one of three heights, for C2, E♭2, and C3:
   - an accented note has a brighter, taller bar and a small ▲ under it;
   - a slide that glides into the next note is drawn as a diagonal tie into that note's
     bar;
   - empty steps show an unlit column.
4. **Bottom strip:** the four pads (`KICK`, `CLAP`, `CH`, `OH`), shrunk to squat keys
   on the left, and four drawn knobs on the right labelled `CUTOFF`, `RES`, `DECAY`, and
   `ENV MOD`.

### The pattern

The bass lane plays the worked acid line from the field guide, unchanged:

```text
Step     1   2   3   4   5   6   7   8   9  10  11  12  13  14  15  16
Bass     C2  C2  ·   C3  C2  E♭2 C2  ·   C2  C2  ·   C3  C2  ·   E♭2 C2
Accent   ·   ·   ·   ▲   ·   ·   ·   ·   ·   ▲   ·   ▲   ·   ·   ·   ·
Slide    ·   ·   ·   ·   ·   ●   ·   ·   ·   ·   ·   ●   ·   ·   ·   ·
```

The knobs sit at the field guide's suggested settings: Env Mod about 50% and Resonance
about 12 Q. Cutoff and Decay sit at the app's defaults. Keep the pattern and knob
values as data in the identity folder, not inline in the markup, and cite the field
guide as their source in a comment.

### Motion (ADR 0006)

- **Ambient:** the tempo LED pulses, and the Cutoff knob's pointer drifts slowly.
- **Crescendo:**
  - A single playhead column moves across the drum keys and the bass lane together in
    16 jumps (`steps(16)`), one bar per 1.846s (sixteenths at 130 BPM). It replaces the
    16 per-step chase animations.
  - Accented notes flash as the playhead passes them, and slide ties light up.
  - The Cutoff and Env Mod pointers rotate through one sweep per bar.
  - The pads keep their strike on the beat.
- **Static (reduced motion):** the playhead stays on step 4 (the accented C3), the
  whole line stays lit, and the knobs hold their set values. Nothing moves.
- Keyframes animate `transform` and `opacity` only, as today. The off-screen pause
  (`[data-anim]` under `data-in-view="false"`) covers every new animated element.

### Constraints

- The tile stays a single `<Link>`. The knobs and keys are drawings, not controls:
  no buttons, inputs, or focusable elements inside the tile. The whole faceplate stays
  `aria-hidden="true"`, and the tile's accessible name is unchanged.
- The faceplate keeps the 460×272 proportions, or whatever art-band sizing ticket 08
  settles on if it lands first, so Elevated BPM's row stays lined up.
- Every new faceplate label (knob labels, the tempo readout) clears 4.5:1 on the
  lightest hardware stop it sits on. Mix it from the tile's ink, as `--tile-silk` does.
- At narrow widths, knob labels may be hidden or shortened if they cannot stay legible.
  Decide by capture at 390px and record the decision in the evidence.
- Use the `--hw-*` hardware tokens and the palette's step colors. If you add a color
  (the 7-segment amber), add it to the tile palette or the identity CSS, not inline.
- Update the `elevated-bpm` line of [ADR 0002](../../docs/adr/0002-chameleon-tile-showcase.md)
  so the groovebox motif includes the BL-303 bass lane and knobs.

### Out of scope

- The case study faceplate (`Artwork.tsx`) and `public/projects/elevated-bpm/deck.svg`.
  They keep the drums-only faceplate. Matching them is a separate ticket.
- The case study copy and the tile pitch. Adding acid features to the copy needs its own
  pass from the source docs.
- Any other tile, the shared tile meta, the wall layout, and the Site intro.
- Audio or interaction inside the tile.

## Acceptance criteria

- [ ] A failing test, written first, finds the bass lane in the groovebox faceplate with
      16 steps: 12 notes on three pitch heights, 3 accents (steps 4, 10, and 12), and
      2 slide ties (from steps 6 and 12). It passes after the change.
- [ ] The faceplate shows the top line with the `130` readout, 16 drum keys, the bass
      lane, 4 pads, and 4 knobs labelled `CUTOFF`, `RES`, `DECAY`, and `ENV MOD`. The
      groovebox spec checks each count.
- [ ] Crescendo runs one playhead across the drum keys and the bass lane in 16 steps at
      1.846s per bar, sweeps the Cutoff and Env Mod pointers, and lights accents and ties
      as the playhead passes. The spec checks that the playhead animates on hover and on
      keyboard focus.
- [ ] Under reduced motion, the playhead holds on step 4, the line stays lit, and no
      faceplate element animates. The spec checks the Static art.
- [ ] Ambient motion pauses off-screen and resumes on re-entry (the existing spec still
      passes).
- [ ] The tile has no focusable element other than itself. Its accessible name contains
      the title once, and the faceplate is `aria-hidden="true"`.
- [ ] The polish audit's faceplate label check covers the knob labels and the tempo
      readout, and every faceplate label clears 4.5:1 on all three hardware stops.
- [ ] At 390, 768, and 1440px, the faceplate has no empty band, and the index and title
      rows line up with the row partner within 1px (ticket 07's alignment test, or
      ticket 08's all-rows test, passes). Captures stored under
      `docs/verification/showcase-refresh/09/`.
- [ ] No other tile, the case study faceplate, any slug, route, invitation, or case study
      changes.
- [ ] ADR 0002's elevated-bpm motif line describes the bass lane and knobs.
- [ ] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the new faceplate. Leave unchecked until the owner responds.

## Blocked by

- None (can start immediately).
- Lands before [08 — Every Project wall row lines up its art, index, and title](08-wall-subgrid-row-alignment.md)
  (owner decision, 2026-12-16). This ticket keeps the faceplate's 460×272 ratio; ticket
  08 then sizes the finished faceplate to its art band.

## Verification evidence
