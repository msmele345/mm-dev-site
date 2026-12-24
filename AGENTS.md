## WHAT — Stack & Structure
- Project Name: mm-dev-site (Site to Showcase Development Work in Galley and Blogging)
- Next.js React 19
- Vercel for CI/CD
**One-liner:** Site to Showcase Development Work in Galley and Blogging. The gallery is visually stunning and eye catching, just like the projects that it will showcase.

# Project Overview and Plan:
See issues for planned work slices
See `GLOSSARY.md` for project vocabulary. Use its terms in issues, ADRs and code

## Agent Orientation
- Domain: personal portfolio + blog. Owner: Mitch Mele (github: msmele345).
- Skills to consult during implementation: `frontend-design`, `vercel:nextjs`,
  `vercel-react-best-practices`, `web-design-guidelines`.
- Source projects live as siblings in `~/a_workspace/` — their CONCEPT/PRD/README docs
  are the raw material for case-study copy.
- ADRs recording these decisions live in `docs/adr/`; vocabulary in `GLOSSARY.md`.

## Product

mm-dev-site is Mitch Mele's personal portfolio and development blog.

The site should feel like a showcase rather than a conventional portfolio template:
high-contrast, visually memorable, and expressive enough that each featured project
can carry its own identity.

## Experience Model

The site has two visual layers:

1. **Chrome** — the shared navigation, Site intro, blog, contact, and footer. It uses an
   ink-black background, white typography, and electric-lime accents.
2. **Chameleon tiles** — featured-project cards that become miniature versions of the
   projects they represent. Each tile has its own art direction while remaining part
   of the same project wall.

Featured projects:

- **elevated-bpm** — groovebox
- **elevated-decks** — two-deck DJ booth
- **birdsview** — painted-miniature globe
- **terminal-one** — trading terminal
- **telescope** — star field
- **sound-city** — club flyer under a light rig

## Product Principles

- The work should be experienced visually, not merely listed.
- Project personality belongs inside the tiles and case studies.
- Shared chrome remains visually consistent and lets project identities stand out.
- Motion enhances the experience but never carries essential information.
- Reduced-motion users receive deliberate static artwork, not a degraded experience.
- Case-study copy should be grounded in each source repository's actual documentation.
- Curated project content remains useful when external services are unavailable.

## Architecture Commitments

These are established decisions, not defaults to reconsider during individual issues:

- Next.js App Router with React 19
- Vercel deployment
- In-repository MDX blog
- Curated project content files
- GitHub metadata added at build time only
- No runtime GitHub API dependency
- No headless CMS for v1
- No light/dark theme toggle for v1
- A curated, ordered selection of fully themed featured projects (initially four), followed by an independently curated lighter more-projects rail

See [`docs/adr/`](docs/adr/) for the decisions and their rationale.

## Motion Model

Chameleon tiles use three states:

- **Static** — frozen, legible artwork for reduced-motion users
- **Ambient** — subtle idle motion
- **Crescendo** — the active state triggered by hover or keyboard focus on the
  tile or its Site intro index row, or the established mobile interaction

Only one tile should crescendo at a time.

## Content Provenance

Source projects live as sibling repositories under `~/a_workspace/`.

When writing case-study content:

1. Read that project's `CONCEPT.md`, PRD, README, or equivalent design documents.
2. Treat those documents as raw material rather than inventing claims.
3. Keep curated copy in this repository as the site's presentation-layer source of
   truth.
4. Do not make unsupported claims about production use, performance, or outcomes.

## Sources of Truth

Use the narrowest applicable source:

1. The selected file in [`issues/`](issues/) — task scope, dependencies, and
   acceptance criteria
2. [`docs/adr/`](docs/adr/) — architectural and product decisions
3. [`GLOSSARY.md`](GLOSSARY.md) — domain terminology
4. [`docs/plan/plan-history/map.md`](docs/plan/plan-history/map.md) — planning history
   and overall destination
5. This file — product context, implementation workflow and repository rules
6. [`README.md`](README.md) — setup and developer commands

If documents disagree, stop and resolve the contradiction instead of silently
choosing one.

## Scope Discipline

Work against one selected issue at a time.

- Implement only that issue's acceptance criteria and required enabling work.
- Do not pull later-issue functionality forward merely because it is adjacent.
- Preserve explicit v1 exclusions.
- Update an ADR when deliberately changing an established decision.
- Do not use this file as a running task log.


## Cadences to follow:
1. TDD on any new feature code or bug fixes. Use Test Driven Development whenever possible
2. Red green refactor. Reference the /tdd skill and follow it
3. Always check off the tracer bullets from an issue or ticket that were completed in a session.
4. Before finishing a task, review the relevant context docs and ensure there are no stale or missing references.


# Git Strategy and Instructions
- Create feature branches off of main for each new feature or task. Name branches using the format `feat/short-description` (e.g., `feat/spotify-integration`).
- Git Strategy is Git Flow with the following branches:
    - `main` - production ready code
    - `feat/*` - individual feature branches created from main, merged back into main when complete (merges done by the user)
    - `release/*` - created from main when preparing for a release. This is done by me unless I request you the agent to do it.
- PRs should be used to merge feature branches into main. PRs should be reviewed and approved by me before merging.
- **Merge method depends on the target branch** (this matters — getting it wrong breaks branch ancestry):
    - `feat/* → main`: **Squash and Merge** — keeps main's history clean, one commit per feature.
    - `release/* → main` **Create a Merge Commit (`--no-ff`), NEVER squash.** Squash-merging into main collapses the shared commits into a brand-new commit with no ancestry link, so Git's merge base for the *next* release stays stuck at the old point and every changed file surfaces spurious `add/add` conflicts. A real merge commit preserves ancestry and keeps subsequent releases conflict-free.
- Commit messages should follow best practices and use the format: (feat:, chore:, fix:, docs:, refactor:) Examples:
    - `feat: add new widget for genre breakdown`
    - `chore: minor tasks like updating dependencies or fixing typos`
    - `fix: resolve bug in Spotify API integration`
    - `docs: update README with setup instructions`
    - `refactor: service layer redesign`




<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
