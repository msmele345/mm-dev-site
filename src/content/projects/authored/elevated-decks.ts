import type { Project } from "../schema";

export const elevatedDecks = {
  title: "Elevated Decks",
  slug: "elevated-decks",
  pitch:
    "A two-deck techno DJ booth in your browser that teaches you to mix by ear, using the beats you made in Elevated BPM.",
  invitation: "Mix your beats",
  draft: false,
  tile: {
    motif: "two-deck DJ booth",
    displayFace: "Chakra Petch",
    palette: {
      ground: "#0c0d0f",
      panel: "#1a1c1f",
      ink: "#e8e4da",
      mute: "#8b8578",
      accent: "#2ee6ff",
    },
  },
  story: [
    {
      kind: "problem",
      heading: "Learning to DJ needs your own tracks — and your ears",
      body: "Learning to DJ needs a library of tracks to mix, which is why Elevated BPM left DJing out. Mainstream DJ software also leads with one-button Sync and lined-up waveforms, so beginners end up mixing by eye instead of learning to hear two kicks drift apart.",
    },
    {
      kind: "build",
      heading: "Two decks, one mixer, and lessons that listen",
      body: "Elevated Decks runs two independent decks in the browser, each playing Elevated BPM’s drum and synth engines live. Between them sits a two-channel mixer with three-band EQ (low, mid, and high) and kill switches, per-channel filters, echo and reverb effects whose tails keep ringing after a fader drops, a crossfader to blend between decks, and headphone previewing that works on ordinary headphones. Five starter tracks ship in the crate alongside any beats you bring over from Elevated BPM as files or share links, automatically arranged into Intro, Build, Peak, and Outro sections. Manual bar loops, two-handed keyboard controls, and optional lessons checked against what you actually play are built in. A Sync button exists for freeplay, but it never earns lesson credit. Everything saves in your browser with no account or backend.",
    },
    {
      kind: "result",
      heading: "Play, learn, and review a full set",
      body: "Seventeen lessons across three Arcs now take you from matching two tracks’ tempo by ear to looping and echo transitions, backed by a Practice Gym with three repeatable ear-training drills. You can record a mix straight to a stereo audio file, open Coach Replay for a review of your recorded mix with flagged transitions and timing notes, and send any track back to Elevated BPM as a link or bundle. The booth opens with two decks loaded and makes sound on the first click, fitting on a laptop screen and stacking cleanly on phones.",
    },
  ],
  screenshots: [
    {
      src: "/projects/elevated-decks/booth.svg",
      alt: "Elevated Decks ED-01 booth: Deck A in amber playing Hypnotic 909 at 128.00 BPM, the MX-02 two-channel mixer in the center with three-band EQ knobs, kill switches, level meters, Send FX strip, and crossfader, and Deck B in cyan playing Acid Runner pitched to 128.00 BPM across Intro, Build, Peak, and Outro sections.",
      caption: "The booth. Two decks, an MX-02 mixer, and song sections mapped out for each track.",
    },
    {
      src: "/projects/elevated-decks/lesson.svg",
      alt: "Hold the Phase lesson in the Techno Mixing arc: lesson card with Ear Mode active and a Phase locked 11/16 bars progress chip above Deck A and Deck B, where live pitched BPM readouts are masked as dashes and Deck B’s Nudge and Pitch controls are highlighted.",
      caption: "Hold the Phase in progress, with Ear Mode hiding live tempo readouts so you lock the kicks by ear.",
    },
    {
      src: "/projects/elevated-decks/replay.svg",
      alt: "Coach Replay review dialog showing a Set Summary Card (04:32 duration, 3 tracks, 2 transitions, 16 bars average overlap, 50% phase lock, 0 dual-low clashes), a timeline with amber and cyan track bands for Hypnotic 909, Acid Runner, and Warehouse Peak, and three Flagged Moments: Cleanest bass swap at 01:28, Phase drift at 02:56, and FX throw at 03:42.",
      caption: "Coach Replay breaks down a recorded mix with a summary card, timeline, and clickable moments to revisit.",
    },
  ],
  links: {
    demo: "https://elevated-decks-silk.vercel.app",
  },
  stack: ["Vite", "React", "TypeScript", "Tone.js", "IndexedDB"],
} as const satisfies Project;
