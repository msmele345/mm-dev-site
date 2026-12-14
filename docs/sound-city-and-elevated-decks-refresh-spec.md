# Sound City and Elevated Decks — Showcase Refresh Spec

Status: ready-for-agent
Distribution: local Markdown
Scope: refresh Sound City's tile, plates, and result story for Light Rig; onboard
Elevated Decks as a featured project; draft one blog post for each

Owner decisions recorded in a grilling session on 2026-12-14.

## Problem Statement

Both of these music projects changed a lot in the week before this spec. The site
doesn't show either change.

- **Sound City** shipped Light Rig and Light Rig 2. Its For You home page is now a live
  warehouse room: a truss grid in one-point perspective, moving heads, six color
  looks, and a rolling dark change between looks. The case-study plates
  (`events.svg`, `queue.svg`) and the club-flyer tile were drawn on 2026-11-20, before
  the rig existed. The result story ends with "The look borrows from Chicago
  warehouse clubs", which no longer describes the app.
- **Elevated Decks** isn't on the site. Its onboarding spec
  ([elevated-decks-featured-project-spec.md](elevated-decks-featured-project-spec.md),
  2026-12-05) is unimplemented. Since that spec was written, both v2 tracks shipped
  to `main`: curriculum-practice (17 lessons across 3 Arcs, 3 Practice Gym modes,
  Coach Replay) and the two-way Elevated BPM handoff (`.ebpm` export and the extracted
  `@elevated-bpm/core` package). The 2026-12-05 spec told the copy to name these as
  *planned*, so its guidance is now stale.
- The blog has one post (about Elevated BPM). Neither app's story is told there.

## Solution

1. **Sound City refresh:** keep the club flyer, and add the rig. A Violet haze rig
   sits in the tile's fly space, and its beams converge behind TONIGHT on crescendo.
   Replace the events plate with a "For You under the rig" plate. Rewrite only the
   result story.
2. **Elevated Decks onboarding:** carry out the 2026-12-05 spec as amended below.
   Three plates (Booth, lesson, Coach Replay) and copy that describes `main` at the
   deployed commit. Feature it directly after elevated-bpm.
3. **Blog drafts:** one post per app, written to `docs/blog-drafts/`, outside the
   published content folder.

No schema change, no new maintenance infrastructure, and no new dependency. Use the
shipped [project update guide](project-update-guide.md) workflow.

## Owner Decisions (2026-12-14)

| # | Question | Decision |
| --- | --- | --- |
| 1 | Elevated Decks scope | Full onboarding: record, booth tile, plates, case study, and featuring. Built on the 2026-12-05 spec, amended here. |
| 2 | Elevated Decks demo URL | The owner connects Vercel and supplies the production URL **before work starts**. It's a precondition, not a mid-track gate. One stage, no split. |
| 3 | Sound City scope | Both the plates and the tile. The flyer stays, and the rig is added. |
| 4 | Sound City copy | Rewrite the **result** story only. Pitch, problem, build, and stack are unchanged. The admin refresh isn't mentioned. |
| 5 | Sound City tile rendering | SVG and CSS only. No WebGL, no canvas, no new dependencies. |
| 6 | Sound City tile look | **Violet haze**, a single fixed look with no cycling. Cyan clashes with Telescope, Birdsview, and Elevated Decks. Green clashes with Elevated BPM and Terminal One. Red blurs into the flyer's amber. |
| 7 | Sound City level meter | Removed. Its space goes to the rig. Nothing pulses on a beat. |
| 8 | Elevated Decks plates | Three: the Booth, a lesson in progress, Coach Replay (*play → learn → review*). No crate plate. |
| 9 | Elevated Decks copy | Describe `main` at the commit Vercel deploys. v2 is the headline. Only work that is still open is named as planned. |
| 10 | Blog draft location | `docs/blog-drafts/*.mdx` in final frontmatter format. Publish later with a `git mv` into `src/content/blog/`, in its own PR. No `draft` frontmatter field. |
| 11 | Sound City post angle | Design under constraints: "Lighting a room without losing the data". |
| 12 | Elevated Decks post angle | "Teaching people to mix by ear", a sequel to the groovebox post. The embed is out of scope; leave a marked placeholder. |
| 13 | Wall position | Insert Elevated Decks directly after elevated-bpm. Birdsview ticket 03 stays independent; whichever lands second produces the six-tile order from the 2026-12-05 spec. |
| 14 | Delivery | One spec, six tickets, three PRs (see [Tickets](#tickets)). |

## User Stories

### Sound City

1. As a visitor, I want the Sound City tile to show a lit room above the flyer, so that I can tell the app has a live light show before I click.
2. As a visitor, I want the tile's beams to converge behind TONIGHT when I hover or focus it, so that the crescendo shows the rig's signature move.
3. As a visitor, I want the Sound City tile's lights to be violet, not cyan or green, so that it doesn't blur into Telescope, Birdsview, Elevated Decks, Elevated BPM, or Terminal One.
4. As a visitor, I want the flyer's amber to stay the only amber in the tile, so that the tile keeps the app's rule that rig light never uses the signal color.
5. As a reduced-motion visitor, I want the tile to hold the converge pose, so that I see the rig's best moment without movement, as the app itself does.
6. As a visitor sensitive to flashing light, I want no strobes, beat pulses, or fast sweeps in the tile, so that a light show on the wall never becomes a hazard.
7. As a visitor, I want the case study to show the For You page under the rig, so that I can see what the home page looks like now.
8. As a visitor, I want the result story to describe the light show in plain English, so that I understand what's new without knowing rendering jargon.
9. As a returning visitor, I want Sound City's URL, title, invitation, pitch, and review-queue plate unchanged, so that nothing I knew about it breaks.

### Elevated Decks

10. As a visitor, I want the case study to describe what I'll find when I open the demo, so that shipped v2 features aren't described as planned, and planned work isn't described as shipped.
11. As a visitor, I want to see a lesson in progress, so that I understand the app teaches mixing by ear rather than by Sync.
12. As a visitor, I want to see Coach Replay, so that I understand the app reviews a set I recorded and points out specific moments.
13. As a visitor, I want the Elevated Decks tile directly after Elevated BPM regardless of whether Birdsview leads, so that the two companions always read as one story.

All user stories in the [2026-12-05 spec](elevated-decks-featured-project-spec.md#user-stories) still apply unless amended below.

### Blog

14. As a reader, I want a post explaining how Sound City added a light show without making event listings harder to read, so that I learn the design idea behind it.
15. As a reader, I want a post explaining why Elevated Decks teaches mixing by ear, so that I understand the idea behind the app and its link to Elevated BPM.
16. As the owner, I want the drafts to stay unpublished until I edit them, so that no unreviewed post reaches the blog, RSS, or sitemap.

## Implementation Decisions

### Sound City — content

- **Sources:** `docs/light-rig-spec.md`, `docs/light-rig-2-spec.md`, `docs/ux-redesign.md`
  (the rig invariants), `GLOSSARY.md`, and `src/components/dashboard/rig/looks.ts`.
  Record the source revision in a new `docs/project-review/sound-city.md` (sound-city
  `main` was `45b04a1` when this spec was written).
- **Result story:** keep the existing points (dense feed, tuned recommendations with no
  account, source links, verification dates, venue notes). Replace the closing
  sentence about the look with one or two sentences about the light show. Each of the
  following is supported by the specs; pick from them rather than including all:
  a live warehouse room behind the For You page; everyone sees the same show at the
  same moment; six color looks that change slowly; a Lights button that turns it
  off; reduced motion gets a still frame; no strobes or flashing; the listings stay
  exactly as readable.
- No WebGL, shader, GPU, or frame-rate language, no performance figures, and no
  mention of the admin refresh.
- `draft` stays `false`. Owner copy review happens in the PR, before merge.

### Sound City — plates

- **Replace `events.svg`** with `rig.svg`: "For You under the rig". The plate shows the
  truss grid in one-point perspective with its vanishing point behind the SOUND CITY
  wordmark, violet beams converging there, side battens, magenta haze, and two or
  three event rows readable on the dark floor below. Event rows reuse the existing
  plate's venues (Smartbar, Podlasie Club), times, and "verified" labels.
- **Keep `queue.svg`** unchanged.
- Delete `events.svg` if nothing references it after the change.
- SVG drawings in the tile's palette, not screenshots. Alt text describes what's
  visible; captions are written for visitors.
- Rig colors come from the Violet haze look in `looks.ts` (OKLCH converted to hex).
  They exist only in the plate and the identity's CSS, never in the record's palette.

### Sound City — tile

- **Composition:** the rig takes the top 40% or so of the poster (the "fly space"). The flyer
  keeps the rest: the stamp, TONIGHT, the lineup, the grain, and the amber rule. The
  12-bar `__meter` is removed.
- **Rig parts:** a fixed SVG truss grid in one-point perspective (about 4 rows and 5
  spines, with the vanishing point behind TONIGHT), about 6 beam wedges from the front
  row, two side battens, and a magenta haze layer.
- **Look:** Violet haze (violet beams, battens, and lenses; magenta haze; violet back
  wall), from `looks.ts`. One fixed look.
- **Amber exclusion:** amber (`#ffb000`) appears only on flyer signal elements. No rig
  color comes near amber.
- **Ambient:** beams drift slowly, and the haze breathes. Low-frequency, low-contrast.
- **Crescendo:** the lights come up, and the beams converge behind TONIGHT. It runs on
  hover, keyboard focus, the Site intro index row, and the established mobile
  interaction.
- **Static:** the converge pose, held, which matches the app's reduced-motion
  behavior. A composed picture, not the first animation frame.
- **Motion caps, borrowed from the app's rig invariants:** no strobes, blinders, or
  beat pulses; beam rotation at or under 12° per second; no brightness reversal within
  1 second. Shared motion behavior still applies: one crescendo at a time, and
  off-screen pause.
- **Unchanged:** the record's `tile.palette`, display face (Bebas Neue), motif label,
  invitation, and Site intro accent.
- Decorative art is hidden from assistive technology. One accessible link, shared
  `TileMeta`, a namespaced `identity.css`.

### Elevated Decks — amendments to the 2026-12-05 spec

All of the 2026-12-05 spec stands except:

- **Precondition, replacing "Publication gate":** the owner supplies the production
  URL before ticket 03 starts. It must load the Booth (not a PR preview). The demo link
  is set during authoring, and publication isn't gated on anything outside the
  ticket sequence.
- **Describe `main` at the deployed commit, replacing "Describe `main`, which is what
  the demo serves":** record the elevated-decks commit that Vercel's production
  deployment serves in `docs/project-review/elevated-decks.md`. Shipped means on that
  commit. When this spec was written, `main` was `d1e97d5`. v2 curriculum-practice
  and v2 ebpm-handoff were both marked complete.
- **Result story, replacing the 2026-12-05 "Result" bullet:** v2 is the headline. The
  Arcs (counts checked against the `ARCS` registry), the Practice Gym, Coach Replay,
  recording a mix, and the two-way handoff with Elevated BPM. Name as planned only
  work with open tickets or an unshipped spec, checked against
  `elevated-decks-v2-booth-craft.md` at authoring time. If nothing meaningful is
  left, drop the "planned" sentence.
- **Plain words:** "matching two tracks' tempo by ear" instead of "beatmatching", and
  "a review of your recorded mix" instead of "Set Log analysis". Coach Replay keeps
  its name.
- **Plates, replacing "Plates" items 1–2:** three SVG plates:
  1. `booth.svg`, **the Booth:** Deck A (amber), the MX-02 mixer, and Deck B (cyan),
     with phrase maps, pitch readouts, EQ kills, and the crossfader. Deck A loads
     *Hypnotic 909*, and Deck B loads *Acid Runner* (the starter defaults).
  2. `lesson.svg`, **a lesson in progress:** for example *Hold the Phase*, with its
     locked-bars progress chip and Ear Mode hiding the BPM.
  3. `replay.svg`, **Coach Replay:** the Set Summary Card (duration, tracks,
     transitions, phase lock, Dual-Low Clashes) above a timeline with two or three
     Flagged Moments (for example cleanest bass swap, phase drift).
  Labels come from the source glossary and lesson JSON. The other plate rules in the
  2026-12-05 spec (no hardware brands, alt text, captions) stand.
- **Wall, replacing "Wall":** feature with `npm run project -- feature elevated-decks
  --position <n>`, where `<n>` is one more than elevated-bpm's current position. The CLI
  has no `--after`. With today's selection, `<n>` is 2, and the order becomes
  elevated-bpm, elevated-decks, terminal-one, telescope, sound-city. Birdsview ticket
  03 then inserts Birdsview at position 1. Its expected order must include
  elevated-decks if it lands second.
- **Out of scope, amended:** "Describing v2 features … as shipped" is removed. Shipped
  v2 features are now in scope as shipped.

### Blog drafts

- **Location:** `docs/blog-drafts/sound-city-light-rig.mdx` and
  `docs/blog-drafts/elevated-decks-mix-by-ear.mdx`. Final frontmatter (title, date,
  summary, tags), so publishing is a `git mv` with no other changes. Nothing under
  `docs/` is read by `src/lib/posts.ts`.
- **Voice:** matches the published groovebox post: first-person, plain English,
  one design idea and one engineering lesson, code only where it shows the lesson.
- **Sound City: "Lighting a room without losing the data"** (about 700–900 words). Covers:
  the design system's ban on glow and the rig as its one sanctioned exception, with
  written invariants; the contrast ceiling (the floor behind text can only rise from
  luminance 0.0031 to 0.0092); the broadcast clock (state computed from the wall
  clock, so everyone sees the same look and a reload rejoins mid-show); motion safety
  written as rules; round two, from a neon sign to a room in one-point perspective.
  WebGL gets one short section at most. Two or three before/after images, copied from
  sound-city's `docs/screenshots/light-rig-2/` into
  `docs/blog-drafts/images/sound-city/`. They move to `public/blog/` when the post is
  published.
- **Elevated Decks: "Teaching people to mix by ear"** (about 800–1,000 words). Covers:
  why Sync never earns lesson credit; your crate is your own music (the two-way
  `.ebpm` handoff and why `@elevated-bpm/core` was extracted); lessons checked
  against what you actually play, growing to three Arcs; Coach Replay, which reviews
  a mix from its Set Log rather than its audio; and the `requestAnimationFrame` rule.
  It links to the groovebox post and uses the three plates as images. Include
  `{/* EMBED: drift demo — owner decides */}` where an interactive demo would go.
- Every claim traces to the source repo's docs or code, under the same rules as case
  studies. No usage numbers, performance figures, or "launched" language.
- The `date` in each draft's frontmatter is a placeholder that the owner sets when
  publishing.

### Documentation

- `CONTEXT.md` featured list and ADR 0002 mapping: add elevated-decks ("two-deck DJ
  booth"), as the 2026-12-05 spec says. Change Sound City's entry to "club flyer under a
  light rig". This is a deliberate change to an established decision, so ADR 0002
  says why.
- `docs/GLOSSARY.md`: update the Chameleon tile examples if they list motifs.

## Testing Decisions

- TDD. Each test is written first and fails before the change that makes it pass.
  Test what's rendered, not SVG structure, class names, or keyframes.
- **Sound City tile:** extend the existing tile coverage. Assert that the tile still
  renders one link to `/work/sound-city` with the Bebas Neue display face; decorative
  art is hidden from assistive technology; reduced motion shows the static art with no
  running animations; hovering or focusing the index row crescendos the tile; one
  crescendo at a time; and the record's accent is still `#ffb000`. Verify the
  12°/s cap and the absence of beat-rate animation by reading animation durations
  and keyframe angles in the browser, and record the result as evidence rather than
  as an assertion on keyframes.
- **Sound City case study:** `/work/sound-city` shows the new rig plate with its alt
  text and caption, keeps the queue plate, and renders the rewritten result story.
  Old URL, metadata, social image, and sitemap entry are unchanged.
- **Elevated Decks:** the 2026-12-05 spec's seams 1–3 apply unchanged, with three
  plates instead of two. Seam 1's fixture puts elevated-decks right after
  elevated-bpm.
- **Blog drafts:** a test (or an existing `posts.spec.ts` case) shows that
  `docs/blog-drafts/` files aren't picked up by `getAllPosts` and don't appear in
  RSS or the sitemap. Both drafts parse with the real frontmatter validator.
- **Visual proof:** inspect both tiles and all new plates in a real browser at 390,
  768, and 1440px, plus the five-tile wall. Record captures under
  `docs/verification/showcase-refresh/`. Agent inspection never checks off an
  owner-approval criterion.
- `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` pass for every
  ticket.

## Tickets

Ticket files live in [`issues/showcase-refresh/`](../issues/showcase-refresh/README.md).

| # | Ticket | Branch | Blocked by |
| --- | --- | --- | --- |
| 01 | Sound City: result story and rig plate | `feat/sound-city-rig-refresh` | — |
| 02 | Sound City: Violet haze rig tile | `feat/sound-city-rig-refresh` | 01 |
| 03 | Elevated Decks: record, review notes, three plates | `feat/elevated-decks-onboarding` | owner's demo URL |
| 04 | Elevated Decks: booth tile and case-study artwork | `feat/elevated-decks-onboarding` | 03 |
| 05 | Elevated Decks: copy review, publish, feature, verify | `feat/elevated-decks-onboarding` | 04 |
| 06 | Blog drafts for both apps | `docs/showcase-blog-drafts` | 01, 03 |

The Sound City and Elevated Decks tracks are independent and can run in parallel.

## Out of Scope

- Porting Sound City's WebGL rig, its look cycle, or its broadcast clock into the tile.
- Changing Sound City's pitch, problem or build story, stack, palette, invitation,
  slug, or review-queue plate.
- Captures of the running apps as case-study plates (plates stay SVG drawings). Blog
  images may be captures.
- Publishing either blog post, adding a `draft` field to the post schema, or building
  an interactive blog embed.
- Birdsview ticket 03 or any other Birdsview work, beyond merging the shared doc edits.
- Changes to the sound-city or elevated-decks repositories, including Vercel setup.
- Current Transmission, the more-projects rail, and wall layout changes.

## Open Questions for Owner Review

- The Elevated Decks production URL (precondition for ticket 03).
- The Elevated Decks invitation and pitch (open since the 2026-12-05 spec).
- The rewritten Sound City result story.
- Rendered art approval: the Sound City rig tile and plate; the Elevated Decks booth tile
  and three plates.
- Blog draft edits and publish dates.
