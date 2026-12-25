<!-- Cover Page (Excluded from 10-page content limit per STACK 2026 rules) -->

# LearnNexus: A Persistent Virtual Campus for Collaborative Project-Based Learning

> **Historical competition artifact:** Prepared for STACK 2026. The repository contains a proposal PDF and signed-declaration file, but no submission receipt or result was found. This document is not the current product status report; see [`MILESTONES.md`](MILESTONES.md).

**STACK 2026 Semifinal Proposal**  
**Challenge Case:** Case 1: Smarter Campus and Learning  
**Team:** SibukTA (STMIK LIKMI, Bandung)  
**Team Members:** Edgi Axel Limandibrata (Team Leader), Deffa Kiane Basyar, Jonathan Lukas Wijaya, Khaerul Husnaen  
**Live Prototype:** [https://learnnexus-nine.vercel.app](https://learnnexus-nine.vercel.app)  
**Source Repository:** [https://github.com/edgiaxel/LearnNexus](https://github.com/edgiaxel/LearnNexus)  
**Submission Date:** 30 November 2026

> *Original formatting note: the cover, references/disclosures, and declaration were treated as outside the body-page limit in the team's STACK 2026 preparation. The official rules copy was removed from this repository; verify the organizer's current source before relying on a rule.*

---

## 1. Project and Team Identity

LearnNexus is a browser-based virtual campus built by Team SibukTA for STACK 2026 (Case 1: Smarter Campus and Learning). It connects academic course enrollment with persistent, database-backed 2D team studios so university students can coordinate semester projects without scattering context across chat apps, temporary video calls, and disconnected task trackers.

| Member | Student ID & Institution | Team Role | Primary Responsibilities |
|---|---|---|---|
| **Edgi Axel Limandibrata** | `2023130007`, STMIK LIKMI | Team Leader & Project Technical Lead | Product scope governance, full-stack React, TypeScript, and Phaser 3 engineering, Supabase migrations and 13-table RLS policies, Realtime sync, automated testing, CI/CD, and Vercel deployment |
| **Deffa Kiane Basyar** | `2023130015`, STMIK LIKMI | Product Concept & UI/UX Designer | Original LearnNexus concept, problem framing, Cozy Digital Campus visual direction and palette hierarchy, and student workflow and drawer ergonomics |
| **Jonathan Lukas Wijaya** | `2023130030`, STMIK LIKMI | Systems Architect | Application architecture, strict boundary between React UI and Phaser 3 spatial rendering, typed `eventBridge` flow, async-first persistence model, and relational database hierarchy |
| **Khaerul Husnaen** | `2023130021`, STMIK LIKMI | Visual Asset Curator & Environment Coordinator | 2D pixel-art tileset and character spritesheet sourcing, LimeZu non-commercial license verification, asset inventory curation, and studio room furniture composition |

---

## 2. Problem and User Analysis

### 2.1 Problem Context and Supporting Evidence

University group projects span weeks or full semesters, yet most student teams still piece together general-purpose tools: group chats for discussion, cloud folders for links, static Learning Management Systems (LMS) for announcements, and separate boards for tasks. When teammates work on different schedules outside class hours, task ownership fades inside long chat threads and group work feels repetitive and detached.

Two evidence sources ground this problem:

- **Academic literature:** A systematic review of online group projects in higher education by Donelan and Kear (2024) identified four recurring failure modes: uneven student participation, unclear project guidance, scheduling difficulties across teammates, and strained group relationships [1].
- **Peer student interviews:** Before designing LearnNexus, we interviewed university peers about their recent group projects. Students consistently described five everyday obstacles: struggling to delegate tasks clearly, communication errors across overlapping threads, teammates falling out of sync on what was done, fatigue from switching between too many apps, and an overall flat, unengaging collaboration experience in standard campus portals.

Temporary video rooms lose project state the moment a meeting closes, while conventional LMS portals list files and forms without giving student teams a shared place to work together.

### 2.2 Target Users

- **Primary users (`U-01`, University Students):** Active university students working in project-based courses (teams of 3 to 10 members) who need one persistent workspace for course alignment, task delegation, reference links, team brainstorming, and optional live presence.
- **Secondary users (`U-02`, Course Lecturers, Final Day / M8 roadmap):** Instructors who organize courses, assign student teams, publish project briefs, and review submitted deliverables.

### 2.3 Comparison Against Existing Alternatives

| Dimension | LearnNexus | Spatial Meeting Apps (Gather Town / WorkAdventure) | Conventional LMS (Canvas / Moodle) | Generic PM Tools (Trello / Notion) |
|---|---|---|---|---|
| **Academic course-to-team structure** | Relational `classes -> teams -> projects` hierarchy in PostgreSQL | Flat rooms with no native course or team enrollment model | Course and roster structure only; weak team project workspace | Ad-hoc pages with no enforced course boundaries |
| **Spatial presence and engagement** | Crisp 2D pixel-art studio, live avatars, 64 px proximity rings, floating chat bubbles | Strong spatial navigation, but meetings are temporary without built-in task tracking | None; menu-driven forms and static lists | None; document and card tables only |
| **Asynchronous persistence** | Core PostgreSQL CRUD (briefs, tasks, links, whiteboard, activity log) survives sessions | Relies on external embeds and third-party boards | Static forums and file drops; limited sprint visibility | Strong async boards, but detached from campus context and social presence |
| **Database-enforced isolation** | 13-table Postgres Row Level Security (RLS) isolates courses and teams at the DB layer | Room links or shared room passcodes | Role-based inside the LMS only | Manual workspace invitations |

---

## 3. Proposed Solution

### 3.1 Cozy Digital Campus Approach

LearnNexus combines a warm, WCAG AA-accessible React interface (Cozy Digital Campus: `#F7F4EC` parchment cream canvas, `#FFFFFF` cards, `#4A6B46` sage actions, `#30343B` charcoal copy) with an isolated 2D pixel-art team studio. Every productivity tool opens inside a focus-trapped HTML drawer anchored beside the mounted studio canvas, so students keep spatial context while reading or editing project records.

### 3.2 Main Student Workflow (10 Steps)

1. **Enter LearnNexus (`UI-01`):** Visitors explore real studio previews on the public landing page, sign in via three labeled Demo Mode profiles (`Nadia` Team Leader, `Bima` Team Member, `Rani` Unassigned Guest), or create a personal Supabase Auth student account.
2. **Choose or create an Academic Space (`UI-02`):** Demo users inspect enrolled courses (`IF-4031 Software Engineering Studio`, `IF-3210 Human-Computer Interaction`) or an explicit unassigned empty state (`Rani`). Personal accounts can launch up to 5 custom team spaces via `+ Create New Space`.
3. **Enter the 2D studio (`UI-03` / `UI-04`):** Students spawn into their team's pixel-art studio rendered with nearest-neighbor scaling. First-time personal accounts receive a 4-step interactive Studio Guide modal.
4. **Navigate and discover workstations:** Students move with `WASD` or Arrow keys around furniture collisions. Walking near any of the 4 stations reveals `[E] Open ...` (compact screens provide direct station buttons).
5. **Collaborate live in studio (`M6`):** Online teammates appear as animated avatars with 64 px proximity rings, a live occupancy roster, persisted `room_messages` chat, and 5-second floating speech bubbles.
6. **Review and edit Project Overview (`UI-05`):** Update project title, brief, and objectives, see live `In studio` teammate badges, and inspect trigger-backed `Recent Activity`.
7. **Delegate and track Sprint Tasks (`UI-06`):** Create, edit, filter, assign, update status, or delete tasks with per-task failure recovery (`Unsaved change`, `Retry save`, `Revert`).
8. **Curate safe Resource Links (`UI-07`):** Filter by category (`All`, `Docs`, `Design`, `Tools`, `General`), add, open, and remove validated `http(s)` links.
9. **Sketch on the Team Whiteboard (`UI-08b`):** Draw freehand on a 480x260 shared canvas (4 WCAG-checked ink colors, 2 stroke widths, Undo/Clear) and post or delete pastel sticky notes.
10. **Leave and return without data loss:** Reload the browser, switch accounts (`Nadia` to `Bima` and back), or return later; every project record stays saved in PostgreSQL.

### 3.3 Implemented vs. Planned Scope

To comply with STACK 2026 reporting rules, we separate working, verified functionality from planned work:

| Scope Category | Current Status | Included Capabilities |
|---|---|---|
| **Semifinal Prototype (M0 through M5.5 + Scoped M6/M9)** | **Implemented and tested** | `UI-01` Public landing showcase, Demo Mode, and personal Supabase Auth sign-up; `UI-02` Academic Spaces, RLS empty state, and self-serve `+ Create New Space` RPC; `UI-03/04` crisp 2D studio and 4-step `StudioGuideModal`; `UI-05` editable Project Overview and trigger-backed `activity_logs`; `UI-06` full Sprint Tasks CRUD with M3 failure recovery; `UI-07` safe HTTP(S) Resource Library CRUD; `UI-08b` shared Team Whiteboard (canvas strokes + sticky notes); Scoped `M6` Realtime avatars, proximity rings, room chat, and speech bubbles; lazy Phaser and vendor bundle splitting |
| **Final Day and Post-Semifinal Roadmap (M7, M8, Remaining M9, M10, M6b)** | **Planned (not implemented)** | `UI-08` Lecturer Studio Management and lecturer RLS write policies (`M8`); multi-zone campus portals and runtime `workspace_layouts` editor (`UI-10`/`11`/`12`, `M7`); Deliverables submission and review workflow with Supabase Storage binary uploads (`UI-09`, remaining `M9`); avatar customization, institutional SSO, platform admin (`U-03`, `M10`); WebRTC proximity audio/video (`M6b`) |

### 3.4 Prototype Visual Evidence (`docs/evidence/screenshots/`)

- `01-entry-gateway.png` and `02-academic-spaces.png`: Entry Gateway (`UI-01`) with live Supabase badge and Nadia's enrolled courses (`IF-4031`, `IF-3210`) on `UI-02`.
- `03-studio-pixel-canvas.png`: Crisp 2D pixel-art studio (`UI-03/04`) displaying `[E] Open Sprint Tasks`.
- `04-workstation-overview.png`, `05-workstation-tasks-crud.png`, `06-workstation-resources.png`, and `07-workstation-whiteboard.png`: Focus-trapped React workstation drawers mounted beside the studio canvas.
- `08-unassigned-guest-empty.png`: Honest empty state for `Rani Kusuma (Demo)` verifying database-level RLS isolation.
- `09-multiuser-realtime-split.png`: Concurrent split-screen view of `Nadia` and `Bima` showing synchronized avatars, 64 px proximity cue, live chat bubbles, and persisted Studio Chat.

---

## 4. Technical Design

### 4.1 System Architecture

We isolate spatial rendering from application productivity UI. React 19 owns accessible screens, forms, and focus-trapped drawers. Phaser 3.88.2 operates solely inside `PhaserHost.tsx` and `CampusScene.ts` for tilemaps, collision, avatar motion, and workstation proximity. A typed pub/sub `eventBridge.ts` passes interaction and chat-bubble events between the two layers. Supabase PostgreSQL with Row Level Security remains the authoritative data store so students can complete work asynchronously even if Realtime disconnects.


### 4.2 Technology Stack and Bundle Optimization

- **Frontend shell:** React `19.1`, TypeScript `5.8`, Vite `6.2` (`vite v6.4.6` production builds), and Tailwind CSS v4 (`src/styles/index.css`).
- **2D spatial engine:** Phaser `3.88.2`, lazy-loaded via `React.lazy` and `<Suspense>` so visitors on `UI-01` and `UI-02` never download engine code until entering a studio. Configured per ADR-012 with `pixelArt: true`, `antialias: false`, `roundPixels: true`, `FilterMode.NEAREST`, integer camera zoom (`3` desktop, `2` compact), and CSS `image-rendering: pixelated; crisp-edges`.
- **Backend and security:** Supabase Auth, `@supabase/supabase-js` v2, 13-table PostgreSQL with RLS, `SECURITY DEFINER` membership helpers, column-level write grants, URL protocol check (`url ~* '^https?://'`), `create_student_workspace` atomic RPC, and trigger-backed `activity_logs`.
- **Hosting and CI:** Vercel (`vercel.json` SPA rewrites plus `nosniff`, `DENY` framing, and referrer headers) and GitHub Actions (`.github/workflows/ci.yml` running `typecheck`, `test:unit`, and `build`).

Measured from `npm run build` on the current M5.5 baseline (`103` modules transformed in `6.65 s`):

| Bundle Chunk | Purpose | Raw Size | Gzip Size | Load Timing |
|---|---|---|---|---|
| `index-*.js` + `index-*.css` | App shell, `UI-01`/`UI-02`, drawers, services, styles | `263.38 kB` | `56.97 kB` | Initial page load |
| `vendor-react-*.js` | React 19, React DOM, Scheduler | `223.19 kB` | `69.21 kB` | Initial (cached) |
| `vendor-supabase-*.js` | `@supabase/supabase-js` v2 client | `230.52 kB` | `60.07 kB` | Initial (cached) |
| **Initial load total** | **All assets needed for Entry & Spaces** | **`717.09 kB`** | **`186.25 kB`** | **Before studio** |
| `PhaserHost-*.js` + `vendor-phaser-*.js` | Phaser 3.88.2 engine, scene, map data | `1,511.73 kB` | `347.75 kB` | Lazy on studio entry |

### 4.3 Relational Data Model and Security Boundaries

Three ordered SQL migrations define `13` public tables plus the self-serve onboarding RPC:

- **Core academic and workspace tables (9):** `profiles`, `classes`, `class_members`, `teams`, `team_members`, `projects`, `tasks`, `resources`, `workspace_layouts`.
- **Collaboration and audit tables (4):** `room_messages` (append-only team chat), `whiteboard_notes` (pastel sticky notes), `whiteboard_strokes` (JSON polyline strokes), and `activity_logs` (immutable audit entries written exclusively by the `log_project_activity()` database trigger).
- **RLS and RPC enforcement:** All 13 tables enable RLS and revoke `anon` privileges (`SQLSTATE 42501`, 0 rows returned). Students read and mutate only their own team rows (`Nadia`: 2 classes; `Bima`: 1 class; `Rani`: 0 classes). Cross-team updates, `javascript:` URLs (`SQLSTATE 23514`), client `activity_logs` inserts, and demo/anonymous calls to `create_student_workspace` fail at the PostgreSQL layer.

---

## 5. Development Plan

### 5.1 Milestone Progress

| Milestone | Scope | Status | Verification Record |
|---|---|---|---|
| **M0 to M1** | Shared `UI_CONTRACT.md`, Cozy tokens, React shell, isolated ADR-012 Phaser 3 scene, `eventBridge` | **Completed** | `8/8` E2E specs; single-canvas 1x/2x sharpness verified |
| **M2 to M2.5** | Entry (`UI-01`), Academic Spaces (`UI-02`), live Supabase panels (`UI-05` to `07`), WCAG AA fixes | **Completed** | `14/14` E2E specs; live Auth and Postgres reads/writes |
| **M3** | Session-expiry guards, per-task `Unsaved change`/`Retry save`/`Revert`, 4-actor RLS, unit suite | **Completed** | `18/18` E2E specs, `11/11` unit tests, `4/4` RLS actors |
| **Scoped M6 + M9** | Multi-user Realtime avatars, 64 px proximity rings, room chat bubbles, full Task/Brief/Resource CRUD, `activity_logs`, Whiteboard (`UI-08b`) | **Completed** | `22/22` E2E specs, `17/17` unit tests, `4/4` RLS actors across 13 tables |
| **M4** | Lazy Phaser and vendor chunking, Vercel security config, CI workflow, QA audit, 9 screenshots, 1080p video captures | **Completed** | `26/26` E2E specs, `17/17` unit tests, `0` secrets in client bundle |
| **M5 + M5.5** | Production Vercel deploy, public landing showcase, personal Auth sign-up, `create_student_workspace` RPC, `StudioGuideModal`, Semifinal pack | **Completed / Submitting 30 Nov** | `typecheck` PASS, `27/27` unit, `4/4` RLS + RPC guards, `28/28` E2E, `103` modules, live URL verified |

### 5.2 Member Contributions

- **Edgi Axel Limandibrata:** Built the React/TypeScript/Phaser 3 codebase, implemented all 3 Supabase migrations, 13-table RLS policies, and the `create_student_workspace` RPC, wired Supabase Realtime presence/chat/whiteboard sync, authored automated unit/RLS/Playwright test suites, configured GitHub Actions CI, and published the live prototype on Vercel.
- **Deffa Kiane Basyar:** Originated the LearnNexus idea, conducted peer problem conversations, defined the Cozy Digital Campus visual tone and screen flow hierarchy, and guided usability decisions across the entry gateway, space cards, and contextual drawers.
- **Jonathan Lukas Wijaya:** Architected the separation between React UI and Phaser 3 spatial rendering, specified the `eventBridge` event contract, designed the asynchronous-first persistence model, and structured the academic-to-team relational data model.
- **Khaerul Husnaen:** Sourced and evaluated 2D pixel-art tilesets and character spritesheets, verified LimeZu Modern Interiors non-commercial licensing (`assets/LICENSE.txt`), cataloged studio props, and shaped the studio room asset layout.

### 5.3 Planned Final Day Build Tasks (19 December 2026)

Consistent with STACK 2026 Final Phase rules, Team SibukTA keeps three substantive implementation tasks for the Final Day build session on top of our verified semifinal baseline:

1. **Lecturer Studio Management (`UI-08`) and role-scoped RLS (`M8`):** Add migrations granting `class_members.role = 'lecturer'` write policies, seed a demo lecturer profile, and build `UI-08` so instructors can create teams, assign student rosters, and push briefs or starter tasks into team studios.
2. **Multi-Zone Campus Portals and configurable layouts (`UI-10`/`11`/`12`, `M7`):** Connect distinct pixel-art rooms (Main Hall, Classroom Wing, Campus Library, Student Commons) to Team Studio Pods through Phaser doorway `PortalEvent` transitions and hydrate editable `workspace_layouts.config_json` room presets from PostgreSQL.
3. **Deliverables submission and review (`UI-09`) with Supabase Storage (`M9`):** Provision team-scoped Supabase Storage buckets with MIME/size validation and RLS policies, and build the `UI-09` Deliverables drawer supporting PDF/artifact uploads, submission states (`draft`, `submitted`, `reviewed`), and lecturer feedback notes.

---

## 6. Validation and Impact

### 6.1 Automated Engineering Verification

Every release gate runs against real TypeScript compilation, live Supabase PostgreSQL, and headless Chromium:

| Verification Check | Command | Verified Result (30 Nov 2026) |
|---|---|---|
| Static type safety | `npm run typecheck` | PASS (exit 0 across `src/`, `tests/`, configs) |
| Logic and guard unit tests | `npm run test:unit` | PASS (`27/27` tests across `13` suites: error mapping, route guards, safe URL parsing, whiteboard strokes, onboarding validators) |
| Live database RLS and RPC audit | `npm run test:rls` | PASS (`4/4` actors across `13` tables + `anon`/`demo` `42501` rejection on `create_student_workspace`) |
| End-to-end browser verification | `npm run test:e2e` | PASS (`28/28` Playwright Chromium specs: sharp pixels, focus traps, reload persistence, two-browser Realtime sync, M5.5 public onboarding) |
| Production build and live smoke | `npm run build` + live URL check | PASS (`103` modules, zero client secrets, `HTTP 200` and live Realtime verified at `learnnexus-nine.vercel.app`) |

### 6.2 Early Team and Peer Testing Feedback, Plus Quantitative Validation Plan

- **Team and informal peer testing (completed):** All four team members tested the deployed prototype end to end across desktop browsers, and we invited university friends to walk through the live application. Peers responded positively to the virtual campus concept and noted that the entry-to-studio flow felt clear and easy to navigate, while confirming that instructor tools and additional campus rooms will make the platform stronger in later iterations. Because this round was informal qualitative feedback rather than a timed study, we report no fabricated scores or percentages.
- **Structured usability protocol (planned for 7 to 16 December 2026):** During the product improvement window ahead of Final Day, we will run the 5-minute protocol prepared in `docs/USABILITY_TEST_SHEET.md` with 5 to 10 university students, measuring task completion rates, median completion times across 5 core tasks (`T1` to `T5`), 1-to-5 Likert clarity and persistence trust ratings, and friction logs to guide Final Day polish.

### 6.3 Expected Benefit, Risks, Privacy, and Sustainability

- **Expected student benefit:** Bringing course context, sprint delegation, reference links, shared sketching, and optional live presence into one URL removes constant app-switching, clarifies task ownership across asynchronous schedules, and makes semester group work feel collaborative instead of isolated.
- **Privacy and data protection:** Access control lives inside PostgreSQL RLS rather than client-side hiding. Zero `service_role` keys ship to browsers, external links require `http(s)` validation at both client and database layers, and all seeded demo accounts use fictional non-PII profiles.
- **Sustainability:** The core codebase is open-source under Apache License 2.0, hosted statically on Vercel with lazy-loaded Phaser chunks and an asynchronous-first PostgreSQL backend that stays well within managed free-tier quotas without requiring continuous 24/7 WebSocket occupancy.

| Risk | Concrete Mitigation |
|---|---|
| Realtime WebSocket drops on unstable campus Wi-Fi | Asynchronous-first persistence: all CRUD writes directly to PostgreSQL; `workspace:sync` and manual `Refresh` recover state cleanly |
| Unauthenticated or cross-team data leakage | 13-table RLS plus `SECURITY DEFINER` helpers verified automatically by `npm run test:rls` across 4 actors |
| Heavy 2D game engine slowing initial page load | `React.lazy` splits `PhaserHost` and `vendor-phaser` (`1,511.73 kB` raw) out of initial Entry and Spaces loads |
| Demo data clutter during live judging | Idempotent `supabase/seed.sql` resets starter rows cleanly without duplicates; personal accounts isolate custom spaces |

---

## 7. References and Declaration

*(Excluded from the 10-page A4 content limit per STACK 2026 Semifinal Proposal Requirements)*

### 7.1 Academic and Technical References

1. Donelan, H., & Kear, K. (2024). Online group projects in higher education: persistent challenges and implications for practice. *Journal of Computing in Higher Education*, 36, 435-468. [https://doi.org/10.1007/s12528-023-09360-7](https://doi.org/10.1007/s12528-023-09360-7)
2. React 19, TypeScript 5.8, Vite 6.2, Tailwind CSS v4, and Playwright (MIT / Apache-2.0 open-source dependencies pinned in `package-lock.json`).
3. Phaser 3 (`v3.88.2`, MIT License): [https://docs.phaser.io/api-documentation/3.88.2/class/game](https://docs.phaser.io/api-documentation/3.88.2/class/game)
4. Supabase JS v2 & PostgreSQL Row Level Security Documentation (Apache-2.0 / MIT): [https://supabase.com/docs/guides/database/postgres/row-level-security](https://supabase.com/docs/guides/database/postgres/row-level-security)

### 7.2 Third-Party Visual Assets and Licensing

- **LearnNexus source code:** Licensed under Apache License, Version 2.0 (`LICENSE`).
- **2D pixel-art sprites and interior tilesets:** LimeZu Modern Interiors Free Version ([https://limezu.itch.io/moderninteriors](https://limezu.itch.io/moderninteriors)), excluded from Apache 2.0 and governed strictly by `assets/LICENSE.txt` (permitted: non-commercial projects and non-commercial sprite editing; prohibited: commercial projects, commercial editing, or reselling sprites).
- **Spatial UI references:** Screenshots in `assets/1.png` through `assets/7.png` served strictly as external layout inspiration during early design and are not bundled runtime assets.

### 7.3 Material AI Assistance Disclosure

The following is the team's historical development disclosure for STACK 2026:

- **Zero runtime AI features:** LearnNexus contains zero runtime AI features (no LLM API calls, chatbots, or AI agents inside the application).
- **Development AI assistance:**

| AI Tool | Scope of Assistance | Human Team Verification and Ownership |
|---|---|---|
| Google Antigravity / Gemini coding models (AI coding assistants) | Code scaffolding, TypeScript refactoring, Supabase SQL migration and RLS drafting, Playwright E2E test authoring, and documentation drafting | Team SibukTA originated the concept, interviewed peers, defined the Cozy Digital Campus UX and architecture contracts, reviewed every migration, RLS policy, and diff, tested the live Vercel deployment, and verified final submission accuracy |

### 7.4 Appendix: Signed Declaration of Originality

The official STACK 2026 Declaration of Originality signed by all four Team SibukTA members (`submission/Declaration_Of_Originality.pdf`, dated Bandung, 30 November 2026) is appended immediately following this page in the final submission PDF.
