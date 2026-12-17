# 09 — Groovebox acid line faceplate

Status: needs-owner-approval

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

- [x] A failing test, written first, finds the bass lane in the groovebox faceplate with
      16 steps: 12 notes on three pitch heights, 3 accents (steps 4, 10, and 12), and
      2 slide ties (from steps 6 and 12). It passes after the change.
- [x] The faceplate shows the top line with the `130` readout, 16 drum keys, the bass
      lane, 4 pads, and 4 knobs labelled `CUTOFF`, `RES`, `DECAY`, and `ENV MOD`. The
      groovebox spec checks each count.
- [x] Crescendo runs one playhead across the drum keys and the bass lane in 16 steps at
      1.846s per bar, sweeps the Cutoff and Env Mod pointers, and lights accents and ties
      as the playhead passes. The spec checks that the playhead animates on hover and on
      keyboard focus.
- [x] Under reduced motion, the playhead holds on step 4, the line stays lit, and no
      faceplate element animates. The spec checks the Static art.
- [x] Ambient motion pauses off-screen and resumes on re-entry (the existing spec still
      passes).
- [x] The tile has no focusable element other than itself. Its accessible name contains
      the title once, and the faceplate is `aria-hidden="true"`.
- [x] The polish audit's faceplate label check covers the knob labels and the tempo
      readout, and every faceplate label clears 4.5:1 on all three hardware stops.
- [x] At 390, 768, and 1440px, the faceplate has no empty band, and the index and title
      rows line up with the row partner within 1px (ticket 07's alignment test, or
      ticket 08's all-rows test, passes). Captures stored under
      `docs/verification/showcase-refresh/09/`.
- [x] No other tile, the case study faceplate, any slug, route, invitation, or case study
      changes.
- [x] ADR 0002's elevated-bpm motif line describes the bass lane and knobs.
- [x] `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [ ] Owner approval of the new faceplate. Leave unchecked until the owner responds.

## Blocked by

- None (can start immediately).
- Lands before [08 — Every Project wall row lines up its art, index, and title](08-wall-subgrid-row-alignment.md)
  (owner decision, 2026-12-16). This ticket keeps the faceplate's 460×272 ratio; ticket
  08 then sizes the finished faceplate to its art band.

## Verification evidence

- **Red → green:** the groovebox spec was rewritten first. Two tests are new ("the
  bass lane plays the field guide's acid line" and "the faceplate has no empty band
  at any width"), and the existing faceplate, ambient, hover, focus, reduced-motion, and
  off-screen tests now check the new parts. Together with the extended polish audit
  contrast check, 9 of the 13 tests failed before the change, all because the bass lane,
  knobs, readout, and playhead did not exist. All 13 pass after it.
- **Faceplate:** `Tile.tsx` renders the top line (`EB-01 · GROOVEBOX`, the amber `130`
  readout, the tempo LED), 16 drum keys, the `BL-303` bass lane, the four pads, and four
  drawn knobs. The pattern and knob positions live in `acid-line.ts`, which cites field
  guide 04 and the deck's `bass.ts` and `transport.ts` as sources. Notes sit on three
  pitch rows (C3 at the top); accents are taller, brighter bars with a ▲; the two slides
  are SVG ties from step 6 into 7 and from 12 into 13. The four rest steps (3, 8, 11, 14)
  show a faint dot, because the wall's specs reject empty list items.
- **No empty band:** the drum keys and bass lane share one gapless 16-column track, and
  the lane takes whatever height the keys and bottom strip leave. The spec checks at
  390, 768, and 1440px that the gaps between the top line, sequencer, and strip are at
  most 16px and that the lane is at least 30% of the faceplate's height.
- **Motion:** crescendo shows one playhead running `groove-playhead` over 1.846s in
  `steps(16)`. Accents (`groove-accent`) and ties (`groove-tie`) flash when it reaches
  their step, Cutoff and Env Mod sweep (`groove-sweep`), and the pads strike on the
  beat. While ambient, the beat LEDs breathe, the Cutoff pointer drifts (`groove-drift`),
  and the playhead is hidden. Every animated element carries `data-anim`, so the shared
  reduced-motion freeze and off-screen pause cover it. Keyframes animate only `transform`
  and `opacity`.
- **Static:** under reduced motion the spec hovers the tile and finds no animated
  element on the faceplate. The playhead is centred on step 4 within 1px and the beat
  LEDs are fully lit.
- **One link:** the spec finds no focusable element inside the tile. The faceplate is
  `aria-hidden="true"`, and the "title sits in the shared tile meta … once" test passes
  unchanged.
- **Contrast:** the polish audit check now also measures `.groovebox-tile__readout`,
  `.groovebox-tile__lane-label`, and `.groovebox-tile__knob-label` against all three
  hardware stops. All pass 4.5:1.
- **Knob labels at 390px:** kept. `ENV MOD` fits under its dial at 390px (see the
  capture), so no labels are hidden or shortened.
- **Row alignment:** the faceplate keeps the 460×272 ratio, and ticket 07's test ("index,
  title, and art frame line up with the tile beside it") passes at 390, 768, and 1440px.
- **Captures** (with the GitHub mock; static is reduced motion, crescendo is mid-hover):
  - [`wall-row-390.png`](../../docs/verification/showcase-refresh/09/wall-row-390.png),
    [`wall-row-390-crescendo.png`](../../docs/verification/showcase-refresh/09/wall-row-390-crescendo.png)
  - [`wall-row-768.png`](../../docs/verification/showcase-refresh/09/wall-row-768.png),
    [`wall-row-768-crescendo.png`](../../docs/verification/showcase-refresh/09/wall-row-768-crescendo.png)
  - [`wall-row-1440.png`](../../docs/verification/showcase-refresh/09/wall-row-1440.png),
    [`wall-row-1440-crescendo.png`](../../docs/verification/showcase-refresh/09/wall-row-1440-crescendo.png)
- **ADR 0002:** the elevated-bpm motif line now names the BL-303 lane and the filter
  knobs.
- **No other changes:** the diff touches only the groovebox identity folder, its two
  specs, ADR 0002, and this ticket. `Artwork.tsx`, `deck.svg`, the content file, and
  every other tile are unchanged.
- **Commands:** `npm test` gave 551 passed and 2 skipped (the CLI-only
  `project-verification` spec). `npm run typecheck` and `npm run build` pass. `npx eslint
  src tests` is clean. `npm run lint` still reports errors only from the untracked
  `.claude/worktrees/` folder, as noted in ticket 07.

