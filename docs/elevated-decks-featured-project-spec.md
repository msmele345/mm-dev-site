# Elevated Decks — Featured Project Spec

Status: ready-for-agent
Amended: [Sound City and Elevated Decks refresh spec](sound-city-and-elevated-decks-refresh-spec.md#elevated-decks--amendments-to-the-2026-12-05-spec) (2026-12-14) replaces the publication gate, the "describe `main`" rule, the result story, the plates, and the wall step. Where the two disagree, the amendment wins.
Distribution: local Markdown
Scope: onboarding elevated-decks as a featured project, placed directly after elevated-bpm on the Project wall

## Problem Statement

Elevated Decks is the companion to Elevated BPM: a two-deck techno DJ booth in the
browser that teaches you to mix, where your crate is the music you made in Elevated
BPM. Its v1.0 is complete and v2 work has started. The site doesn't mention it
anywhere. The Project wall shows Elevated BPM as a beat-making instrument and stops
there, so visitors never see the second half of the story: making a beat, then
playing a set of your own beats.

Two things make this harder than a routine onboarding:

- **Shared look.** Elevated Decks deliberately reuses Elevated BPM's look: the same
  steel ground, the same green LEDs, and the same Chakra Petch display face. A tile
  built straight from that palette would look like a second groovebox next to the
  first.
- **Nothing to link to yet.** Its repository is private, and no public deployment
  exists (its own tracker still lists connecting Vercel as open). A case study
  published today would give visitors no way to try the app.

## Solution

Use the shipped onboarding workflow in the [project update guide](project-update-guide.md)
(`create` → author → `check` → `publish` → `verify` → `feature`). No new maintenance
infrastructure and no schema change is needed.

1. Author a source-grounded elevated-decks record with SVG plates.
2. Build a bespoke two-deck booth tile and case-study artwork. Its identity comes
   from the Deck A amber / Deck B cyan handoff, not from the groovebox.
3. When the owner supplies a live production URL, add it as the demo link and
   publish `/work/elevated-decks`.
4. Feature it directly after elevated-bpm, so the wall reads "make a beat", then
   "mix it".

## Owner Decisions (2026-12-05)

| Question | Decision |
| --- | --- |
| Wall position | Directly after elevated-bpm. With Birdsview leading (Birdsview ticket 03), the order is birdsview, elevated-bpm, elevated-decks, terminal-one, telescope, sound-city. |
| Links | Demo link only, and publication waits for it. The repository stays private: no repo link, no enrichment. Authoring, plates, and art can start before the URL exists. |
| Accent | Deck B cyan (`#2ee6ff`) is the record's accent. Deck A amber (`#ff9d2e`) is the identity's secondary colour. The crescendo hands the mix from amber to cyan. |
| Test seams | Reuse Birdsview's seams: a fixture-app tile spec, a published case-study spec, and `npm run project -- verify` evidence. No new seams. |

## User Stories

1. As a visitor, I want to see Elevated Decks on the Project wall, so that I know the owner built a DJ trainer as well as a beat maker.
2. As a visitor, I want the Elevated Decks tile directly after Elevated BPM, so that I read the two companions as one story: make a beat, then mix it.
3. As a visitor, I want the tile to look like a small two-deck DJ booth, so that I can tell what the project is before I click.
4. As a visitor, I want the Elevated Decks tile to look clearly different from the Elevated BPM groovebox, so that I don't take it for a second view of the same app.
5. As a visitor, I want the tile to look different from Sound City's club flyer, so that two music projects that both use amber don't blur together.
6. As a visitor, I want to see the mix pass from one deck to the other when I hover the tile, so that the tile shows what mixing is.
7. As a visitor, I want the Site intro index to list Elevated Decks directly after Elevated BPM, with its own invitation and accent, so that the index and the wall agree.
8. As a visitor, I want a case study that explains what Elevated Decks does in plain English, so that I understand it without knowing DJ jargon.
9. As a visitor, I want the case study to explain how Elevated Decks relates to Elevated BPM, so that I understand why the crate is my own music.
10. As a visitor, I want the case study to explain why it teaches mixing by ear instead of with Sync, so that I understand the idea behind the app.
11. As a visitor, I want the case study to say what is finished and what is still planned, so that I don't mistake planned features for shipped ones.
12. As a visitor, I want a working link that opens the booth, so that I can play two decks myself.
13. As a visitor, I want no link to a repository I can't open, so that I don't hit a 404.
14. As a visitor, I want the plates to show the booth and a lesson, so that I can see the decks, the mixer, and the guided lessons before I open the app.
15. As a screen reader user, I want each plate's alt text to describe what is visible, so that I get the same information as sighted visitors.
16. As a keyboard user, I want the Elevated Decks tile in wall order with visible focus and Enter activation, so that it is as reachable as every other tile.
17. As a keyboard user, I want focusing the Elevated Decks row in the Site intro index to crescendo its tile, so that the index works the same for every project.
18. As a touch user, I want the established mobile tile interaction to work on the Elevated Decks tile, so that phones aren't left out.
19. As a reduced-motion visitor, I want deliberate static booth art, so that the tile's identity doesn't depend on the crossfade animation.
20. As a visitor, I want only one tile to crescendo at a time, so that a sixth tile doesn't compete with the others.
21. As a visitor on a phone, I want the six-tile wall to lay out cleanly at 390px, so that it still reads on a small screen.
22. As a returning visitor, I want the existing case studies to keep their URLs, art, and content, so that nothing I bookmarked breaks.
23. As the owner, I want every claim in the case study traceable to Elevated Decks' own docs or code, so that the site makes no unsupported claims.
24. As the owner, I want features that exist only on feature branches or in v2 specs kept out of the "what it does" copy, so that the case study describes what a visitor will actually find.
25. As the owner, I want the case study to stay unpublished until a live demo exists, so that no visitor reaches a case study for an app they can't open.
26. As the owner, I want to review the copy, invitation, and tile art before they ship, so that the identity matches my intent.
27. As the owner, I want the tile to reuse fonts the site already ships, so that a sixth project adds no new font files.
28. As a maintainer, I want tests that depend on the wall order to read it from the selection, so that the next featured project doesn't mean rewriting the same assertions again.

## Implementation Decisions

### Content

- **Slug and title:** slug `elevated-decks` (matches the repository), title "Elevated
  Decks". The source's working name, "crispymix", does not appear on the site.
- **Sources:** elevated-decks' `CONCEPT.md`, `README.md`, `GLOSSARY.md`, the v1 spec,
  and the v1 issue-track README. Use the v2 specs (booth craft, curriculum practice,
  Elevated BPM handoff) and the v1 learning-content spec only for what is planned.
  Record source paths and the revision in the project review notes that `create`
  starts, and note any uncommitted source changes at authoring time.
- **Describe `main`, which is what the demo serves.** When this spec was written,
  elevated-decks `main` was `04d05f6` (v1.0 complete). Manual DJ loops (`ED2-01`)
  existed only on `feat/manual-loops-engage-exit` (`8366b88`). Describe a feature as
  shipped only if it is on `main` and deployed when the copy is written.
- **Counts come from the code, not from memory.** The concept doc says five starter
  tracks spanning 126–134 BPM and eight lessons in the Techno Mixing Arc. Check the
  starter crate and the shipped arc when writing copy, or avoid exact counts.
- **Story:** problem / build / result, in the plain-English style of the
  [published case studies](../issues/publish-case-study-plates.md). Supportable
  material:
  - *Problem:* learning to DJ needs a library of tracks to mix, which is why
    Elevated BPM left DJing out. Mainstream DJ software also leads with one-button
    Sync and lined-up waveforms, so beginners can mix by eye without learning to hear
    two kicks drift apart.
  - *Build:* two decks, each with its own clock, playing Elevated BPM's instruments
    live. A two-channel mixer with three-band EQ, kill switches, a filter, a
    crossfader, and headphone cueing that works on ordinary headphones. A crate of
    starter tracks, plus your own beats imported from Elevated BPM files or share
    links, automatically arranged into mixable tracks with intro, build, peak, and
    outro sections. Optional lessons checked against what you actually play. Sync
    exists but never earns lesson credit. Two-handed keyboard control. Everything is
    saved in the browser, with no account or backend.
  - *Result:* v1.0 is complete. It opens with two decks loaded and makes sound on the
    first click, the whole booth fits on a laptop screen, and it stacks on phones.
    Name the next steps from the v2 specs (manual loops, send effects, recording a
    mix) as planned, not shipped.
- **Plain words for DJ terms.** Explain a term the first time it appears
  (beatmatching means matching two tracks' tempo by ear) or avoid it. The reader is a
  site visitor, not a DJ.
- **No unsupported claims:** no usage numbers, no performance figures (the frame-rate
  numbers in the source tracker are CI notes, not outcomes), and no "launched"
  language. First-click sound and no backend are design facts and can be stated.
- **Elevated BPM by name.** The copy names Elevated BPM. Story bodies are plain text,
  so they can't link to `/work/elevated-bpm`; a related-project link is out of scope.
- **Invitation:** a short verb phrase, supported by the source, that pairs with
  Elevated BPM's "Make a beat", e.g. "Mix your beats" or "Play a set". Owner picks.
- **Pitch:** one or two sentences drawn from the source README, e.g. "A two-deck
  techno DJ booth in your browser that teaches you to mix, using the beats you made
  in Elevated BPM." Owner reviews.
- **Stack:** Vite, React, TypeScript, Tone.js, IndexedDB, from the source
  `package.json` and README, using the same labels as Elevated BPM's record for the
  same technologies.
- **Links:** `links.demo` only, set to the production URL the owner supplies, which
  must load the booth. Not a PR preview URL. Omit `links.repo`. With no repo link,
  build-time enrichment has nothing to fetch, which is a valid curated-only state
  (ADR 0004).
- **Draft flag:** start `draft: true`. Set it to `false` only after owner copy review,
  as the published case studies did.

### Plates

- At least two SVG plates in the project's public image folder, drawn in the tile's
  palette, not screenshots:
  1. **The booth:** Deck A, the MX-02 mixer, and Deck B side by side, with each deck's
     phrase map (Intro / Build / Peak / Outro) and pitch readout, the mixer's EQ knobs
     and kill switches, and the crossfader.
  2. **A lesson in progress,** e.g. *Hold the Phase* with a progress chip counting
     locked bars and Ear Mode hiding the live BPM, or the crate with starter tracks
     and Load A / Load B. Pick the one the copy leans on.
- Labels on the plates (lesson names, track names, BPM values) come from the source
  code or docs. Don't invent starter-track titles.
- No third-party DJ hardware brand names or likenesses.
- Alt text describes what is visible. Captions are visitor-facing, with no "draft
  plate" or author-instruction wording.

### Tile identity

- **Motif:** `two-deck DJ booth` (the record's `tile.motif`, which the case study
  shows as its silkscreen).
- **Art direction (draft for owner approval):** a brushed-steel booth in miniature.
  Deck A on the left lit amber, Deck B on the right lit cyan, and the MX-02 mixer
  between them with a crossfader, three EQ knobs per channel, and LED level meters. A
  faint club light glows in the margins (the source app's Room). The `DK-A`, `MX-02`,
  and `DK-B` labels may appear.
- **How it differs from Elevated BPM's groovebox:** no 16-step key row and no drum
  pads. The colour comes from the amber/cyan pair, not from green steps. The motion is
  a handoff between two decks, not a step running left to right. Green (`#4dff6a`)
  appears only as small status LEDs, as in the source app, never as the accent.
- **How it differs from Sound City's flyer:** hardware panels and seams, not grain or
  poster type. Amber is a deck light, not neon signage.
- **Ambient:** both decks' phrase playheads creep forward, the level meters breathe,
  and the club light glows faintly. Slow and low-frequency.
- **Crescendo, a transition:** the crossfader glides from A to B, Deck A's low EQ
  drops as Deck B's opens (a bass swap), the two decks' beat markers pulse in phase,
  and the club light shifts from amber to cyan. It runs on hover, keyboard focus, the
  matching Site intro index row, and the established mobile interaction.
- **Static:** a composed mid-transition picture: both decks lit, the crossfader just
  past centre, and Deck B's phrase map entering its Peak. It is a picture in its own
  right, not the first animation frame.
- **Palette** (from the source's CSS variables): ground `#0c0d0f`, panel `#1a1c1f`,
  ink `#e8e4da`, mute `#8b8578`, accent `#2ee6ff` (Deck B cyan). No `steps` (there is
  no sequencer). Deck A amber `#ff9d2e` lives in the identity's own styles, not in a
  new palette field. Ground, panel, ink, and mute match Elevated BPM's record on
  purpose, because the two apps share a look. The accent pair is what differs.
- **Accent check:** in the Site intro index, cyan must read as elevated-decks' own
  colour beside Elevated BPM's green and the Chrome's lime (`#c6ff00`), and must not be
  confused with Birdsview's mint (`#45ffd0`) or Telescope's blue (`#79c9ff`). The owner
  confirms this in the rendered index.
- **Fonts:** Chakra Petch for display (already vendored, and already resolved for the
  `Chakra Petch` display face) and IBM Plex Mono for readouts (already the Chrome's body
  face). No new font files. Update the font module's comment that ties Chakra Petch
  to Elevated BPM alone. Check the rendered font in the browser; `displayFace` does
  not load a font.
- **Rendering:** CSS/SVG only. No Tone.js, Web Audio, or sound in the tile or the
  case-study artwork.
- Follow the guide's artwork checklist: one accessible link, shared `TileMeta`, the
  shared motion wrapper, namespaced `identity.css`, decorative art hidden from
  assistive technology, and off-screen pause.

### Publication gate

- `publish` waits for the owner's production URL. Readiness doesn't check links (a
  record with no links is publishable), so this is a process gate: the publishing
  ticket lists "owner supplies the live demo URL" as a prerequisite, and its acceptance
  criteria require the demo link to be present and to open the booth.
- Until then, the record can stay authored and unpublished with finished art;
  `npm run project -- check elevated-decks` reports its gates.

### Wall

- Feature with `npm run project -- feature elevated-decks --position <n>`, where `<n>`
  is one more than elevated-bpm's position in the featured selection at that time. If
  Birdsview ticket 03 has landed, `<n>` is 3 and the order is birdsview, elevated-bpm,
  elevated-decks, terminal-one, telescope, sound-city.
- Prefer featuring after Birdsview ticket 03 lands, so the two efforts don't each
  rewrite the same order assertions. If elevated-decks is featured first, `<n>` is 2,
  and Birdsview ticket 03's expected order must be updated to include elevated-decks.
- Six tiles need no layout change (the guide says five is not a maximum). Check the
  wall at 390, 768, and 1440px, and check that the six-row Site intro index keeps the
  home page's spacing.
- Existing slugs, routes, art, and invitations are unchanged. Projects after
  elevated-bpm move down one position; that is expected.
- Current Transmission and the more-projects rail are unchanged. Now Building stays
  Birdsview.

### Documentation

- Add elevated-decks to `CONTEXT.md`'s featured-projects list, and add it to ADR
  0002's project-to-art-direction mapping as "two-deck DJ booth" (a deliberate change
  to an established decision). Birdsview ticket 03 edits the same lines, so whichever
  lands second merges with the other.
- Update the glossary's Chameleon tile examples if they still list every motif.
- Update ADR 0004 only if its project list would otherwise be wrong. elevated-decks
  has a private remote but no repo link, so it is not enriched.
- Elevated Decks' own vocabulary (Booth, Deck, Crate, MX-02) appears only in its copy
  and art. It does not join the site glossary.

## Testing Decisions

- Follow TDD. Each test is written first and fails before the art, the publication,
  or the selection change that makes it pass.
- Test rendered behaviour: what the wall, the Site intro index, and the case study
  show, and how they respond to keyboard, touch, and reduced motion. Don't assert SVG
  structure, class names inside the identity, or animation keyframes.
- **Seam 1, fixture-app tile spec.** Prior art: `tests/birdsview-tile.spec.ts`. Build a
  fixture app with elevated-bpm and elevated-decks published and featured side by
  side, so the test exercises the two companions together. Assert: wall order and
  index destinations; the index row's accessible name is the invitation plus the
  title; the rendered display font is Chakra Petch; the accent equals the record's
  accent and differs from the Chrome's lime and from elevated-bpm's accent; ink, mute,
  and accent meet AA contrast on the ground; decorative art is hidden from assistive
  technology; reduced motion shows the static art; hovering or focusing the index row
  crescendos the tile; only one of the two tiles crescendos at a time.
- **Seam 2, published case-study spec** against the real build. Prior art:
  `tests/birdsview-case-study.spec.ts`. Assert: `/work/elevated-decks` returns 200 with
  the identity's accent, title, pitch, motif silkscreen, and draft flag; story
  sections in order; stack; plates with alt text and captions; the demo link present
  with the exact URL; no repo link and no enrichment stats; canonical and Open Graph
  metadata, social image, and sitemap entry.
- **Seam 3, verification evidence.** Run `npm run project -- verify elevated-decks`
  after publishing and again after featuring, and link each evidence report from its
  ticket.
- **Order-dependent tests.** Tests that hard-code the production published or
  featured list (in `tests/published-case-studies.spec.ts`,
  `tests/publish-case-study-plates.spec.ts`,
  `tests/new-project-readiness-build.spec.ts`,
  `tests/featured-selection-rotation.spec.ts`,
  `tests/unit/project-readiness.spec.ts`, and `tests/birdsview-case-study.spec.ts`)
  read the order from the selection where practical, following Current Transmission
  ticket 06 (decouple tests from live copy). Where a list must stay explicit, add
  elevated-decks to it.
- A six-row Site intro index is already covered by `tests/site-intro.spec.ts`; home
  spacing by `tests/home-spacing.spec.ts`.
- Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`.
- Record agent inspection separately from owner approval of copy and art. Agent
  inspection never checks off an owner-approval criterion.

## Out of Scope

- Schema changes: a related-project or companion link, a status badge, or a second
  accent field.
- A repository link or build-time enrichment while the repository is private.
- Deploying elevated-decks, connecting it to Vercel, or any other change to the
  elevated-decks repository.
- Captures of the running app, and any audio in the tile or case study.
- Changing the other projects' copy, art, or slugs, including adding a mention of
  Elevated Decks to Elevated BPM's case study.
- Current Transmission, Next Experiment, and the more-projects rail.
- Birdsview's open tickets, beyond coordinating the wall order and the shared doc
  edits.
- Describing v2 features or the planned Club Craft lessons as shipped.
- Wall layout changes beyond what the existing layout already supports for six tiles.

## Further Notes

- Elevated Decks is changing quickly. The copy is a snapshot at the recorded source
  revision; refresh it later through the project update guide.
- A natural ticket breakdown, since publication is gated by the demo URL: author the
  record and plates; build the booth tile and case-study art; publish with the demo
  link (blocked by the art and the owner's URL); feature after elevated-bpm (blocked
  by publication, preferably after Birdsview ticket 03).

## Open Questions for Owner Review

- The production demo URL. Publication is blocked until it exists.
- Invitation wording ("Mix your beats", "Play a set", or another).
- Pitch and story copy.
- Tile art approval once rendered, including whether cyan reads as distinct from
  Birdsview's mint and Telescope's blue in the Site intro index.
