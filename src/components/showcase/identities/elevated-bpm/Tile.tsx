import Link from "next/link";
import type { CSSProperties } from "react";
import TileMeta, { tilePaletteStyle } from "@/components/tiles/TileMeta";
import type { EnrichedProject } from "@/content/projects/enrichment";
import "./identity.css";

type GrooveboxTileProps = {
  project: EnrichedProject;
  index: number;
  displayClassName?: string;
};

const STEP_COUNT = 16;
const PAD_LABELS = ["KICK", "CLAP", "CH", "OH"] as const;

/**
 * elevated-bpm's chameleon tile: a groovebox faceplate (ADR 0002) —
 * step-sequencer LEDs, 909-style pads, and a small EB-01 hardware label.
 * The title lives in the shared TileMeta below the faceplate. Motion states
 * (ADR 0006) live in identity.css: ambient = slow LED pulse, crescendo = the
 * sequencer runs, static = frozen lit pattern under prefers-reduced-motion.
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

  return (
    <Link
      className={`chameleon-tile groovebox-tile${displayClassName ? ` ${displayClassName}` : ""}`}
      href={`/work/${project.slug}`}
      style={tilePaletteStyle(palette)}
    >
      <div className="groovebox-tile__faceplate" aria-hidden="true">
        <div className="groovebox-tile__screw" />
        <div className="groovebox-tile__screw groovebox-tile__screw--right" />
        <div className="groovebox-tile__topline">
          <span className="groovebox-tile__brand">EB-01 · GROOVEBOX</span>
          <span className="groovebox-tile__tempo" data-anim />
        </div>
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
                  "--step-color": steps[Math.floor(stepIndex / 4) % steps.length],
                  "--step-index": stepIndex,
                } as CSSProperties
              }
            >
              <span className="groovebox-tile__step-glow" data-anim />
            </li>
          ))}
        </ol>
        <ol className="groovebox-tile__pads">
          {PAD_LABELS.map((label) => (
            <li key={label} data-anim>
              {label}
            </li>
          ))}
        </ol>
      </div>
      <TileMeta project={project} index={index} classPrefix="groovebox-tile" />
    </Link>
  );
}
