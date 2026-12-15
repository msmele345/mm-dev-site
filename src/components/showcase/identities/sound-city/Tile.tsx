import Link from "next/link";
import type { CSSProperties } from "react";
import type { EnrichedProject } from "@/content/projects/enrichment";
import TileMeta, { tilePaletteStyle } from "@/components/tiles/TileMeta";
import "./identity.css";

const VIEWBOX_WIDTH = 480;
const VIEWBOX_HEIGHT = 300;
const FRONT_ROW_Y = 16;

const BEAMS = [
  {
    id: "outer-left",
    cx: 48,
    driftFrom: "13deg",
    driftTo: "9deg",
    convergeFrom: "11deg",
    duration: "18s",
    delay: "0s",
    wedge: "45,16 51,16 218,224 166,224",
    core: "47,16 49,16 198,212 188,212",
  },
  {
    id: "mid-left",
    cx: 120,
    driftFrom: "10deg",
    driftTo: "6deg",
    convergeFrom: "8deg",
    duration: "16s",
    delay: "-4s",
    wedge: "117,16 123,16 232,228 188,228",
    core: "119,16 121,16 216,216 206,216",
  },
  {
    id: "inner-left",
    cx: 192,
    driftFrom: "7deg",
    driftTo: "3deg",
    convergeFrom: "5deg",
    duration: "14s",
    delay: "-7s",
    wedge: "189,16 195,16 246,230 210,230",
    core: "191,16 193,16 232,218 222,218",
  },
  {
    id: "inner-right",
    cx: 288,
    driftFrom: "-7deg",
    driftTo: "-3deg",
    convergeFrom: "-5deg",
    duration: "14s",
    delay: "-3s",
    wedge: "285,16 291,16 250,230 214,230",
    core: "287,16 289,16 238,218 228,218",
  },
  {
    id: "mid-right",
    cx: 360,
    driftFrom: "-10deg",
    driftTo: "-6deg",
    convergeFrom: "-8deg",
    duration: "16s",
    delay: "-8s",
    wedge: "357,16 363,16 272,228 228,228",
    core: "359,16 361,16 254,216 244,216",
  },
  {
    id: "outer-right",
    cx: 432,
    driftFrom: "-13deg",
    driftTo: "-9deg",
    convergeFrom: "-11deg",
    duration: "18s",
    delay: "-5s",
    wedge: "429,16 435,16 294,224 242,224",
    core: "431,16 433,16 272,212 262,212",
  },
] as const;

const REAR_LENSES = [
  { x: 146, y: 97, r: 1.7, halo: 5 },
  { x: 193, y: 97, r: 1.7, halo: 5 },
  { x: 240, y: 97, r: 1.7, halo: 5 },
  { x: 287, y: 97, r: 1.7, halo: 5 },
  { x: 334, y: 97, r: 1.7, halo: 5 },
  { x: 176, y: 116, r: 1.3, halo: 3.6 },
  { x: 240, y: 116, r: 1.3, halo: 3.6 },
  { x: 304, y: 116, r: 1.3, halo: 3.6 },
] as const;

function viewBoxOrigin(x: number, y: number): string {
  const px = Number(((x / VIEWBOX_WIDTH) * 100).toFixed(2));
  const py = Number(((y / VIEWBOX_HEIGHT) * 100).toFixed(2));
  return `${px}% ${py}%`;
}

export default function SoundCityTile({
  project,
  index,
}: {
  project: EnrichedProject;
  index: number;
}) {
  const tile = project.tile;
  if (!tile) return null;

  return (
    <Link
      className="chameleon-tile sound-city-tile"
      href={`/work/${project.slug}`}
      style={tilePaletteStyle(tile.palette)}
    >
      <div className="sound-city-tile__poster" aria-hidden="true">
        <svg
          className="sound-city-tile__rig"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMin slice"
          focusable="false"
        >
          <defs>
            <radialGradient id="sc-tile-haze" cx="50%" cy="16%" r="70%">
              <stop offset="0%" className="sound-city-tile__stop-haze-hi" />
              <stop offset="52%" className="sound-city-tile__stop-haze-mid" />
              <stop offset="100%" className="sound-city-tile__stop-ground-clear" />
            </radialGradient>
            <radialGradient id="sc-tile-pool" cx="50%" cy="58%" r="42%">
              <stop offset="0%" className="sound-city-tile__stop-violet-hi" />
              <stop offset="52%" className="sound-city-tile__stop-violet-mid" />
              <stop offset="100%" className="sound-city-tile__stop-ground-clear" />
            </radialGradient>
            <linearGradient id="sc-tile-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="sound-city-tile__stop-violet-hi" />
              <stop offset="50%" className="sound-city-tile__stop-violet-mid" />
              <stop offset="100%" className="sound-city-tile__stop-violet-clear" />
            </linearGradient>
            <linearGradient id="sc-tile-beam-core" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="sound-city-tile__stop-cold-hi" />
              <stop offset="36%" className="sound-city-tile__stop-violet-mid" />
              <stop offset="100%" className="sound-city-tile__stop-violet-clear" />
            </linearGradient>
            <linearGradient id="sc-tile-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="sound-city-tile__stop-ground-clear" />
              <stop offset="30%" className="sound-city-tile__stop-ground-mid" />
              <stop offset="62%" className="sound-city-tile__stop-ground-deep" />
              <stop offset="100%" className="sound-city-tile__stop-ground-solid" />
            </linearGradient>
            <filter id="sc-tile-glow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
            <filter id="sc-tile-beam-blur" x="-30%" y="-10%" width="160%" height="130%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
          </defs>

          {/* Magenta haze layer filling the upper room */}
          <g className="sound-city-tile__haze" data-anim>
            <rect width="480" height="300" fill="url(#sc-tile-haze)" />
          </g>

          {/* Violet back-wall converge pool behind TONIGHT */}
          <g
            className="sound-city-tile__pool"
            style={{ transformOrigin: viewBoxOrigin(222, 178) }}
            data-anim
          >
            <ellipse
              cx="222"
              cy="178"
              rx="192"
              ry="62"
              fill="url(#sc-tile-pool)"
              filter="url(#sc-tile-beam-blur)"
            />
          </g>

          {/* Fixed one-point perspective truss ceiling (5 spines, 4 lateral rows) */}
          <g className="sound-city-tile__truss">
            {/* 5 longitudinal spines converging toward (240, 174) behind TONIGHT */}
            <g className="sound-city-tile__spines" fill="none">
              <line x1="-48" y1="16" x2="131" y2="114" strokeOpacity="0.3" strokeWidth="1.2" />
              <line x1="96" y1="16" x2="185" y2="114" strokeOpacity="0.24" strokeWidth="1.1" />
              <line x1="240" y1="16" x2="240" y2="114" strokeOpacity="0.22" strokeWidth="1.1" />
              <line x1="384" y1="16" x2="295" y2="114" strokeOpacity="0.24" strokeWidth="1.1" />
              <line x1="528" y1="16" x2="349" y2="114" strokeOpacity="0.3" strokeWidth="1.2" />
            </g>

            {/* Row 3 (farthest, fogged) */}
            <g opacity="0.44">
              <line x1="131" y1="111" x2="349" y2="111" className="sound-city-tile__chord" strokeWidth="0.9" />
              <line x1="131" y1="114" x2="349" y2="114" className="sound-city-tile__strip" strokeWidth="1.8" />
            </g>

            {/* Row 2 */}
            <g opacity="0.64">
              <line x1="96" y1="91" x2="384" y2="91" className="sound-city-tile__chord" strokeWidth="1" />
              <line x1="96" y1="95" x2="384" y2="95" className="sound-city-tile__strip" strokeWidth="2.2" />
            </g>

            {/* Row 1 (second hero row with lattice) */}
            <g opacity="0.84">
              <line x1="45" y1="61" x2="435" y2="61" className="sound-city-tile__chord" strokeWidth="1.2" />
              <path
                d="M45,67 L57,61 L69,67 L81,61 L93,67 L105,61 L117,67 L129,61 L141,67 L153,61 L165,67 L177,61 L189,67 L201,61 L213,67 L225,61 L237,67 L249,61 L261,67 L273,61 L285,67 L297,61 L309,67 L321,61 L333,67 L345,61 L357,67 L369,61 L381,67 L393,61 L405,67 L417,61 L429,67 L435,64"
                fill="none"
                className="sound-city-tile__lattice"
                strokeWidth="0.85"
              />
              <line
                x1="45"
                y1="67"
                x2="435"
                y2="67"
                className="sound-city-tile__strip"
                strokeWidth="4.2"
                filter="url(#sc-tile-glow)"
                opacity="0.72"
              />
              <line x1="45" y1="67" x2="435" y2="67" className="sound-city-tile__strip" strokeWidth="2.4" />
            </g>

            {/* Row 0 (front hero row overhanging viewport) */}
            <g>
              <line x1="-12" y1="7" x2="492" y2="7" className="sound-city-tile__chord" strokeWidth="1.4" />
              <path
                d="M0,16 L14,7 L28,16 L42,7 L56,16 L70,7 L84,16 L98,7 L112,16 L126,7 L140,16 L154,7 L168,16 L182,7 L196,16 L210,7 L224,16 L238,7 L252,16 L266,7 L280,16 L294,7 L308,16 L322,7 L336,16 L350,7 L364,16 L378,7 L392,16 L406,7 L420,16 L434,7 L448,16 L462,7 L476,16 L480,13"
                fill="none"
                className="sound-city-tile__lattice"
                strokeWidth="1"
              />
              <line
                x1="-12"
                y1="16"
                x2="492"
                y2="16"
                className="sound-city-tile__strip"
                strokeWidth="5.5"
                filter="url(#sc-tile-glow)"
                opacity="0.88"
              />
              <line x1="-12" y1="16" x2="492" y2="16" className="sound-city-tile__strip" strokeWidth="2.8" />
              <line x1="-12" y1="16" x2="492" y2="16" className="sound-city-tile__strip-core" strokeWidth="0.9" />
            </g>

            {/* Rear-row lenses glowing in the haze */}
            <g>
              {REAR_LENSES.map((lens) => (
                <g key={`${lens.x}-${lens.y}`}>
                  <circle cx={lens.x} cy={lens.y} r={lens.halo} className="sound-city-tile__lens-halo" />
                  <circle cx={lens.x} cy={lens.y} r={lens.r} className="sound-city-tile__lens-core" />
                </g>
              ))}
            </g>
          </g>

          {/* 6 moving-head beam wedges hanging from Row 0; 0deg is the converge pose */}
          <g className="sound-city-tile__beams">
            {BEAMS.map((beam) => (
              <g
                key={beam.id}
                className="sound-city-tile__beam"
                style={
                  {
                    transformOrigin: viewBoxOrigin(beam.cx, FRONT_ROW_Y),
                    "--beam-from": beam.driftFrom,
                    "--beam-to": beam.driftTo,
                    "--beam-converge-from": beam.convergeFrom,
                    "--beam-duration": beam.duration,
                    "--beam-delay": beam.delay,
                  } as CSSProperties
                }
                data-anim
              >
                <polygon
                  points={beam.wedge}
                  fill="url(#sc-tile-beam)"
                  filter="url(#sc-tile-beam-blur)"
                />
                <polygon points={beam.core} fill="url(#sc-tile-beam-core)" opacity="0.74" />
              </g>
            ))}
            {/* Fixed hero-head mount lenses on Row 0 */}
            {BEAMS.map((beam) => (
              <circle
                key={`${beam.id}-source`}
                cx={beam.cx}
                cy={FRONT_ROW_Y}
                r="2.4"
                className="sound-city-tile__head-source"
              />
            ))}
          </g>

          {/* Feathered dark floor protecting flyer typography contrast */}
          <rect x="0" y="132" width="480" height="168" fill="url(#sc-tile-floor)" />
        </svg>

        {/* Side battens pinned to the poster gutters so they remain visible from 320px to 1536px */}
        <div className="sound-city-tile__battens" data-anim>
          <span className="sound-city-tile__batten sound-city-tile__batten--left" />
          <span className="sound-city-tile__batten sound-city-tile__batten--right" />
        </div>

        <div className="sound-city-tile__grain" aria-hidden="true" />

        <div className="sound-city-tile__flyer">
          <p className="sound-city-tile__stamp">CHI / SOURCE VERIFIED</p>
          <p className="sound-city-tile__tonight">TONIGHT</p>
          <p className="sound-city-tile__lineup">
            HOUSE · TECHNO
            <br />
            AFTER DARK
          </p>
        </div>
      </div>
      <TileMeta project={project} index={index} classPrefix="sound-city-tile" />
    </Link>
  );
}
