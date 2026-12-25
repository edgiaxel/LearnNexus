# Architecture

**Snapshot date:** 25 December 2026. This describes the committed source layout and configuration. Runtime checks, live database state, and deployment health were not rechecked for this documentation update.

## System shape

| Layer | Implementation | Responsibility |
|---|---|---|
| Browser shell and UI | React 19, TypeScript, Vite, Tailwind CSS | Entry, academic spaces, panels, dialogs, and navigation |
| Spatial scene | Phaser 3.88.2 in `src/game/` | Map, movement, collisions, camera, avatars, and workstation interaction |
| UI/game boundary | `src/game/bridge/eventBridge.ts` | Typed events between React and Phaser |
| Data and identity | Supabase client in `src/lib/` and services in `src/services/` | Auth, academic/project operations, onboarding, and realtime |
| Persistence and authorization | Supabase PostgreSQL, SQL migrations, RLS | Durable records and database-side access control |

React owns all productivity UI. Phaser remains isolated to the spatial environment. PostgreSQL remains authoritative; Realtime provides presence and live notifications but does not replace durable reads and writes.

## Implemented in the repository

The source includes student entry, course/team selection, one studio map, project overview, task and resource operations, a shared whiteboard, realtime presence/chat, signup, self-service student spaces, and a studio guide. Migrations are in `supabase/migrations/`; `supabase/seed.sql` contains demonstration data. Their presence in the tree is not current runtime verification.

Deferred scope includes lecturer administration and grading, multi-zone maps/layout editing, binary uploads, institutional SSO, admin operations, and browser audio/video.

## Persistence and trust boundaries

- Browser configuration uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from `.env`; `.env.example` contains placeholders.
- Never put a service-role key in client code or `VITE_*` variables.
- RLS policies in migrations enforce access to database records. UI role checks are not a substitute for RLS.
- Demo identities and seeded rows are synthetic test material. Use a disposable Supabase project for tests and seed changes.
- Resource links are application records; file uploads are not part of the current source scope.
- Treat deployed configuration, live accounts, external service availability, and current authorization behavior as unknown until rechecked.

## Local commands

The following scripts are present in `package.json`:

```bash
npm ci
cp .env.example .env
npm run dev
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
npm run test:rls
```

`typecheck`, unit tests, and build use local dependencies. Playwright and RLS checks need a configured test environment; use disposable data because they can exercise writes. These commands were not run during this docs-only update.

## Verification record

The repository's historical milestone record reports typecheck, unit, RLS, build, and Playwright results through 30 November 2026. The exact results and original dates remain in [`MILESTONES.md`](MILESTONES.md) and [`REPORT.md`](REPORT.md). Do not present them as a 25 December result.

## Decisions to preserve

1. React owns productivity interfaces; Phaser owns spatial rendering.
2. Keep pixel-art nearest-neighbor rendering and integer-aligned camera behavior.
3. Keep Postgres as the persistence source of truth; Realtime may fail without losing the async workflow.
4. Keep the existing Supabase architecture unless a separately approved decision changes it.
5. Do not infer production readiness from a successful local build or a prior demo smoke test.
