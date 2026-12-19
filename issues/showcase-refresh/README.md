# Showcase Refresh — Approved Tickets

Implement the [Sound City and Elevated Decks refresh spec](../../docs/sound-city-and-elevated-decks-refresh-spec.md). The owner approved this six-ticket breakdown on 2026-12-14.

Work the **frontier**: start a ticket only when all its blockers are complete. The
Sound City track (01–02) and the Elevated Decks track (03–05) are independent.
Ticket 03 waits for the owner's Elevated Decks production URL.

| Ticket | Branch | Blocked by |
| --- | --- | --- |
| [01 — Sound City result story and rig plate](01-sound-city-story-and-rig-plate.md) | `feat/sound-city-rig-refresh` | None |
| [02 — Sound City Violet haze rig tile](02-sound-city-rig-tile.md) | `feat/sound-city-rig-refresh` | 01 |
| [03 — Elevated Decks record, review notes, and plates](03-elevated-decks-record-and-plates.md) | `feat/elevated-decks-onboarding` | Owner's demo URL |
| [04 — Elevated Decks booth tile and artwork](04-elevated-decks-booth-tile.md) | `feat/elevated-decks-onboarding` | 03 |
| [05 — Publish and feature Elevated Decks](05-elevated-decks-publish-and-feature.md) | `feat/elevated-decks-onboarding` | 04 |
| [06 — Blog drafts for both apps](06-blog-drafts.md) | `docs/showcase-blog-drafts` | 01, 03 |
| [07 — Groovebox tile uses the shared tile meta](07-groovebox-shared-tile-meta.md) | `feat/groovebox-shared-tile-meta` | None |
| [08 — Every Project wall row lines up its art, index, and title](08-wall-subgrid-row-alignment.md) | `feat/wall-subgrid-row-alignment` | 07, owner approval (wall layout change) |
| [09 — Groovebox acid line faceplate](09-groovebox-acid-line-faceplate.md) | `feat/groovebox-acid-line-faceplate` | None (lands before 08) |

Follow the [project update guide](../../docs/project-update-guide.md), the TDD
cadence, and the feature-branch workflow. Record verification evidence in the ticket
being worked, with captures under `docs/verification/showcase-refresh/<ticket>/`.
Agent inspection never checks off an owner-approval criterion.

Follow-up polish from the 2026-12-18 production review lives in
[`polish/`](polish/README.md).
