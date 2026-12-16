import Link from "next/link";
import TileMeta, { tilePaletteStyle } from "@/components/tiles/TileMeta";
import type { EnrichedProject } from "@/content/projects/enrichment";
import "./identity.css";

const PHRASE_SEGMENTS = [
  { label: "IN", x: 0, isPeak: false },
  { label: "BD", x: 26, isPeak: false },
  { label: "PK", x: 52, isPeak: true },
  { label: "OT", x: 78, isPeak: false },
] as const;

const METER_SLOTS = [0, 1, 2, 3, 4, 5, 6] as const;

function MeterSlotRects({ x, fill }: { x: number; fill?: string }) {
  return (
    <>
      {METER_SLOTS.map((slot) => (
        <rect
          key={slot}
          x={x}
          y={6 + slot * 11.5}
          width="6"
          height="8"
          rx="1"
          fill={fill}
        />
      ))}
    </>
  );
}

function StaticEqKnob({
  y,
  label,
  deck,
}: {
  y: number;
  label: string;
  deck: "a" | "b";
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <circle
        r="10"
        className={`elevated-decks-tile__knob-ring elevated-decks-tile__knob-ring--${deck}`}
      />
      <line
        x1="0"
        y1="0"
        x2="0"
        y2="-7.5"
        stroke="#e8e4da"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        y="19"
        textAnchor="middle"
        className="elevated-decks-tile__svg-mono"
        fill="#8b8578"
        fontSize="6.5"
      >
        {label}
      </text>
    </g>
  );
}

function DeckPanel({
  deck,
  x,
  code,
  track,
  pitch,
  playheadX,
}: {
  deck: "a" | "b";
  x: number;
  code: string;
  track: string;
  pitch: string;
  playheadX: number;
}) {
  const isA = deck === "a";
  const barGradId = isA ? "ed-tile-amber-bar" : "ed-tile-cyan-bar";

  return (
    <g transform={`translate(${x} 52)`}>
      <rect
        width="132"
        height="196"
        rx="7"
        fill="url(#ed-tile-steel)"
        stroke="#2e3236"
        strokeWidth="1"
      />
      <rect width="132" height="196" rx="7" fill="url(#ed-tile-brush)" />
      <rect x="1" y="1" width="130" height="3.5" rx="2" fill={`url(#${barGradId})`} />

      {/* Header: deck code + tiny green status LED (status only, never the accent) */}
      <text
        x={isA ? 10 : 122}
        y="21"
        textAnchor={isA ? "start" : "end"}
        className={`elevated-decks-tile__svg-mono elevated-decks-tile__accent--${deck}`}
        fontSize="9"
        fontWeight="600"
        letterSpacing="1.6"
      >
        {code}
      </text>
      <circle cx={isA ? 118 : 14} cy="17.5" r="2.2" className="elevated-decks-tile__status-led" />

      {/* Track & BPM readout well */}
      <rect x="10" y="29" width="112" height="34" rx="4" fill="#0d0f10" stroke="#26292d" />
      <text
        x="17"
        y="43"
        className="elevated-decks-tile__svg-display"
        fill="#e8e4da"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.8"
      >
        {track}
      </text>
      <text
        x="17"
        y="56"
        className={`elevated-decks-tile__svg-mono elevated-decks-tile__accent--${deck}`}
        fontSize="8.5"
      >
        128.00 BPM
      </text>
      <text
        x="115"
        y="56"
        textAnchor="end"
        className="elevated-decks-tile__svg-mono"
        fill="#8b8578"
        fontSize="7.5"
      >
        {pitch}
      </text>

      {/* Phrase map: Intro / Build / Peak / Outro */}
      <g transform="translate(10 71)">
        <rect width="112" height="34" rx="4" fill="#0d0f10" stroke="#26292d" />
        {PHRASE_SEGMENTS.map((seg) => (
          <g key={seg.label} transform={`translate(${5 + seg.x} 6)`}>
            <text
              x="11"
              y="7"
              textAnchor="middle"
              className={
                seg.isPeak
                  ? `elevated-decks-tile__svg-mono elevated-decks-tile__accent--${deck}`
                  : "elevated-decks-tile__svg-mono"
              }
              fill={seg.isPeak ? undefined : "#7b766b"}
              fontSize="6.5"
              fontWeight={seg.isPeak && !isA ? "600" : "400"}
            >
              {seg.label}
            </text>
            <rect
              y="11"
              width="22"
              height="11"
              rx="1.5"
              className={
                isA && seg.isPeak
                  ? "elevated-decks-tile__peak-a"
                  : "elevated-decks-tile__phrase-slot"
              }
            />
          </g>
        ))}

        {/* Deck B illuminated Peak overlay (brightens as Deck B enters Peak) */}
        {!isA ? (
          <rect
            className="elevated-decks-tile__peak-b"
            data-anim
            x="57"
            y="17"
            width="22"
            height="11"
            rx="1.5"
          />
        ) : null}

        {/* Creeping phrase playhead */}
        <g transform={`translate(${playheadX} 15)`}>
          <rect
            className={`elevated-decks-tile__playhead-${deck} elevated-decks-tile__accent--${deck}`}
            data-anim
            x="0"
            y="0"
            width="2.5"
            height="15"
            rx="1"
          />
        </g>
      </g>

      {/* Jog / platter ring + synchronized beat-phase marker */}
      <g transform="translate(66 149)">
        <circle r="34" fill="#101215" stroke="#2a2e34" strokeWidth="1.2" />
        <circle
          r="27"
          className={`elevated-decks-tile__platter-dash elevated-decks-tile__platter-dash--${deck}`}
        />
        <circle r="18" fill="#15181c" stroke="#2e3236" strokeWidth="1" />
        <circle
          className={`elevated-decks-tile__beat-ring elevated-decks-tile__beat-ring--${deck}`}
          data-anim
          r="13"
        />
        <circle r="4.5" className={`elevated-decks-tile__accent--${deck}`} opacity="0.94" />
      </g>
    </g>
  );
}

/**
 * elevated-decks' chameleon tile: a miniature brushed-steel two-deck DJ booth
 * (DK-A amber, MX-02 mixer, DK-B cyan) inside a dark club room (ADR 0002).
 * Motion states (ADR 0006) live in identity.css:
 * - ambient: slow phrase playheads, breathing level meters, faint room glow
 * - crescendo: crossfader glides A -> B, bass swap (A low drops, B low opens),
 *   in-phase beat markers pulse together, room light shifts amber -> cyan
 * - static (prefers-reduced-motion): composed mid-transition booth with both
 *   decks lit, crossfader just past centre, and Deck B entering its Peak.
 */
export default function ElevatedDecksTile({
  project,
  index,
  displayClassName,
}: {
  project: EnrichedProject;
  index: number;
  displayClassName?: string;
}) {
  const tile = project.tile;
  if (!tile) return null;

  return (
    <Link
      className={`chameleon-tile elevated-decks-tile${displayClassName ? ` ${displayClassName}` : ""}`}
      href={`/work/${project.slug}`}
      style={tilePaletteStyle(tile.palette)}
    >
      <div className="elevated-decks-tile__stage" aria-hidden="true">
        <svg
          className="elevated-decks-tile__booth-svg"
          viewBox="0 0 460 272"
          role="presentation"
          focusable="false"
        >
          <defs>
            {/* Room club lights in the margins (shift amber -> cyan on crescendo) */}
            <radialGradient id="ed-tile-room-amber" cx="12%" cy="48%" r="54%">
              <stop offset="0%" className="elevated-decks-tile__stop-amber-hi" />
              <stop offset="52%" className="elevated-decks-tile__stop-amber-mid" />
              <stop offset="100%" stopColor="#0c0d0f" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="ed-tile-room-cyan" cx="88%" cy="48%" r="56%">
              <stop offset="0%" className="elevated-decks-tile__stop-cyan-hi" />
              <stop offset="54%" className="elevated-decks-tile__stop-cyan-mid" />
              <stop offset="100%" stopColor="#0c0d0f" stopOpacity="0" />
            </radialGradient>

            {/* Brushed steel chassis gradients */}
            <linearGradient id="ed-tile-steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#25292e" />
              <stop offset="18%" stopColor="#1b1e22" />
              <stop offset="100%" stopColor="#121417" />
            </linearGradient>
            <linearGradient id="ed-tile-mixer-steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#202328" />
              <stop offset="35%" stopColor="#17191d" />
              <stop offset="100%" stopColor="#101215" />
            </linearGradient>
            <linearGradient id="ed-tile-cap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#43484f" />
              <stop offset="50%" stopColor="#2d3136" />
              <stop offset="100%" stopColor="#1d2024" />
            </linearGradient>
            <linearGradient id="ed-tile-amber-bar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" className="elevated-decks-tile__stop-amber-bar-hi" />
              <stop offset="100%" className="elevated-decks-tile__stop-amber-bar-lo" />
            </linearGradient>
            <linearGradient id="ed-tile-cyan-bar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" className="elevated-decks-tile__stop-cyan-bar-lo" />
              <stop offset="100%" className="elevated-decks-tile__stop-cyan-bar-hi" />
            </linearGradient>
            <linearGradient id="ed-tile-meter-a-grad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" className="elevated-decks-tile__stop-amber-solid" />
              <stop offset="72%" className="elevated-decks-tile__stop-amber-solid" />
              <stop offset="100%" stopColor="#ffbe3b" />
            </linearGradient>
            <linearGradient id="ed-tile-meter-b-grad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" className="elevated-decks-tile__stop-cyan-solid" />
              <stop offset="72%" className="elevated-decks-tile__stop-cyan-solid" />
              <stop offset="100%" stopColor="#8ef2ff" />
            </linearGradient>
            <pattern id="ed-tile-brush" width="6" height="3" patternUnits="userSpaceOnUse">
              <line
                x1="0"
                y1="1"
                x2="6"
                y2="1"
                stroke="#ffffff"
                strokeOpacity="0.025"
                strokeWidth="1"
              />
            </pattern>
            <clipPath id="ed-tile-meter-slots-a">
              <MeterSlotRects x={2.5} />
            </clipPath>
            <clipPath id="ed-tile-meter-slots-b">
              <MeterSlotRects x={19.5} />
            </clipPath>
            <clipPath id="ed-tile-frame-clip">
              <rect width="460" height="272" rx="10" />
            </clipPath>
          </defs>

          <g clipPath="url(#ed-tile-frame-clip)">
            {/* Dark club ground & margin club lights */}
            <rect width="460" height="272" fill="#0c0d0f" />
            <g className="elevated-decks-tile__room-amber" data-anim>
              <rect width="460" height="272" fill="url(#ed-tile-room-amber)" />
            </g>
            <g className="elevated-decks-tile__room-cyan" data-anim>
              <rect width="460" height="272" fill="url(#ed-tile-room-cyan)" />
            </g>

            {/* Booth outer bezel & top status rail */}
            <rect
              x="14"
              y="14"
              width="432"
              height="244"
              rx="10"
              fill="#111316"
              stroke="#2a2e33"
              strokeWidth="1"
            />
            <g transform="translate(24 22)">
              <rect
                width="412"
                height="22"
                rx="4"
                fill="#16181c"
                stroke="#26292d"
                strokeWidth="0.9"
              />
              <circle cx="12" cy="11" r="2.4" className="elevated-decks-tile__status-led" />
              <text
                x="22"
                y="14.5"
                className="elevated-decks-tile__svg-mono"
                fill="#e8e4da"
                fontSize="8.5"
                fontWeight="600"
                letterSpacing="1.4"
              >
                ED-01
              </text>
              <text
                x="206"
                y="14.5"
                textAnchor="middle"
                className="elevated-decks-tile__svg-mono"
                fill="#8b8578"
                fontSize="7.5"
                letterSpacing="1.8"
              >
                TWO-DECK BOOTH
              </text>
              <g transform="translate(362 11)">
                <circle cx="0" cy="0" r="2.2" className="elevated-decks-tile__accent--a" opacity="0.85" />
                <line x1="6" y1="0" x2="24" y2="0" stroke="#363b42" strokeWidth="1" />
                <circle cx="30" cy="0" r="2.2" className="elevated-decks-tile__accent--b" opacity="0.9" />
              </g>
            </g>

            {/* Deck A (amber) */}
            <DeckPanel
              deck="a"
              x={24}
              code="DK-A"
              track="HYPNOTIC 909"
              pitch="0.0%"
              playheadX={56}
            />

            {/* ==================== MIXER (MX-02 · Center) ==================== */}
            <g transform="translate(164 52)">
              <rect
                width="132"
                height="196"
                rx="7"
                fill="url(#ed-tile-mixer-steel)"
                stroke="#30353b"
                strokeWidth="1"
              />
              <rect width="132" height="196" rx="7" fill="url(#ed-tile-brush)" />
              <text
                x="66"
                y="21"
                textAnchor="middle"
                className="elevated-decks-tile__svg-mono"
                fill="#e8e4da"
                fontSize="9"
                fontWeight="600"
                letterSpacing="1.8"
              >
                MX-02
              </text>
              <line x1="12" y1="27" x2="120" y2="27" stroke="#26292d" strokeWidth="0.9" />

              {/* CH A 3-band EQ column (amber) */}
              <g transform="translate(26 44)">
                <StaticEqKnob y={0} label="HI" deck="a" />
                <StaticEqKnob y={36} label="MID" deck="a" />
                <g transform="translate(0 72)">
                  <circle
                    r="10.5"
                    className="elevated-decks-tile__knob-ring elevated-decks-tile__knob-ring--a"
                  />
                  <circle
                    className="elevated-decks-tile__low-a-cut"
                    data-anim
                    r="12"
                    fill="none"
                    stroke="#ff5b4d"
                    strokeWidth="1.5"
                  />
                  <g className="elevated-decks-tile__low-a-needle" data-anim>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-7.5"
                      className="elevated-decks-tile__stroke--a"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    y="19"
                    textAnchor="middle"
                    className="elevated-decks-tile__svg-mono elevated-decks-tile__accent--a"
                    fontSize="6.5"
                    fontWeight="600"
                  >
                    LO
                  </text>
                </g>
              </g>

              {/* Center dual-channel LED level meters (CH A amber | CH B cyan) */}
              <g transform="translate(52 38)">
                <rect x="0" y="0" width="11" height="90" rx="2.5" fill="#0b0c0e" stroke="#26292d" />
                <rect x="17" y="0" width="11" height="90" rx="2.5" fill="#0b0c0e" stroke="#26292d" />
                <MeterSlotRects x={2.5} fill="#1b1e22" />
                <MeterSlotRects x={19.5} fill="#1b1e22" />

                <g clipPath="url(#ed-tile-meter-slots-a)">
                  <g transform="translate(2.5 84)">
                    <rect
                      className="elevated-decks-tile__meter-a"
                      data-anim
                      x="0"
                      y="-78"
                      width="6"
                      height="78"
                      fill="url(#ed-tile-meter-a-grad)"
                    />
                  </g>
                </g>

                <g clipPath="url(#ed-tile-meter-slots-b)">
                  <g transform="translate(19.5 84)">
                    <rect
                      className="elevated-decks-tile__meter-b"
                      data-anim
                      x="0"
                      y="-78"
                      width="6"
                      height="78"
                      fill="url(#ed-tile-meter-b-grad)"
                    />
                  </g>
                </g>
              </g>

              {/* CH B 3-band EQ column (cyan) */}
              <g transform="translate(106 44)">
                <StaticEqKnob y={0} label="HI" deck="b" />
                <StaticEqKnob y={36} label="MID" deck="b" />
                <g transform="translate(0 72)">
                  <circle
                    r="10.5"
                    className="elevated-decks-tile__knob-ring elevated-decks-tile__knob-ring--b"
                  />
                  <circle
                    className="elevated-decks-tile__low-b-open elevated-decks-tile__stroke--b"
                    data-anim
                    r="12"
                    fill="none"
                    strokeWidth="1.5"
                  />
                  <g className="elevated-decks-tile__low-b-needle" data-anim>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-7.5"
                      className="elevated-decks-tile__stroke--b"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>
                  <text
                    y="19"
                    textAnchor="middle"
                    className="elevated-decks-tile__svg-mono elevated-decks-tile__accent--b"
                    fontSize="6.5"
                    fontWeight="600"
                  >
                    LO
                  </text>
                </g>
              </g>

              {/* Horizontal Crossfader bay (A -> B transition) */}
              <g transform="translate(10 146)">
                <rect width="112" height="38" rx="5" fill="#0d0f10" stroke="#26292d" />
                <text
                  x="11"
                  y="23"
                  className="elevated-decks-tile__svg-mono elevated-decks-tile__accent--a"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  A
                </text>
                <text
                  x="101"
                  y="23"
                  textAnchor="end"
                  className="elevated-decks-tile__svg-mono elevated-decks-tile__accent--b"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  B
                </text>
                <rect
                  x="22"
                  y="17"
                  width="68"
                  height="4.5"
                  rx="2.25"
                  fill="#181b1f"
                  stroke="#2a2e34"
                  strokeWidth="0.7"
                />
                <line
                  x1="56"
                  y1="10"
                  x2="56"
                  y2="28"
                  stroke="#8b8578"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <g transform="translate(56 19)">
                  <g className="elevated-decks-tile__xfader-cap" data-anim>
                    <rect
                      x="-8"
                      y="-11"
                      width="16"
                      height="22"
                      rx="2.5"
                      fill="url(#ed-tile-cap)"
                      stroke="#b8b2a4"
                      strokeWidth="0.9"
                    />
                    <line x1="0" y1="-8" x2="0" y2="8" stroke="#e8e4da" strokeWidth="1.6" />
                  </g>
                </g>
              </g>
            </g>

            {/* Deck B (cyan) */}
            <DeckPanel
              deck="b"
              x={304}
              code="DK-B"
              track="ACID RUNNER"
              pitch="-1.5%"
              playheadX={34}
            />
          </g>
        </svg>
      </div>

      <TileMeta project={project} index={index} classPrefix="elevated-decks-tile" />
    </Link>
  );
}
