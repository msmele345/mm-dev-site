import Link from "next/link";
import type { CSSProperties } from "react";
import TileMeta, { tilePaletteStyle } from "@/components/tiles/TileMeta";
import type { EnrichedProject } from "@/content/projects/enrichment";
import { ACID_KNOBS, ACID_LINE, ACID_PITCHES, DECK_BPM } from "./acid-line";
import "./identity.css";

type GrooveboxTileProps = {
  project: EnrichedProject;
  index: number;
  displayClassName?: string;
};

const STEP_COUNT = 16;
const PAD_LABELS = ["KICK", "CLAP", "CH", "OH"] as const;

/** Bar positions on the lane: a pitch's row, counted from the top. */
const laneRow = (pitch: (typeof ACID_PITCHES)[number]) =>
  ACID_PITCHES.length - ACID_PITCHES.indexOf(pitch);

/**
 * elevated-bpm's chameleon tile: the deck in miniature (ADR 0002) — drum
 * step LEDs on top, the BL-303 acid line with its accents and slides in the
 * middle, 909-style pads and the filter knobs on the bottom strip. Everything
 * on the faceplate is a drawing, not a control: the tile is one link. The
 * title lives in the shared TileMeta below the faceplate. Motion states
 * (ADR 0006) live in identity.css: ambient = beat LEDs breathe and the cutoff
 * drifts, crescendo = one playhead runs the bar at the deck's tempo while the
 * filter sweeps, static = playhead parked on the accented C3.
 */
export default function GrooveboxTile({
  project,
  index,
  displayClassName,
}: GrooveboxTileProps) {
  const tile = project.tile;
  if (!tile) return null;

  const palette = tile.palette;
  const steps = palette.steps ?? [
    palette.accent,
    palette.accent,
    palette.accent,
    palette.ink,
  ];

  const quadColor = (stepIndex: number) =>
    steps[Math.floor(stepIndex / 4) % steps.length];

  return (
    <Link
      className={`chameleon-tile groovebox-tile${displayClassName ? ` ${displayClassName}` : ""}`}
      href={`/work/${project.slug}`}
      style={
        {
          ...tilePaletteStyle(palette),
          "--groove-readout": steps[1] ?? palette.accent,
        } as CSSProperties
      }
    >
      <div className="groovebox-tile__faceplate" aria-hidden="true">
        <div className="groovebox-tile__screw" />
        <div className="groovebox-tile__screw groovebox-tile__screw--right" />
        <div className="groovebox-tile__topline">
          <span className="groovebox-tile__brand">EB-01 · GROOVEBOX</span>
          <span className="groovebox-tile__clock">
            <span className="groovebox-tile__readout">{DECK_BPM}</span>
            <span className="groovebox-tile__tempo" data-anim />
          </span>
        </div>
        <div className="groovebox-tile__sequencer">
          <ol className="groovebox-tile__steps">
            {Array.from({ length: STEP_COUNT }, (_, stepIndex) => (
              <li
                key={stepIndex}
                className="groovebox-tile__step"
                data-lit={
                  stepIndex % 4 === 0 || stepIndex === 13 ? "true" : "false"
                }
                style={
                  {
                    "--step-color": quadColor(stepIndex),
                    "--step-index": stepIndex,
                  } as CSSProperties
                }
              >
                <span className="groovebox-tile__step-glow" data-anim />
              </li>
            ))}
          </ol>
          <div className="groovebox-tile__lane">
            <span className="groovebox-tile__lane-label">BL-303</span>
            <div className="groovebox-tile__lane-body">
              <ol className="groovebox-tile__lane-grid">
                {ACID_LINE.map((note, stepIndex) => (
                  <li key={stepIndex} className="groovebox-tile__lane-step">
                    {note.pitch ? (
                      <span
                        className="groovebox-tile__note"
                        data-step={stepIndex + 1}
                        data-pitch={note.pitch}
                        data-accent={note.accent ? "true" : "false"}
                        data-anim={note.accent ? "" : undefined}
                        style={
                          {
                            "--row": laneRow(note.pitch),
                            "--step-color": quadColor(stepIndex),
                            "--step-index": stepIndex,
                          } as CSSProperties
                        }
                      />
                    ) : (
                      <span className="groovebox-tile__rest" />
                    )}
                  </li>
                ))}
              </ol>
              <svg
                className="groovebox-tile__ties"
                viewBox={`0 0 ${STEP_COUNT} ${ACID_PITCHES.length}`}
                preserveAspectRatio="none"
              >
                {ACID_LINE.map((note, stepIndex) => {
                  const next = ACID_LINE[stepIndex + 1];
                  if (!note.pitch || !note.slide || !next?.pitch) return null;
                  const y = (pitch: typeof note.pitch) => laneRow(pitch!) - 0.5;
                  return (
                    <line
                      key={stepIndex}
                      className="groovebox-tile__tie"
                      data-from={stepIndex + 1}
                      data-anim=""
                      x1={stepIndex + 0.85}
                      y1={y(note.pitch)}
                      x2={stepIndex + 1.15}
                      y2={y(next.pitch)}
                      vectorEffect="non-scaling-stroke"
                      style={{ "--step-index": stepIndex } as CSSProperties}
                    />
                  );
                })}
              </svg>
            </div>
          </div>
          <span className="groovebox-tile__playhead" data-anim />
        </div>
        <div className="groovebox-tile__strip">
          <ol className="groovebox-tile__pads">
            {PAD_LABELS.map((label) => (
              <li key={label} data-anim>
                {label}
              </li>
            ))}
          </ol>
          <ol className="groovebox-tile__knobs">
            {ACID_KNOBS.map((knob) => (
              <li
                key={knob.id}
                className={`groovebox-tile__knob groovebox-tile__knob--${knob.id}`}
                style={
                  {
                    "--knob-angle": `${Math.round(-135 + knob.position * 270)}deg`,
                  } as CSSProperties
                }
              >
                <span className="groovebox-tile__dial">
                  <span className="groovebox-tile__pointer" data-anim />
                </span>
                <span className="groovebox-tile__knob-label">{knob.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <TileMeta project={project} index={index} classPrefix="groovebox-tile" />
    </Link>
  );
}
