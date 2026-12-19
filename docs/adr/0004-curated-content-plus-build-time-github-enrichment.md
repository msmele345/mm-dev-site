# ADR 0004 — Curated content + build-time GitHub enrichment

Status: accepted — 2026-08-17. Amended 2026-12-17: added birdsview and elevated-decks. Amended 2026-12-19: private-source featured tiles show a curated tile ledger line in place of live stats.

## Context

Of the showcased projects, only elevated-bpm, terminal-one, telescope, and sound-city
have public GitHub remotes (github.com/msmele345). birdsview and elevated-decks keep
their repositories private/unlinked, so their records omit `links.repo`; their
featured tiles show a curated **tile ledger** line (`PRIVATE SOURCE`, `LIVE DEMO`
when `links.demo` is set, and the first three curated stack chips) in place of live
stats. scholar has no remote; change-buddy and infra-as-code aren't git
repos. A purely API-driven site would drop them and surrender narrative control; a
purely hand-written site lets stats rot.

## Decision

- Every project is a **curated content file** (title, pitch, tile identity, screenshots,
  links, stack) — the owner controls the story.
- At **build time**, live stats (commit count, last-push date, language mix) are fetched
  from the GitHub API for repos with remotes and layered onto the curated data.
- **No runtime GitHub dependency.** Enrichment failures on public projects degrade
  gracefully to curated data alone with no stats line. Private-source featured tiles
  that omit `links.repo` show a curated tile ledger line drawn from the content file.

## Consequences

- Requires a `GITHUB_TOKEN` build env var for rate limits (a setup task).
- Stats freshness is bounded by build frequency; periodic rebuilds (cron/ISR) keep
  "last active" honest.
- The "more projects" rail can mix curated non-remote projects with selected live repos.
