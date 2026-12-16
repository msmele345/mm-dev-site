# Project verification: elevated-decks

Stage: featured

Recorded: 2026-12-16T16:23:47.143Z

Content ready: yes

Presentation registered: yes

Presentation finished: yes

## Source review notes

# "Elevated Decks" review notes

Source repository: `/Users/mitchmele/a_workspace/elevated-decks`

Deployed `origin/main` revision (Vercel production): `595899d827bb55545367394fc8e66088078373f4`

Local checkout revision: `fc1bf9d44f9b57904760bd1b55c51900e8280325` (`chore/ci-main-production-deploy`, merged into `origin/main` `595899d` with identical application code; only `.github/workflows/ci.yml` differs from pre-merge `e62776d`).

Working tree at authoring time: clean (`git -C ../elevated-decks status --short` returned no uncommitted source changes).

Live production URL check at authoring time: `https://elevated-decks-silk.vercel.app` returned HTTP 200 serving `<title>Elevated Decks — ED-01</title>`.

## Source paths read

- `README.md` — product summary, companion relationship to Elevated BPM, first-click readiness, module layout, and fonts (`Chakra Petch`, `IBM Plex Mono`).
- `CONCEPT.md` — product rationale, ear-first no-Sync principle, Booth (`ED-01`), Decks (`DK-A` / `DK-B`), Mixer (`MX-02`), Crate (`CR-01`), pattern-bank arrangement presets (`Club`, `Quick`, `Raw Loop`), and `.ebpm` / `?p=` import semantics.
- `GLOSSARY.md` — authoritative terminology across Booth, Decks, Mixer, Crate, Two-way handoff, Curriculum (`Arc`), Practice Gym, Mix recording, Set Log, and Coach Replay (`Set Summary Card`, `Flagged Moment`).
- `package.json` — runtime and build stack (`Vite`, `React`, `TypeScript`, `Tone.js`, `@elevated-bpm/core`, `@fontsource/chakra-petch`, `@fontsource/ibm-plex-mono`).
- `src/index.css` — palette tokens (`#0c0d0f` ground, `#1a1c1f` panel, `#26292d` edge, `#2e3236` steel, `#0d0f10` well, `#e8e4da` ink, `#8b8578` dim ink, `#b8b2a4` silkscreen, `#4dff6a` green status LED, `#ff9d2e` Deck A amber, `#2ee6ff` Deck B cyan, `#ffbe3b` cue/spotlight amber, `#ff5b4d` alert red).
- `src/crate/starterTracks.ts` — 5 starter tracks (`126–134 BPM`): *Hypnotic 909* (`128 BPM`, Deck A opening track), *Acid Runner* (`130 BPM`, Deck B opening track), *Dub Chords* (`126 BPM`), *Warehouse Peak* (`132 BPM`), and *Stripped Tool* (`134 BPM`).
- `src/curriculum/arc.ts` & `src/curriculum/lessons/hold-the-phase.json` & `src/curriculum/observer.ts` — `ARCS` registry holding **17 lessons across 3 Arcs** (*Techno Mixing* — 8 lessons + `ED-01` Finale; *Club Craft* — 4 lessons; *Warehouse & Hypnotic Techniques* — 5 lessons + `ED-02` Warehouse Finale), exact *Hold the Phase* intro copy/spotlights (`deckB:nudge`, `deckB:pitch`), Ear Mode masking, and `Phase locked n/16 bars` progress chip.
- `src/components/DeckPanel.tsx`, `MixerPanel.tsx`, `MixerChannelStrip.tsx`, `PhraseMap.tsx`, `RecordControl.tsx`, `CurriculumSection.tsx`, `CoachReplayModal.tsx` — UI controls and exact labels drawn in the SVG plates (`booth.svg`, `lesson.svg`, `replay.svg`).
- `src/recording/coachReplay.ts` — `SetSummary` metrics (`Duration`, `Tracks`, `Transitions`, `Avg overlap`, `Phase lock`, `Dual-low clashes`), 4-second lead-in seek, and `FlaggedMoment` titles/notes (`Cleanest bass swap`, `Phase drift`, `FX throw`).
- `docs/specs/elevated-decks-v2-booth-craft.md`, `docs/issues/v2/README.md`, `docs/issues/v2/06-set-log-takes-library-and-booth-craft-e2e.md`, `docs/issues/v2/curriculum-practice/README.md`, `docs/issues/v2/ebpm-handoff/README.md`, `docs/agents/issue-tracker.md` — confirmed all three v2 issue tracks (Booth & Mixer Craft, Curriculum & Practice, Two-Way Elevated BPM Handoff + `@elevated-bpm/core`) are complete and shipped on `main` (only minor polish/follow-up backlog items remain in the issue tracker).

## Claim provenance

- **Slug & title (`"Elevated Decks"` / `"elevated-decks"`):** grounded in `README.md` and `CONCEPT.md` (working name omitted).
- **Pitch:** grounded in `README.md` and `CONCEPT.md` ("A two-deck techno DJ booth in your browser that teaches you to mix by ear, using the beats you made in Elevated BPM.").
- **Invitation (draft: `"Mix your beats"`):** pairs with Elevated BPM's `"Make a beat"` from `README.md` ("Make a beat there, then mix it here"); owner may alternatively choose `"Play a set"`.
- **Links (`links.demo` only):** `https://elevated-decks-silk.vercel.app`, verified live on `main` (`595899d`); `links.repo` omitted because the repository is private.
- **Stack:** `["Vite", "React", "TypeScript", "Tone.js", "IndexedDB"]`, verified from `package.json`, `README.md`, and `GLOSSARY.md`, matching `src/content/projects/authored/elevated-bpm.ts` exactly for shared technologies.
- **Problem:** grounded in `CONCEPT.md` ("Why this exists" and "Ear-first, no auto-sync by default").
- **Build:** grounded in `CONCEPT.md`, `GLOSSARY.md`, `src/crate/starterTracks.ts` (5 starter tracks), `src/components/MixerPanel.tsx`, and `docs/specs/elevated-decks-v2-booth-craft.md` (three-band EQ, kill switches, per-channel filters, post-fader echo/reverb sends, crossfader, headphone cueing, manual loops, two-handed keyboard controls, optional lessons with Sync blocked from earning credit, browser-only IndexedDB persistence).
- **Result:** leads with shipped v2 features on `595899d` — first-click sound with two decks loaded, laptop fold + phone stack (`README.md`, `GLOSSARY.md`), 17 lessons across 3 Arcs (`ARCS`), Practice Gym with 3 modes (`GYM_MODES`: *Drop Timing*, *Drift Rescue*, *Beatmatch*), stereo WAV mix recording (`Mix recording`), Coach Replay review of recorded mixes (`CoachReplayModal` + `analyzeSetLog`), and two-way Elevated BPM handoff (`.ebpm` bundles and share links). Per the 2026-12-14 spec amendment, no "planned" sentence appears because all v2 feature tracks are shipped on `main`. No usage numbers, performance figures, or "launched" language appear, and DJ terms are written in plain English.
- **SVG plates (`booth.svg`, `lesson.svg`, `replay.svg`):** hand-drawn vector illustrations in the Elevated Decks hardware palette (`#0c0d0f`, `#1a1c1f`, `#e8e4da`, `#8b8578`, `#2ee6ff`, plus `#ff9d2e` Deck A amber, `#4dff6a` status LED, `#ffbe3b` cue/spotlight amber, `#ff5b4d` alert red) with zero third-party hardware brands and visitor-facing alt text and captions.

## Agent inspection (Ticket 03)

- **Operation:** Scaffolded `elevated-decks` (`npm run project -- create elevated-decks --title "Elevated Decks" --source ../elevated-decks`), authored `src/content/projects/authored/elevated-decks.ts` (`draft: true`), created three SVG plates under `public/projects/elevated-decks/`, added authoring unit checks in `tests/unit/elevated-decks-authoring.spec.ts`, and documented review notes here. `Tile.tsx`, `Artwork.tsx`, `identity.css`, and `selection.json` remain at Ticket 03 scaffold state until Tickets 04 and 05.
- **Changed files:**
  - `src/content/projects/authored/elevated-decks.ts` (added source-grounded record, `draft: true`, `links.demo` only)
  - `src/content/projects/authored.generated.ts` (registered `elevatedDecks` via CLI scaffold)
  - `src/components/showcase/identities.generated.ts` (registered unfinished `elevated-decks` presentation via CLI scaffold)
  - `src/components/showcase/identities/elevated-decks/{Tile.tsx,Artwork.tsx,identity.css}` (CLI-generated `onboarding:unfinished` scaffolds, left untouched for Ticket 04)
  - `public/projects/elevated-decks/{booth,lesson,replay}.svg` (added three 960×540 SVG plates)
  - `tests/unit/elevated-decks-authoring.spec.ts` (added authoring/plate/review-notes verification spec, written TDD Red first)
  - `docs/project-review/elevated-decks.md` (added)
  - `issues/showcase-refresh/03-elevated-decks-record-and-plates.md` (checked off completed ACs and recorded verification evidence)
- **Visual inspection & `/code-review` refinements:** Rendered `booth.svg`, `lesson.svg`, and `replay.svg` to 960×540 PNGs in headless Chromium (`read_file` inspection). Fixed `ED-01` pill width (`54` → `64`) in `booth.svg` and `replay.svg`, shifted timeline track labels clear of marker vertical lines in `replay.svg`, and tightened the `Phase drift` note in `replay.svg` so every line fits inside its card cleanly. Following parallel Standards + Spec code review, rewrote the `result` story in `elevated-decks.ts` to lead with shipped v2 features, replaced remaining mixer/DJ terms with plain English, removed inactive `Outro loop` badges and added `±8%` scale labels in `booth.svg` (re-rendered and re-inspected), and deduplicated test constants in `elevated-decks-authoring.spec.ts`.
- **Commands verified:**
  - `npm test` — passed (`534 passed, 2 skipped`, including all 4 checks in `tests/unit/elevated-decks-authoring.spec.ts`)
  - `npm run project -- check elevated-decks` — passed (`Stage: authored`, `Content ready: yes`, `Presentation registered: yes`, `Presentation finished: no`)
  - `npm run typecheck` — passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"` — passed (0 errors, 0 warnings; bare `npm run lint` trips only on an untracked local `.claude/worktrees/` build folder outside repo files)
  - `npm run build` — passed (`22/22` static pages prerendered)

## Agent inspection (Ticket 04)

- **Operation:** Built the bespoke Elevated Decks two-deck DJ booth chameleon tile (`Tile.tsx`), static case-study hero artwork (`Artwork.tsx`), and namespaced styles (`identity.css`) under `src/components/showcase/identities/elevated-decks/`, updated the Chakra Petch font comment in `src/fonts.ts`, verified registration with `npm run project -- sync`, and added Seam 1 fixture-app coverage in `tests/elevated-decks-tile.spec.ts` (written TDD Red first). `selection.json` remains unchanged until Ticket 05.
- **Changed files:**
  - `src/components/showcase/identities/elevated-decks/{Tile.tsx,Artwork.tsx,identity.css}` (replaced `onboarding:unfinished` scaffolds with CSS/SVG three-bay brushed-steel booth art: `DK-A` amber, `MX-02` mixer with 3-band EQ / discrete clip-path LED meters / crossfader, `DK-B` cyan, ambient/crescendo/reduced-motion static states, and static case-study hero)
  - `src/fonts.ts` (updated Chakra Petch comment so it covers both `elevated-bpm` and `elevated-decks`; no new font files)
  - `tests/elevated-decks-tile.spec.ts` (added Seam 1 fixture-app spec exercising `elevated-bpm` and `elevated-decks` side by side)
  - `docs/verification/showcase-refresh/04/*.png` (recorded 390/768/1440px wall captures, ambient/crescendo/reduced-motion tile captures, Site intro + companions capture, and 390/1440px case-study hero captures)
  - `issues/showcase-refresh/04-elevated-decks-booth-tile.md` (checked off completed ACs and recorded verification evidence)
- **Visual inspection & `/code-review` refinements:** Inspected rendered browser captures at 390, 768, and 1440px (plus ambient, crescendo, reduced-motion static, Site intro + companions, and case-study hero views). Replaced `scaleY`-compressed meter segments with fixed `<clipPath>` LED windows so discrete bars illuminate cleanly without squishing, and removed mobile stage letterboxing at 390px. Following parallel Standards + Spec code review, extracted shared local SVG helpers (`DeckPanel`, `StaticEqKnob`, `MeterSlotRects`, `CaseDeckPanel`, `CaseEqColumn`, `CaseMeterBar`), replaced magic Peak index checks with `isPeak`, wired `--ed-amber`/`--ed-led` directly into identity SVG classes, removed the no-op `.case--elevated-decks` block, kept crescendo-only controls poised at rest during ambient motion, and tightened Seam 1 to compare rendered `--tile-accent` CSS values directly across companion tiles.
- **Commands verified:**
  - `npm run project -- sync`: `Registration is already current.`
  - `npm run project -- check elevated-decks`: `Stage: authored`, `Content ready: yes`, `Presentation registered: yes`, `Presentation finished: yes`
  - `npm run typecheck`: passed
  - `npx eslint . --ignore-pattern ".claude/worktrees/**"`: passed (0 errors, 0 warnings; bare `npm run lint` trips only on the untracked local `.claude/worktrees/` build folder outside repo files)
  - `npm run build`: passed (`22/22` static pages prerendered)
  - `npm test`: passed (`537 passed, 2 skipped, 0 failed`)

## Owner review

- [ ] Pick invitation wording (`"Mix your beats"` or `"Play a set"`).
- [ ] Review pitch, problem/build/result copy, and flip `draft: false` when approved (Ticket 05).
- [ ] Review SVG plates (`booth.svg`, `lesson.svg`, `replay.svg`), alt text, and captions.
- [ ] Review booth tile and case-study artwork direction (`docs/verification/showcase-refresh/04/`).


## Changed paths

```text

Branch changes relative to main:
None.
Checkout changes:
M src/content/projects/authored/elevated-decks.ts
 M src/content/projects/selection.json
 M tests/unit/elevated-decks-authoring.spec.ts
?? docs/verification/showcase-refresh/05/publish/README.md
?? docs/verification/showcase-refresh/05/publish/browser/.last-run.json
?? docs/verification/showcase-refresh/05/publish/browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-1440.png
?? docs/verification/showcase-refresh/05/publish/browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-390.png
?? docs/verification/showcase-refresh/05/publish/browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-768.png
?? docs/verification/showcase-refresh/05/publish/results.json
?? tests/elevated-decks-case-study.spec.ts

```

## Commands and results

Command: npm run project -- verify elevated-decks

Browser checks: required for published work

## Owner evidence

- [ ] Owner copy review

- [ ] Owner artwork approval

- [ ] Physical-device review

- [ ] Deployment

- [ ] Production curation

Captures are automated evidence and do not approve visual quality.

Command: npm run build -- --webpack (isolated checkout snapshot; unavailable local enrichment)

Build exit: 0

Command: playwright test --config playwright.project.config.ts

Browser exit: 0

Browser checks: passed

Result: passed

## Diagnostic evidence and captures

- [build.log](build.log)

- [input.json](input.json)

- [playwright.log](playwright.log)

- [results.json](results.json)

- [browser/.last-run.json](browser/.last-run.json)

- [browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-1440.png](browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-1440.png)

- [browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-390.png](browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-390.png)

- [browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-768.png](browser/project-verification-featu-f791f-ard-touch-and-shared-motion/wall-768.png)

- [browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-1440.png](browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-1440.png)

- [browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-390.png](browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-390.png)

- [browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-768.png](browser/project-verification-publi-1306f-ack-and-responsive-captures/case-study-768.png)
