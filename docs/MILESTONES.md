# Milestones and current state

**Updated:** 25 December 2026

This is a short delivery record. “Implemented” means source is present; test results below are historical records from the dates shown, not a fresh check. Current demo health and competition submission status are unknown.

## Delivery record

| Milestone | Scope | Repository state |
|---|---|---|
| M0 | Shared product, design, and technical contracts | Complete in project history |
| M1 | React/Vite shell, Phaser lifecycle, map, and bridge | Complete in project history |
| M2 / M2.5 | Student entry, academic spaces, studio, core panels, and rendering | Complete in project history |
| M3 | Persistence, session handling, and write recovery | Complete in project history |
| M4 / M5 | Quality integration, CI, deployment configuration, and evidence | Completed historically; current deployment not checked |
| M5.5 | Public student signup, self-service spaces, and studio guide | Source present; historical verification recorded 30 Nov 2026 |
| Scoped M6 | Presence, studio chat, and realtime collaboration | Source present; this is not the full future M6 scope |
| Scoped M9 | Project overview, tasks, resources, and team whiteboard | Source present; uploads and deliverables remain deferred |
| M7 | Multi-zone campus and runtime layout editor | Planned |
| M8 | Lecturer administration and grading | Planned |
| M10 remaining | Institutional SSO, avatar picker, admin operations | Planned |

## Historical verification

The 30 November 2026 project record reports:

- `npm run typecheck` and `npm run build` passed.
- 27 unit tests, 4 RLS actors, and 28 Playwright E2E tests passed.
- A 103-module production build and a Vercel smoke test were recorded.
- Semifinal video renders were recorded at 1920×1080 and 1080×1920, each 114.50 seconds.

These results are documented in the prior [engineering report](REPORT.md), milestone notes, and [video artifacts](../submission/). They were not reproduced during the 25 December documentation update. Current live service state, deployed commit, and test-account safety still need a disposable-environment check.

## Competition and team status

The repo contains a proposal, video scripts, rendered videos, and a submission checklist. No submission receipt or final result was found in the inspected repository files, so submission and selection status are **unknown**. The old 30 November deadline has passed. Do not treat pending checklist items as current tasks without checking with the team.

Team and media permission for public portfolio use has not been confirmed in this record. Third-party pixel art remains restricted by [`assets/LICENSE.txt`](../assets/LICENSE.txt); the source code license does not override it.

## Next gates

1. Run typecheck, unit tests, and build with the locked toolchain.
2. Use a disposable Supabase project and synthetic actors to verify RLS, RPC, and role isolation.
3. Smoke-test the student journey only against a safe demo environment; capture dated results.
4. Confirm contributor/media permissions and asset terms before portfolio publication.
5. Reconcile still-open GitHub issues with the code and this milestone record. No remote issue status was changed here.
