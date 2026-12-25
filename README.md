# LearnNexus

LearnNexus is a browser-based student workspace that combines a navigable 2D campus with persistent project tools for university teams. React renders the application and productivity panels; Phaser renders the campus; Supabase provides authentication, PostgreSQL, row-level security (RLS), and realtime features.

**Repository snapshot:** 25 December 2026. The source tree contains the features below. Runtime checks and the deployed demo were not rechecked for this documentation update.

## Current scope

| In the repository | Deferred or not implemented |
|---|---|
| Student entry and academic-space selection | Lecturer administration and grading |
| One navigable team studio with workstations | Multi-zone campus and layout editor |
| Project overview, task and resource CRUD | File uploads and deliverables workflow |
| Presence, studio chat, and shared whiteboard | Institutional SSO, admin operations, and video calls |
| Public signup, self-service spaces, and studio guide | Production readiness and scale validation |

Presence and realtime updates supplement PostgreSQL. They are not the persistence source of truth. See [the PRD](docs/PRD.md), [design](docs/DESIGN.md), and [architecture](docs/ARCHITECTURE.md) for details.

## Stack and layout

- React 19, TypeScript, Vite, Tailwind CSS, and Phaser 3.88.2.
- Supabase Auth, PostgreSQL/RLS, and Realtime through `@supabase/supabase-js`.
- `src/app/` and `src/components/`: application shell and React UI.
- `src/game/`: Phaser scene, map, and React bridge.
- `src/services/` and `supabase/`: data access, auth, realtime, migrations, and seed data.
- `tests/`: unit guards, RLS checks, and Playwright end-to-end cases.
- `video/` and `submission/`: semifinal video source and rendered artifacts.

## Local setup

Requirements: Node.js and npm compatible with the committed lockfile. The exact toolchain used for the last recorded project checks is historical; this documentation update did not install dependencies or execute project code.

```bash
npm ci
cp .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`. Use a disposable Supabase project with synthetic data for checks that access the database. Never put a service-role key in client configuration.

Available scripts:

| Command | Purpose | Environment |
|---|---|---|
| `npm run typecheck` | TypeScript check | Local dependencies |
| `npm run test:unit` | Unit guard tests | Local dependencies |
| `npm run build` | Typecheck and production build | Local dependencies |
| `npm run test:e2e` | Playwright browser flows | Configured app and disposable test data |
| `npm run test:rls` | Database authorization checks | Disposable Supabase project and test actors |

The RLS and end-to-end suites can create or change test records. Do not point them at a production or shared demo database.

## Demo and deployment

The source includes seeded demonstration profiles and one-click demo entry. Seed credentials and rows are test material, not real user accounts or production credentials. The seed script targets the configured Supabase project; review it before applying it.

Deployment configuration is in [`vercel.json`](vercel.json). The repository has previously recorded a Vercel demo at [learnnexus-nine.vercel.app](https://learnnexus-nine.vercel.app), but availability, deployed version, account safety, and current behavior have not been checked in this update.

## Documentation and evidence

- [PRD](docs/PRD.md): product scope and requirements.
- [Design](docs/DESIGN.md): visual and interaction specification.
- [Architecture](docs/ARCHITECTURE.md): current technical structure and safe commands.
- [Milestones](docs/MILESTONES.md): historical verification and deferred scope.
- [Asset inventory](ASSET_INVENTORY.md): third-party asset boundaries.
- [Semifinal proposal](docs/PROPOSAL_SEMIFINAL.md): historical competition artifact; submission receipt is not verified here.
- [Engineering report](docs/REPORT.md): dated verification record, not a current test result.

## License and media

Application source is under [Apache-2.0](LICENSE). Included LimeZu pixel-art assets have separate non-commercial terms in [`assets/LICENSE.txt`](assets/LICENSE.txt); they are excluded from the source license. Review those terms before commercial use. Team names, voices, images, and other media require contributor permission before portfolio reuse.
