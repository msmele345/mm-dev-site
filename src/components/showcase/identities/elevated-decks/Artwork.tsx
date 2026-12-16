import "./identity.css";

const CASE_PHRASES = [
  { label: "INTRO", x: 0, isPeak: false },
  { label: "BUILD", x: 40, isPeak: false },
  { label: "PEAK", x: 80, isPeak: true },
  { label: "OUTRO", x: 120, isPeak: false },
] as const;

const CASE_METER_SLOTS = [0, 1, 2, 3, 4, 5, 6] as const;

function CaseDeckPanel({
  deck,
  x,
  heading,
  track,
  pitch,
  playheadX,
}: {
  deck: "a" | "b";
  x: number;
  heading: string;
  track: string;
  pitch: string;
  playheadX: number;
}) {
  const isA = deck === "a";
  const color = isA ? "#ff9d2e" : "#2ee6ff";

  return (
    <g transform={`translate(${x} 48)`}>
      <rect width="194" height="184" rx="8" fill="url(#ed-case-steel)" stroke="#2e3236" />
      <rect x="1" y="1" width="192" height="3.5" rx="2" fill={color} opacity={isA ? "0.82" : "0.9"} />

      <text
        x={isA ? 14 : 180}
        y="22"
        textAnchor={isA ? "start" : "end"}
        className="elevated-decks-case__mono"
        fill={color}
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.8"
      >
        {heading}
      </text>
      <circle cx={isA ? 178 : 16} cy="18.5" r="2.5" fill="#4dff6a" />

      <rect x="14" y="30" width="166" height="36" rx="4" fill="#0d0f10" stroke="#26292d" />
      <text
        x="22"
        y="45"
        className="elevated-decks-case__display"
        fill="#e8e4da"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="1"
      >
        {track}
      </text>
      <text x="22" y="59" className="elevated-decks-case__mono" fill={color} fontSize="9">
        128.00 BPM
      </text>
      <text
        x="172"
        y="59"
        textAnchor="end"
        className="elevated-decks-case__mono"
        fill="#8b8578"
        fontSize="8.5"
      >
        {pitch}
      </text>

      {/* Phrase Map */}
      <g transform="translate(14 74)">
        <rect width="166" height="38" rx="4" fill="#0d0f10" stroke="#26292d" />
        {CASE_PHRASES.map((seg) => (
          <g key={seg.label} transform={`translate(${5 + seg.x} 6)`}>
            <text
              x="18"
              y="8"
              textAnchor="middle"
              className="elevated-decks-case__mono"
              fill={seg.isPeak ? color : "#7b766b"}
              fontSize="7"
              fontWeight={seg.isPeak && !isA ? "600" : "400"}
            >
              {seg.label}
            </text>
            <rect
              y="13"
              width="36"
              height="12"
              rx="2"
              fill={seg.isPeak ? color : "#22252a"}
              fillOpacity={seg.isPeak ? (isA ? "0.26" : "0.32") : "1"}
              stroke={seg.isPeak ? color : "#2d3137"}
              strokeWidth={seg.isPeak && !isA ? "0.9" : "0.8"}
            />
          </g>
        ))}
        <rect x={playheadX} y="17" width="3" height="16" rx="1" fill={color} />
      </g>

      {/* Platter ring */}
      <g transform="translate(97 146)">
        <circle r="27" fill="#101215" stroke="#2a2e34" strokeWidth="1.2" />
        <circle
          r="21"
          fill="none"
          stroke={color}
          strokeOpacity={isA ? "0.34" : "0.4"}
          strokeWidth="1.2"
          strokeDasharray="9 5"
        />
        <circle
          r="11"
          fill="none"
          stroke={color}
          strokeOpacity={isA ? "0.8" : "1"}
          strokeWidth="1.8"
        />
        <circle r="4" fill={color} />
      </g>
    </g>
  );
}

function CaseEqColumn({
  deck,
  x,
}: {
  deck: "a" | "b";
  x: number;
}) {
  const isA = deck === "a";
  const color = isA ? "#ff9d2e" : "#2ee6ff";
  const labelX = isA ? 19 : -19;
  const anchor = isA ? "start" : "end";

  return (
    <g transform={`translate(${x} 47)`}>
      {["HI", "MID"].map((band, idx) => (
        <g key={band} transform={`translate(0 ${idx * 30})`}>
          <circle r="10" fill="#22252a" stroke={color} strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="0" y1="0" x2="0" y2="-7.5" stroke="#e8e4da" strokeWidth="1.6" strokeLinecap="round" />
          <text x={labelX} y="3" textAnchor={anchor} className="elevated-decks-case__mono" fill="#8b8578" fontSize="7.5">
            {band}
          </text>
        </g>
      ))}
      <g transform="translate(0 60)">
        <circle
          r={isA ? 10 : 10.5}
          fill="#22252a"
          stroke={isA ? "#ff5b4d" : color}
          strokeOpacity={isA ? "0.85" : "1"}
          strokeWidth={isA ? "1.4" : "1.5"}
        />
        <line
          x1="0"
          y1="0"
          x2={isA ? -6.8 : 0}
          y2={isA ? 3.2 : -7.5}
          stroke={color}
          strokeWidth={isA ? "1.7" : "1.8"}
          strokeLinecap="round"
        />
        <text x={labelX} y="3" textAnchor={anchor} className="elevated-decks-case__mono" fill={color} fontSize="7.5" fontWeight="600">
          LO
        </text>
      </g>
    </g>
  );
}

function CaseMeterBar({
  x,
  litCount,
  color,
  peakColor,
}: {
  x: number;
  litCount: number;
  color: string;
  peakColor: string;
}) {
  return (
    <>
      {CASE_METER_SLOTS.map((slot) => (
        <rect
          key={slot}
          x={x}
          y={72 - slot * 11}
          width="7"
          height="7.5"
          rx="1"
          fill={slot < litCount ? (slot >= 5 ? peakColor : color) : "#1b1e22"}
        />
      ))}
    </>
  );
}

/**
 * elevated-decks' static case-study hero artwork: a composed mid-transition
 * brushed-steel two-deck DJ booth (DK-A amber, MX-02 mixer, DK-B cyan) with
 * the crossfader just past centre and Deck B entering its Peak.
 * No motion on long-form prose.
 */
export default function ElevatedDecksArtwork() {
  return (
    <div className="case-motif case-motif--elevated-decks" aria-hidden="true">
      <svg
        className="elevated-decks-case__svg"
        viewBox="0 0 640 248"
        role="presentation"
        focusable="false"
      >
        <defs>
          <radialGradient id="ed-case-amber" cx="10%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#ff9d2e" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0c0d0f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ed-case-cyan" cx="90%" cy="50%" r="52%">
            <stop offset="0%" stopColor="#2ee6ff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#0c0d0f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ed-case-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#24282d" />
            <stop offset="18%" stopColor="#1a1c1f" />
            <stop offset="100%" stopColor="#121417" />
          </linearGradient>
          <linearGradient id="ed-case-cap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#43484f" />
            <stop offset="50%" stopColor="#2d3136" />
            <stop offset="100%" stopColor="#1d2024" />
          </linearGradient>
          <clipPath id="ed-case-clip">
            <rect width="640" height="248" rx="8" />
          </clipPath>
        </defs>

        <g clipPath="url(#ed-case-clip)">
          <rect width="640" height="248" fill="#0c0d0f" />
          <rect width="640" height="248" fill="url(#ed-case-amber)" />
          <rect width="640" height="248" fill="url(#ed-case-cyan)" />

          {/* Header bar */}
          <g transform="translate(16 14)">
            <rect width="608" height="26" rx="5" fill="#16181c" stroke="#26292d" />
            <circle cx="14" cy="13" r="2.8" fill="#4dff6a" />
            <text
              x="25"
              y="16.5"
              className="elevated-decks-case__mono"
              fill="#e8e4da"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="1.6"
            >
              ED-01
            </text>
            <text
              x="82"
              y="16.5"
              className="elevated-decks-case__mono"
              fill="#8b8578"
              fontSize="8.5"
              letterSpacing="1.6"
            >
              MID-TRANSITION · BASS SWAP
            </text>
            <text
              x="594"
              y="16.5"
              textAnchor="end"
              className="elevated-decks-case__mono"
              fill="#2ee6ff"
              fontSize="8.5"
              letterSpacing="1.2"
            >
              128.00 BPM · LOCKED
            </text>
          </g>

          <CaseDeckPanel
            deck="a"
            x={16}
            heading="DK-A · AMBER"
            track="HYPNOTIC 909"
            pitch="+0.00%"
            playheadX={112}
          />

          {/* ==================== MIXER (MX-02 · Center) ==================== */}
          <g transform="translate(220 48)">
            <rect width="200" height="184" rx="8" fill="url(#ed-case-steel)" stroke="#30353b" />
            <text
              x="100"
              y="22"
              textAnchor="middle"
              className="elevated-decks-case__mono"
              fill="#e8e4da"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="2"
            >
              MX-02 MIXER
            </text>
            <line x1="14" y1="29" x2="186" y2="29" stroke="#26292d" />

            <CaseEqColumn deck="a" x={36} />

            {/* Center LED level meters */}
            <g transform="translate(84 37)">
              <rect width="12" height="84" rx="2.5" fill="#0b0c0e" stroke="#26292d" />
              <rect x="20" width="12" height="84" rx="2.5" fill="#0b0c0e" stroke="#26292d" />
              <CaseMeterBar x={2.5} litCount={4} color="#ff9d2e" peakColor="#ffbe3b" />
              <CaseMeterBar x={22.5} litCount={6} color="#2ee6ff" peakColor="#8ef2ff" />
            </g>

            <CaseEqColumn deck="b" x={164} />

            {/* Crossfader just past centre toward B */}
            <g transform="translate(14 132)">
              <rect width="172" height="38" rx="5" fill="#0d0f10" stroke="#26292d" />
              <text x="14" y="23" className="elevated-decks-case__mono" fill="#ff9d2e" fontSize="9.5" fontWeight="600">
                A
              </text>
              <text x="158" y="23" textAnchor="end" className="elevated-decks-case__mono" fill="#2ee6ff" fontSize="9.5" fontWeight="600">
                B
              </text>
              <rect x="28" y="17" width="116" height="4.5" rx="2.25" fill="#181b1f" stroke="#2a2e34" />
              <line x1="86" y1="9" x2="86" y2="29" stroke="#8b8578" strokeOpacity="0.55" strokeWidth="1" />
              <rect x="92" y="8" width="18" height="22" rx="2.5" fill="url(#ed-case-cap)" stroke="#2ee6ff" strokeOpacity="0.85" />
              <line x1="101" y1="11" x2="101" y2="27" stroke="#e8e4da" strokeWidth="1.6" />
            </g>
          </g>

          <CaseDeckPanel
            deck="b"
            x={430}
            heading="CYAN · DK-B"
            track="ACID RUNNER"
            pitch="-1.54%"
            playheadX={89}
          />
        </g>
      </svg>
    </div>
  );
}
