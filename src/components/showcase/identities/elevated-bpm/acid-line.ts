/**
 * The groovebox tile's BL-303 bass lane and knob settings. Source:
 * elevated-bpm `learning/field-guide/04-acid-accent-slide-env-mod.md`, "A
 * worked acid line": twelve notes on three pitches, three accents, and two
 * slides that glide into the next note. Knob positions are the field guide's
 * suggested Env Mod and Resonance, with Cutoff and Decay at the deck's
 * defaults (`src/model/bass.ts`).
 */

export type AcidPitch = "C2" | "Eb2" | "C3";

export type AcidStep = {
  pitch: AcidPitch | null;
  accent: boolean;
  slide: boolean;
};

/** Low to high, so a pitch's index is its height on the lane. */
export const ACID_PITCHES: readonly AcidPitch[] = ["C2", "Eb2", "C3"];

const step = (pitch: AcidPitch | null, flags: "" | "accent" | "slide" | "accent slide" = ""): AcidStep => ({
  pitch,
  accent: flags.includes("accent"),
  slide: flags.includes("slide"),
});

export const ACID_LINE: readonly AcidStep[] = [
  step("C2"),
  step("C2"),
  step(null),
  step("C3", "accent"),
  step("C2"),
  step("Eb2", "slide"),
  step("C2"),
  step(null),
  step("C2"),
  step("C2", "accent"),
  step(null),
  step("C3", "accent slide"),
  step("C2"),
  step(null),
  step("Eb2"),
  step("C2"),
];

/** The deck's default tempo (`src/model/transport.ts`). */
export const DECK_BPM = 130;

export type AcidKnob = {
  id: "cutoff" | "res" | "decay" | "env-mod";
  label: string;
  /** Position along the knob's travel, 0–1. */
  position: number;
};

export const ACID_KNOBS: readonly AcidKnob[] = [
  // 900 Hz on the 120 Hz–12 kHz log taper.
  { id: "cutoff", label: "CUTOFF", position: Math.log(900 / 120) / Math.log(12_000 / 120) },
  // About 12 Q on 0.5–18 Q.
  { id: "res", label: "RES", position: (12 - 0.5) / (18 - 0.5) },
  // 0.22 s on 0.05–0.8 s.
  { id: "decay", label: "DECAY", position: (0.22 - 0.05) / (0.8 - 0.05) },
  // About 50%.
  { id: "env-mod", label: "ENV MOD", position: 0.5 },
];
