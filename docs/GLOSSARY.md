# Glossary — mm-dev-site

Domain vocabulary for the site. Issues, ADRs, and code use these terms.

- **Chameleon tile** — a featured project's card on the home page, rendered as a
  mini-world in that project's own visual identity (painted-miniature globe, groovebox
  faceplate, two-deck DJ booth, trading terminal, star field, club flyer under a light
  rig). See ADR 0002.
- **Chrome** — everything around the tiles: nav, Site intro, blog, footer. Ink-black
  ground, white type, electric lime accent. See ADR 0003.
- **Site intro** — the compact home-page opening: an eyebrow, the page headline, one
  muted sentence, and an index with one row per featured project, in wall order, linking
  to its case study. Replaces "hero" for the home page; a case study's own opening
  artwork is still its hero.
- **Invitation** — an authored project's short curated verb phrase ("Make a beat"),
  shown in the Site intro index while the project is featured. Rail entries have none.
- **Current Transmission** — the compact home-page Chrome ledger immediately after the
  Project wall and before More projects. It carries three signals: manually curated **Now Building** and **Next
  Experiment** entries, plus a **Latest Dispatch** derived from the newest published
  blog post.
- **Wordmark** — the MITCH MELE brand mark set in the display face; appears in nav,
  tab title, and OG images.
- **Project wall** — the home-page section holding the ordered featured selection of chameleon tiles.
- **Case study** — a project's full page, continuing its tile identity: problem → build
  → result story, screenshots, stack badges, repo + demo links.
- **More-projects rail** — compact high-contrast list below the project wall for
  non-featured work (scholar, selected repos); smaller cards, no full theming.
- **Curated content file** — the hand-written source of truth for a project (pitch,
  identity, links, screenshots). See ADR 0004.
- **Enrichment** — build-time layering of live GitHub stats (commits, last push,
  languages) onto curated content. Never a runtime dependency.
- **Tile ledger** — the chrome-lime line shown on a private-source featured tile (a
  record omitting `links.repo`) in place of Enrichment: `PRIVATE SOURCE`, `LIVE DEMO`
  when `links.demo` is set, and the first three curated stack chips. Plain text from
  the curated content file, not a link or GitHub lookup.
- **Ambient state** — a tile's idle animation: subtle, low-frequency life.
- **Crescendo** — a tile's full-energy state on hover/focus, on the matching Site intro
  index row's hover/focus (or tap-and-hold / dominant-in-view on mobile). One tile at a
  time. See ADR 0006.
- **Static state** — the frozen tile art shown under `prefers-reduced-motion`.
