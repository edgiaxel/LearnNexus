> **Current milestone:** M5.5 Public Demo Onboarding Completed & Deployed (`https://learnnexus-nine.vercel.app`)  
> **Overall status:** Track 1 M0–M5.5 + Scoped M6/M9/M10a complete & verified (`28/28` E2E, `27/27` unit, `4/4` live RLS actors across 13 tables, `103`-module lazy Phaser bundle split); M5.5 public landing, Supabase Auth signup, self-serve `create_student_workspace` RPC, and 4-step Studio Guide ready for semifinal judging and public use  
> **Semifinal deadline:** 30 November 2026, 23:59 WIB  
> **Last updated:** 30 November 2026  
> **Repository:** [edgiaxel/LearnNexus](https://github.com/edgiaxel/LearnNexus)

---
**Important:** Dont replace these, this is my template prompt.

$antislop $antislop-ui $antislop-code $antislop-human 

$caveman $ultracave 

[antislop](slashCommand;antislop) [antislop-ui](slashCommand;antislop-ui) [antislop-code](slashCommand;antislop-code) [antislop-human](slashCommand;antislop-human)

[caveman](slashCommand;caveman) [ultracave](slashCommand;ultracave) be brief, use less token.

Read `docs/` (PRD, architecture, latest milestone handoff/changelog) and inspect existing project code before acting.

Role: **Main Orchestrator** managing a multi-agent Git worktree workflow. Execute strictly in these phases:

1. **Prep & Shared Contract (on `main` BEFORE worktrees):**
   - Clean up stale worktrees/branches and verify `main` builds clean.
   - Lock shared contracts (`UI_CONTRACT.md`, shared types, API schemas, global theme, Navigation/Layout, and central router skeleton) on `main` so all worktrees inherit identical UI/navigation/state rules.
2. **Plan & Isolate:**
   - Run [/plan](slashCommand;plan) to split this milestone into isolated worktrees with strict, non-overlapping folder ownership.
   - Ban subagents from creating duplicate navbars, global layouts, custom themes, or editing central shared files directly.
   - Require every subagent to connect real DB/backend logic (zero mocks/hardcoded data) and output a brief `HANDOFF.md` (files touched, exported entry points, env/schema changes, caveats, what needs to do next) upon completion.
3. **Merge, Wire & Verify:**
   - Review subagent `HANDOFF.md` reports, merge branches into `main`, and centrally integrate all new features from each worktree.
   - Audit for zero mock/hardcoded data—everything must hit real database and backend endpoints.
   - Run Playwright CLI against localhost to verify end-to-end user flows, navigation consistency, and DB persistence. Fix any regressions.
4. **Docs Sync & Milestone Handoff:**
   - Update necessary documentation and remove temporary worktrees.
   - Write a concise HANDOFF.md for each milestone summarizing completed features, DB/API contracts, touched files, and next-milestone readiness for the next fresh session.

Remember check again to make sure theres a shared contract before doing the execution, each subagents can execute with the same rule, dont invent different rule from one another, make sure each subagents know each other what they do and you as the main orchestrator need to know what each subagents did. You as the orchestrator act as the audit to see works for each subagents and check their work if its aligned with the current project. If not you are alllowed to edit/fix/change so every work synced wth the current project.

### Current Milestone Target:

---

## 1. Project at a Glance

- **Full-scale vision:** A browser-based, multiplayer persistent virtual campus for collaborative university project-based learning — combining multi-zone configurable 2D campus maps, real-time multi-user presence, lecturer course/team/assignment management, and full project workspace tools (task CRUD, uploads, deliverables, timeline, whiteboard, activity log).
- **Semifinal prototype goal (Track 1, M0–M5):** Demonstrate the verified P0 vertical slice before 30 November 2026: student entry, assigned academic space selection, crisp 2D pixel-art studio navigation, interactive workstation panels, and durable Supabase Postgres persistence across sessions (with an optional scoped M6a real-time multi-user presence slice if approved before M5).
- **Current verified state (M0–M5.5 + Scoped M6, M9 & M10a):** Complete & tested on `main` and live at `https://learnnexus-nine.vercel.app` — lazy-loaded Phaser `3.88.2`, Cozy public landing showcase (`/previews/*.png`), self-serve Supabase Auth signup (`mailer_autoconfirm: true`), self-serve `create_student_workspace` SQL RPC + `CreateSpaceDialog`, 4-step `StudioGuideModal`, 3 demo accounts (`onAuthStateChange` + expiry guard), Academic Spaces selector, sharp 2D pixel-art studio (`campusStudioMap.json`, ADR-012) with live multi-user Supabase Realtime avatars (`Adam`/`Alex`/`Amelia`/`Bob`), 64px proximity cues, persisted `room_messages` chat + floating 5s speech bubbles, full Project Overview brief editing + trigger-backed `Recent Activity`, full Task CRUD + per-task unsaved/retry/revert resilience, Resource Library safe HTTP(S) add/delete, 4th Team Whiteboard (`UI-08b`) sketch canvas + sticky notes, CI workflow (`.github/workflows/ci.yml`), `LICENSE` (Apache 2.0 + LimeZu non-commercial exclusion), `vercel.json`, `4/4` live RLS actors across 13 tables (`npm run test:rls`), `27/27` unit tests (`npm run test:unit`), and `28/28` Playwright E2E specs (`npm run test:e2e`), plus `9` curated PNGs (`docs/evidence/screenshots/`) and `2` raw `1080p` H.264 demo captures (`recordings/`).
- **Gap to full-scale product:** P0 Semifinal Core (`F-001`–`F-009`) plus Scoped M6/M9 collaborative showcase, M4/M5 engineering/deployment deliverables, and M5.5 public onboarding (`Scoped M10a`) are verified. Multi-map/configurable campus (`M7`), Lecturer studio & class management (`M8` / `UI-08`), Supabase Storage binary uploads, Lecturer deliverables review (`UI-09`), WebRTC proximity audio/video, and avatar picker/admin ops (`M10` remaining) remain **Planned** for Final Day / post-semifinal delivery.
- **Links:** `PRD.md` / `DESIGN.md` / `ARCHITECTURE.md` / `ABSTRACT.md` / `REPORT.md` / `PROPOSAL_SEMIFINAL.md` / `TEAM_SUBMISSION_CHECKLIST.md`.

## 2. Milestone Overview

### Track 1 — STACK 2026 Semifinal Delivery (Due 30 Nov 2026)

| ID | Milestone | Outcome | Status | Exit criteria | Issues |
|---|---|---|---|---|---|
| M0 | Audit, Preparation & Shared Contract | Trustworthy starting point, locked `UI_CONTRACT.md`, Cozy design tokens, and runnable baseline | Completed | Local repo clean; shared contract locked on `main`; Tailwind tokens verified; subagent isolation ready | — |
| M1 | Foundation & Sharp Canvas Engine | App boots, single Phaser host, ADR-012 sharp pixel-art rendering, and typed event bridge | Completed | App builds; Phaser mounts once with `pixelArt: true`, `antialias: false`, integer zoom; `8/8` Playwright specs pass | GH-01, GH-02 |
| M2 | Core Workflow & Cozy Academic Space | Student navigates distinct 2D pixel-art studio and accesses live Supabase workstation panels | Completed | Distinct 2D pixel-art environment (`Interiors_free` / `Characters_free`); avatar controller; live Supabase panels; `14/14` E2E verified | GH-03, GH-04 |
| M2.5 | Design & Rendering Alignment | Cozy Digital Campus (pastel tokens, master design system, sharp canvas rendering rules) | Completed | `DESIGN.md` approved, tokens locked, `ENERGY 1 / RHYTHM 2 / MOTION 1` & sharp ADR-012 pixel-art config verified across desktop/mobile | — |
| M3 | Persistent Student Workspace | Project, tasks and resources load from durable Supabase Postgres; task status updates persist | Completed | Clean-context cross-user persistence (`Nadia -> Bima -> Nadia`), 4-actor RLS matrix, `11/11` unit tests, save/fetch failure recovery, and `18/18` E2E verified | GH-05 |
| M4 | Quality & Integration | Integrated P0 + Scoped M6/M9 demo is stable, sharp, code-split, and verified | Completed | `26/26` E2E (`m4-quality-audit.spec.ts` incl.), `17/17` unit, `4/4` RLS (`13` tables), `99`-module lazy Phaser split, zero secrets/em-dashes | GH-06 |
| M5 | Release / Demo | Shareable Vercel deployment, CI, screenshots, raw `1080p` recordings, and proposal draft ready; manual team tasks pending | Code, Deploy & Evidence Ready (Manual Submission Pending) | Live `https://learnnexus-nine.vercel.app` smoke-tested; `9` PNGs + `Take A/B` `1080p` MP4s captured; remaining manual team tasks tracked in `docs/TEAM_SUBMISSION_CHECKLIST.md` before 30 Nov 2026 | GH-07 |
| M5.5 | Public Demo Onboarding & Self-Serve Spaces (Scoped M10a) | Cozy landing showcase, public Supabase Auth signup, self-serve space creation RPC + dialog, and interactive 4-step Studio Guide | Completed | Real signup + `create_student_workspace` RPC (`is_demo` blocked `42501`, 5-space cap), `CreateSpaceDialog`, `StudioGuideModal`, `27/27` unit, `28/28` E2E, `4/4` RLS, and live Vercel deploy verified | — |

### Track 2 — Full-Scale LearnNexus Platform Roadmap (Post-Semifinal / Full Vision)

| ID | Milestone | Outcome | Status | Exit criteria | Feature IDs |
|---|---|---|---|---|---|
| M6 | Multi-User Real-Time Collaboration | Multiple users see each other move in real time inside a studio, with live occupancy, room chat bubbles, and synced updates | Scoped Showcase Verified (`VS-09`/`VS-10`); WebRTC Audio Deferred | 2+ browser sessions render live remote avatars (`Adam`/`Alex`/`Amelia`/`Bob`), smooth interpolation, proximity cues, room chat bubbles, and live Postgres sync via Supabase Realtime without blocking async persistence | F-011, FR-014 |
| M7 | Multi-Map Virtual Campus & Configurable Layouts | Navigable multi-zone campus (Main Hall, Classrooms, Library, Student Commons, multi-pod Team Studios) driven by configurable `workspace_layouts` | Planned | Portal/doorway transitions work across >=3 campus zones + team pods; layouts load dynamically from `workspace_layouts.config_json` with preset/config editing | UI-10, UI-11, UI-12 |
| M8 | Lecturer Studio & Academic Space Management | Lecturers create/manage classes, teams, student rosters, course materials, announcements, and assigned tasks | Planned | Lecturer role (`UI-08`) + RLS write policies verified; lecturer assigns students/tasks and publishes course materials visible to students in real time | F-010, FR-013, FR-015, UI-08 |
| M9 | Full Project Management, Uploads & Deliverables | Full task/project/resource CRUD, Supabase Storage file uploads, deliverable submission/review, timeline, activity history, and collaborative whiteboard | Scoped Showcase Verified (`VS-15` link CRUD + `VS-17` activity & whiteboard); Storage/`UI-09` Deferred | Students create/edit/delete tasks, edit briefs, add/delete links, track trigger-backed activity, and collaborate on shared whiteboard (`UI-08b`); Storage uploads, timeline view & lecturer review (`UI-09`) deferred to Phase 4 | F-006–F-008 (CRUD), F-012, UI-09 |
| M10 | Production Auth, Campus Operations & Hardening | Self-service onboarding, avatar customization, Platform Admin (`U-03`), institutional SSO/LMS readiness, and production observability | Scoped `M10a` Verified (`M5.5`); Avatar Picker, Admin & SSO Planned | Public signup + custom space creation + Studio Guide live in M5.5; avatar picker, admin oversight, SSO, and production monitoring planned | U-03, P2 Ops |

## 3. Milestone Details

### M0 — Audit, Preparation & Shared Contract

**Target window:** 25 November  
**Outcome:** A verified starting point with locked shared contracts, warm cream / soft pastel design tokens, and strict subagent worktree boundaries.

- [x] Connected GitHub repository identified and inspected (`edgiaxel/LearnNexus`).
- [x] Default branch and worktree inspected (clean `main` baseline).
- [x] Review and lock `UI_CONTRACT.md` on `main`: Cozy Digital Campus visual tokens (`#F7F4EC` warm cream, `#C9D7BA` soft sage, `#DAD2E9` lavender, `#F1D2BC` peach, `#30343B` dark text), shared TypeScript contracts, and router/navigation skeleton.
- [x] Verify `src/styles/index.css` warm cream background, typography, and crisp canvas CSS rules.
- [x] Verify `.env.example`, local `.env`, and Supabase project access.
- [x] Clean up any stale git branches or worktrees.
- [x] Enforce zero-mock rule and standard `HANDOFF_TEMPLATE.md` for all subagent tasks.

**Exit criteria:** Shared contracts locked on `main`; all worktrees inherit identical UI and navigation contracts without duplicate layouts or custom styling.

### M1 — Foundation & Sharp Canvas Engine

**Target window:** 25–26 November  
**Outcome:** A working browser application with crisp pixel-art rendering (ADR-012), single canvas lifecycle, and typed event bridge.

- [x] React + TypeScript + Vite app shell rendering the Cozy Digital Campus master layout.
- [x] Configure Phaser 3 in `src/game/createGame.ts` with ADR-012 sharpness parameters: `pixelArt: true`, `antialias: false`, `roundPixels: true`, nearest-neighbor filtering (`Phaser.Textures.FilterMode.NEAREST`), and integer zoom.
- [x] Map static pixel-art assets in `public/assets/` from `assets/Interiors_free` and `assets/Characters_free` (`processed-assets/phaser/{atlases,tilesets,characters}`).
- [x] Phaser host (`PhaserHost.tsx`) mounts exactly one canvas, handles resizing cleanly, and disposes resources on unmount without duplicate canvases or leaks.
- [x] Typed event bridge (`src/game/bridge/eventBridge.ts`) connects Phaser workstation events (`overview`, `tasks`, `resources`) with React drawer panels.
- [x] Build and typecheck pass cleanly (`npm run typecheck && npm run build`) and Playwright E2E suite (`npm run test:e2e`) passes `8/8`.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-01 | Sharp Canvas Host + Cozy Layout Shell | F-003, F-005 | GH-01, GH-02 | Completed | Single crisp pixel-art canvas mounts cleanly inside Cozy Digital Campus shell |

**Exit criteria:** App builds, Phaser mounts with zero blur on high-DPI/standard displays, single canvas verified in Playwright tests.

### M2 — Core Workflow & Cozy Academic Space

**Target window:** 26–27 November  
**Outcome:** Student moves from Entry Gateway through Academic Spaces into a distinct 2D pixel-art studio pod and interacts with live Supabase workstation panels.

- [x] Build `CampusScene.ts` with 2D pixel-art tiles and furniture from `assets/Interiors_free` (wood/tile floors, desks, collaborative tables, bookshelves, plants).
- [x] Implement player avatar using `assets/Characters_free` with 4-directional walking and idle animations, keyboard input (WASD / Arrows), and collision boundaries.
- [x] Implement proximity interaction detection ("Press [E] to open Workstation") around 3 distinct workstations: Project Overview Desk, Tasks Sprint Board, and Resource Library Shelves.
- [x] Build `EntryGateway.tsx` in Cozy Digital Campus visual system with honest profile selection (Team Leader, Member, Guest).
- [x] Build `AcademicSpacesSelector.tsx` with cozy cards, course directory, and team workspace entry.
- [x] Build Workstation Panels (`ProjectOverviewPanel`, `TasksSprintBoardPanel`, `ResourceLibraryPanel`) as warm drawer dialogs with zero mock data—loading directly from Supabase Postgres.
- [x] Verify panel open/close via keyboard [E], click, and UI close button without resetting avatar or scene context.
- [x] Run Playwright test suite to verify end-to-end journey (`14/14` passing).

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-02 | Cozy Entry → Academic Spaces → 2D Pixel Studio | F-001, F-002, F-003, F-004 | GH-03 | Completed | Student reaches distinct 2D pixel-art studio pod with avatar navigation |
| VS-03 | Workstation Proximity → Live Supabase Drawers → Return | F-005, F-006, F-007, F-008 | GH-04 | Completed | Interactive workstations open live Postgres drawers in Cozy Digital Campus style |

**Exit criteria:** Complete student journey works with distinct Cozy pixel-art environment, sharp rendering, live Supabase data, and passes all Playwright tests.

### M2.5 — Design Alignment & Canvas Rendering Quality

**Target window:** Aligned with M1/M2  
**Outcome:** Cozy Digital Campus visual direction, target information architecture, Gather Town 2.0 design references, and sharp canvas rendering configuration applied from the start.

- [x] **Visual direction:** Cozy Digital Campus (warm pastel palette `#F7F4EC` + welcoming 2D pixel-art virtual campus).
- [x] **Target information architecture:** Virtual Campus (Main Hall, Auditorium, Classrooms, Library, Commons), Academic Spaces, and Team Workspaces aligned with `PRD.md` and `DESIGN.md`.
- [x] **Gather Town 2.0 design reference review:** Visual and layout references (`assets/1.png` to `7.png`) applied for spatial navigation, room layouts, furniture placement, and side drawers; asset licensing rules respected (`assets/LICENSE.txt`).
- [x] **Canvas rendering quality:** Enforce ADR-012 (`antialias: false`, `pixelArt: true`, `roundPixels: true`, nearest-neighbor filtering, integer zoom, DPR awareness).
- [x] **Master design system:** Design tokens, accessible sans-serif typography, restrained geometry, subtle elevation, and drawer specifications from `DESIGN.md`.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-03.5 | Cozy Digital Campus & Canvas Sharpness Alignment | UI-01–UI-12, F-001–F-008 | — | Completed | Master design spec and sharp canvas rendering enforced |

**Exit criteria:** `DESIGN.md` serves as the unambiguous source of truth for UI, rejected futuristic directions are avoided, and canvas sharpness rules are verified.

### M3 — Persistent Student Workspace

**Target window:** 27–28 November  
**Outcome:** The demonstrator proves that useful project information survives leaving and returning, rendered crisply within the Cozy Digital Campus theme.

- [x] Supabase project and environment variables configured.
- [x] Initial SQL migration and fictional seed data committed.
- [x] Minimal class/team/project/task/resource schema implemented.
- [x] RLS enabled and tested for demo and authenticated sessions (`npm run test:rls`: 4 actors verified).
- [x] Project overview loads from Supabase Postgres.
- [x] Task list loads from Supabase Postgres.
- [x] Resource list loads from Supabase Postgres.
- [x] Task status update mutations write to Supabase Postgres.
- [x] Canvas sharpness configuration (ADR-012) verified in `createGame.ts`.
- [x] Full page refresh and leave/re-enter test verifies persisted data across clean browser sessions (`Nadia -> Bima -> Nadia`).
- [x] Save failure and fetch failure states reviewed (verified with HTTP 500 injection + `Unsaved change` / `Retry save` / `Revert`).

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-04 | Seeded team workspace data loads from Postgres | F-006, F-007, F-008, F-009 | GH-05 | Completed | Panels show real persisted records |
| VS-05 | Update → save → refresh → reload | F-007, F-009 | GH-05 | Completed | A changed value remains after a refresh |

**Exit criteria:** At least one durable data path is demonstrated end-to-end across a page reload or leave/re-enter cycle, and the canvas renders crisply without blur.

### M4 — Quality & Integration

**Target window:** 28–29 November (Completed 26 November 2026)  
**Outcome:** The integrated P0 + Scoped M6/M9 workflow is code-split, testable, sharp, accessible, and safe to demonstrate.

- [x] Playwright smoke test covers the primary student journey (`26/26` Chromium tests passing, including `m4-quality-audit.spec.ts` two-way chat, focus/keyboard navigation, responsive views).
- [x] Unit/component checks cover critical state and panel behavior (`17/17` tests across `8` suites).
- [x] Phaser mount/unmount, lazy chunk isolation (`vendor-phaser` deferred until Studio entry), and duplicate-canvas prevention verified.
- [x] Canvas rendering verified sharp on normal and high-DPI displays (`pixelArt: true`, `antialias: false`, integer zoom, `FilterMode.NEAREST`).
- [x] RLS membership checks verified across all 4 actors and 13 public tables (`npm run test:rls`).
- [x] Empty, loading, error and save-failure states reviewed.
- [x] Resource links checked (`https?://` + `rel="noopener"` verified in E2E and DB constraints).
- [x] Desktop/laptop (`1280x720`, `1024x700`) and compact (`390x844`) layouts checked with zero overflow or em dashes.
- [x] No secrets or service-role key in repository or `dist/assets/` client bundle.
- [x] All P0 + promoted Scoped M6/M9 acceptance criteria reviewed against PRD and `docs/REPORT.md`.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-06 | Integrated P0 + Scoped M6/M9 regression, chunking, accessibility, and access verification | F-001–F-009, F-011 | GH-06 | Completed | Repeatable student + multi-user journey with verified bundle split, accessibility, and RLS behavior |

**Exit criteria:** The demonstrator works repeatedly in the target browser, persistence is real, canvas rendering is sharp, and no known critical blocker remains.

### M5 — Release / Demo

**Target window:** 29–30 November (Code/Deploy/Evidence Prepared 26 Nov; Team Manual Submission Before 30 Nov, 23:59 WIB)  
**Outcome:** A live Vercel demo deployment, onboarding README, engineering report, proposal draft, usability protocol, and raw `1080p` evidence captures ready for final team review and submission.

- [x] Deployment target and project access confirmed (`zeenity/learnnexus` linked via Vercel CLI).
- [x] Production build deployed (`https://learnnexus-nine.vercel.app`, `vercel.json` SPA rewrites & headers).
- [x] Environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) configured without committing secrets.
- [x] Deployed URL opened and smoke-tested (`HTTP 200`, `Supabase connected`, lazy Phaser check, two-browser live chat PASS).
- [x] Demo account/entry instructions and idempotent `supabase/seed.sql` reset runbook documented (`README.md`).
- [x] Screenshots captured from the actual working application (`9/9` PNGs in `docs/evidence/screenshots/`).
- [x] Raw unedited `1080p` demo videos recorded (`recordings/take-a-single-user-core-crud-1080p.mp4` `64.40s` + `recordings/take-b-multi-user-splitscreen-1080p.mp4` `32.93s`).
- [ ] Real classmate usability test (`5-10` students) executed using `docs/USABILITY_TEST_SHEET.md` and real totals/quotes pasted into `docs/PROPOSAL_SEMIFINAL.md` Section 6 (team manual step).
- [ ] Member roles confirmed, signed Declaration of Originality (`https://s.id/DeclarationOfOriginalitySTACK2026`) appended, and Semifinal Proposal PDF exported (`<= 10` A4 content pages, team manual step).
- [x] Final under-2-minute `1080p` English video (`submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4`, `1920x1080`, `114.50s`, `30 fps`, `16.5 MB`) and vertical Reel (`submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4`, `1080x1920`, `114.50s`, `30 fps`, `13.4 MB`) authored with HyperFrames, cleaned 4-member English voiceover, ducked `BGM.mp3` mix (`45%` / `24%`), and burned-in captions.
- [ ] Submission links and files verified and uploaded before 30 November, 23:59 WIB.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-07 | Deploy and smoke-test the student & multi-user journey | F-001–F-009, F-011 | GH-07 | Completed | Public Vercel URL (`https://learnnexus-nine.vercel.app`) verified end-to-end against live Supabase |
| VS-08 | Evidence, Proposal, Video & Submission Package | Competition deliverables | GH-07 | Partially Completed (Video Renders & Technical Evidence Ready; Usability/Final Upload Pending) | Proposal draft, report, 9 screenshots, raw 1080p captures, and both rendered 114.50s MP4s (`16:9` + `9:16`) ready for team submission |

**Exit criteria:** The team completes usability testing, signs the Declaration, exports the Proposal PDF and edited <=2m video, re-seeds demo data if needed, and submits before 30 November 2026, 23:59 WIB.

### M5.5 — Public Demo Onboarding & Self-Serve Spaces (Scoped M10a)

**Target window:** 30 November 2026 (Completed)  
**Outcome:** Make the live deployment publicly usable with a Cozy web landing showcase, instant Supabase Auth registration, self-serve team workspace creation reusing the existing 2D studio map/avatar, and an accessible in-app Studio Guide without loosening strict RLS or polluting seeded demo accounts.

- [x] **Public Cozy Landing Showcase (`UI-01`, `CampusLandingShowcase.tsx`):** Verified real studio & workstation screenshots (`/previews/*.png`), interactive 4-workstation preview tabs, Demo vs. Personal comparison, studio controls guide, and honest Available Now vs. Planned for Final Day scope ledger (`ENERGY 1 / RHYTHM 2 / MOTION 1`).
- [x] **Self-Serve Supabase Auth Signup (`EntryGateway.tsx`, `authService.ts`):** `Create Personal Account` form mode (`signUpWithPassword`) with `mailer_autoconfirm: true` on `zftymjkcrdkhtshazzmw` for instant registration, keeping `<h1>Welcome to LearnNexus</h1>` and `demo-enter-btn` <-> `email-input` `Shift+Tab` invariant intact.
- [x] **Self-Serve Space Creation (`20261130000001_public_onboarding_space_rpc.sql`, `CreateSpaceDialog.tsx`):** `SECURITY DEFINER` `public.create_student_workspace(...)` RPC granted only to `authenticated`, blocking `is_demo = true` (`42501`), capping at 5 spaces (`22023`), deduplicating `classes.code`, and atomically creating course, team, project, `campus_studio_v1` layout, starter task, starter note, and starter chat message.
- [x] **Interactive 4-Step Studio Guide (`StudioGuideModal.tsx`, `App.tsx`):** Auto-opens once for new non-demo users (`localStorage` persisted), suspends Phaser keyboard capture while open, never blocks demo profiles, and reopens via `Studio Guide` button inside `<main>`.
- [x] **Full Regression & Onboarding Verification:** `npm run typecheck` PASS, `npm run test:unit` (`27/27`), `npm run test:rls` (`4/4` actors + `42501` RPC checks), `npm run build` (`103` modules), and `npx playwright test` (`28/28` passing including `m5b-public-onboarding.spec.ts`).

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-18a | Public Landing, Supabase Signup, Self-Serve Space RPC & Studio Guide | UI-01, UI-02, UI-03, Scoped M10a | — | Completed | Public visitor signs up, creates a custom course studio, completes 4-step guide, saves tasks, and reloads cleanly |

**Exit criteria:** Public signup, custom space creation, Studio Guide, and cross-reload Postgres persistence pass all automated unit, RLS, build, and Playwright E2E checks while keeping seeded demo spaces isolated.

---

### M6 — Multi-User Real-Time Collaboration (Track 2 / Optional Pre-M5 Spike: M6a)

**Target window:** Post-M3 optional spike (`M6a`) or Post-Semifinal Phase 1  
**Outcome:** Multiple teammates inhabit the same 2D studio simultaneously with live avatar movement, room occupancy awareness, and real-time task synchronization while preserving async-first Postgres persistence (ADR-007, ADR-013).

- [x] **M6a — Realtime Presence & Avatar Sync (Demo-Ready Slice):**
  - [x] Subscribe to a studio-scoped Supabase Realtime channel (`studio:${team_id}`) using Presence (who is online, display name, role, sprite key) and Broadcast (throttled `x`, `y`, `direction`, `anim` packets at ~12 Hz).
  - [x] Render remote players in `CampusScene.ts` using existing `public/assets/characters/` spritesheets (`Adam`, `Alex`, `Amelia`, `Bob`) with smooth client-side interpolation and crisp nametags.
  - [x] Add live room occupancy indicator in the studio HUD (`N online` + teammate list) and clean leave/disconnect cleanup.
  - [x] Subscribe to Supabase Realtime `postgres_changes` (and `workspace:sync` broadcast fallback) across tasks, project brief, resources, room chat, whiteboard, and activity so mutations appear live in other open clients.
  - [x] Verify with 2-context Playwright E2E test (`Nadia` + `Bima` in the same studio see each other move and see live task updates).
- [x] **M6b — Proximity Social Collaboration (Text Showcase Complete; WebRTC Deferred):**
  - [x] Proximity bubble detection between nearby avatars with subtle Cozy 64px sage visual ring (`avatar:proximity-peers`).
  - [x] Scoped studio text chat panel persisted in `room_messages` with floating 5s avatar speech bubbles (`avatar:chat-bubble`).
  - [ ] Evaluate optional WebRTC proximity audio/video only as a later P2 increment (deferred out of semifinal scope).

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-09 | Live Multi-User Avatars + Occupancy + Synced Tasks (`M6a`) | F-011, FR-014 | — | Completed | Two browser windows show live moving teammates and instant task-status sync |
| VS-10 | Proximity Interaction & Room Chat (`M6b`) | F-011 | — | Completed | Teammates standing near each other show proximity cues and exchange persisted studio chat + avatar speech bubbles |

**Exit criteria:** Two concurrent sessions share the same studio smoothly with zero duplicate canvases, graceful offline fallback (async Postgres still works if Realtime drops), and passing 2-context Playwright E2E tests.

### M7 — Multi-Map Virtual Campus & Configurable Layouts

**Target window:** Post-Semifinal Phase 2  
**Outcome:** Replace the single hardcoded studio map with a navigable multi-zone Virtual Campus and data-driven configurable room layouts (`workspace_layouts.config_json`).

- [ ] **Multi-Zone Campus Maps (`UI-10`, `UI-11`, `UI-12`):**
  - [ ] Build distinct pixel-art tilemaps for **Main Hall** (Reception, Campus Info Board, Auditorium entrance), **Academic Building / Classroom**, **Campus Library**, **Student Commons**, and **multiple Team Studio Pods**.
  - [ ] Implement doorway/portal zones in Phaser (`PortalEvent`) so avatars walk between campus zones and team pods without tearing down the React shell or losing auth/course context.
  - [ ] Add campus mini-map / fast-travel directory drawer aligned with `DESIGN.md` Cozy Digital Campus tokens.
- [ ] **Configurable Maps & Layout Engine:**
  - [ ] Refactor `CampusScene.ts` to hydrate map layers, collision bounds, spawn points, portals, and workstation placements dynamically from a typed `RoomMapConfig` stored in `workspace_layouts.config_json` (rather than static `campusStudioMap.json`).
  - [ ] Provide curated room layout presets (e.g., *Cozy Study Pod*, *Sprint War Room*, *Research Studio*) selectable by Team Leaders / Lecturers and persisted to `workspace_layouts`.
  - [ ] Add a bounded **Room Layout Customizer** allowing authorized users to reposition workstations/decor items on the tile grid with collision validation and Postgres persistence.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-11 | Multi-Zone Campus & Portal Navigation | UI-10, UI-11, UI-12 | — | Planned | Student walks from Main Hall → Academic Space → Team Studio Pod via portals |
| VS-12 | Data-Driven Configurable `workspace_layouts` | F-003, F-004 | — | Planned | Team changes room preset or workstation placement; layout persists across reloads |

**Exit criteria:** At least 3 distinct campus zones plus team pods are navigable via portals, all rendered under ADR-012 sharp pixel-art rules, and layout config changes persist in `workspace_layouts`.

### M8 — Lecturer Studio & Academic Space Management

**Target window:** Post-Semifinal Phase 3  
**Outcome:** Enable the Lecturer actor (`U-02`) end-to-end with `UI-08` Lecturer Studio Management, course/team/task administration, and rich Academic Space course features.

- [ ] **Database & RLS Expansion:**
  - [ ] Add Supabase migrations and RLS write policies granting `class_members.role = 'lecturer'` permission to manage their classes, teams, team rosters, projects, tasks, announcements, and course materials.
  - [ ] Seed a realistic demo lecturer account (`dr.sari.demo@learnnexus.edu`) and verify strict RLS boundaries (`tests/rls/verify-rls.mjs`) so students cannot mutate lecturer-only records.
- [ ] **Lecturer Studio Management (`UI-08`, `F-010`, `FR-013`, `FR-015`):**
  - [ ] Build `LecturerDashboard` / `LecturerStudioManagement` (`UI-08`) following `DESIGN.md` and `screens/ui_08_lecturer_studio_management/`.
  - [ ] Create/edit classes, create team pods, and assign/reassign students to teams.
  - [ ] Assign project briefs, milestones, and tasks directly to specific teams or across all teams in a class.
  - [ ] Publish course announcements, syllabus/learning materials, and assignment deadlines.
- [ ] **Academic Space Course Features:**
  - [ ] Expand Academic Space view beyond team entry to include Course Announcements, Shared Course Materials, Assignment Briefs, and Class Discussion threads.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-13 | Lecturer Class/Team/Roster Management (`UI-08`) | F-010, FR-013 | — | Planned | Lecturer creates a team and assigns students; student immediately sees the assigned pod |
| VS-14 | Lecturer Task/Material Publishing → Student View | F-010, FR-015 | — | Planned | Lecturer assigns a task & resource; student sees it live in their studio workstation |

**Exit criteria:** Lecturer workflows pass Playwright E2E and RLS verification; students remain strictly prevented from unauthorized class/team mutations.

### M9 — Full Project Management, File Uploads & Deliverables

**Target window:** Post-Semifinal Phase 4  
**Outcome:** Upgrade workstation panels from read-mostly P0 views into a complete collaborative project workspace with full CRUD, file storage, submissions, and history.

- [x] **Full Project & Task CRUD (`F-006`, `F-007`):**
  - [x] Students can create new tasks, edit title/description/assignee/due date/status, change status, and delete tasks via team-member RLS policies (`20261126000002_m6_m9_collab_pm.sql`).
  - [x] Team members can edit project overview title, description summary, and objectives inline with `"In studio"` roster indicators.
- [ ] **Resource Management & Supabase Storage Uploads (`F-008`, ADR-008):**
  - [x] Add/remove verified `http(s)` resource links persisted in Postgres.
  - [ ] Upload binary files (PDF, slides, images, docs) to team-scoped **Supabase Storage** buckets with size/MIME validation and RLS policies (deferred).
- [ ] **Deliverables & Submission Workflow (`F-012`, `UI-09`):**
  - [ ] Build Deliverables workstation & submission panel (`UI-09`) supporting draft/submitted/reviewed states and lecturer feedback (deferred).
- [ ] **Collaborative Workspace Extensions (PRD 2.3):**
  - [x] **Team Activity History:** Trigger-backed `activity_logs` audit feed recording task mutations, brief updates, and resource additions.
  - [ ] **Project Timeline:** Milestone/due-date timeline view derived from Postgres tasks and deliverables (deferred).
  - [x] **Collaborative Canvas / Whiteboard Workstation (`UI-08b`):** Shared team sticky-notes and HTML5 sketch canvas persisted in Postgres (`whiteboard_notes`, `whiteboard_strokes`) with Realtime sync.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-15 | Full Task/Project/Resource Link CRUD (Storage Deferred) | F-006, F-007, F-008 | — | Partially Completed | Student creates/edits/deletes tasks, edits brief, and manages safe resource links across sessions; Storage upload deferred |
| VS-16 | Deliverables Submission & Lecturer Review (`UI-09`) | F-012, UI-09 | — | Planned | Team submits a deliverable; lecturer reviews and posts feedback |
| VS-17 | Activity Feed & Collaborative Whiteboard (Timeline Deferred) | PRD 2.3 | — | Partially Completed | Team tracks trigger-backed activity history and sketches/posts sticky notes on persistent Team Whiteboard (`UI-08b`); timeline deferred |

**Exit criteria:** Full CRUD, Storage upload/download, submission/review loop, and activity history persist in Supabase Postgres/Storage with E2E and RLS coverage.

### M10 — Production Auth, Campus Operations & Institutional Hardening

**Target window:** Post-Semifinal Phase 5 (P2 Production Scale)  
**Outcome:** Transition LearnNexus from a competition/pilot prototype to a production-ready university platform.

- [ ] **Self-Service Identity & Onboarding:** Email signup/verification, password reset, profile editing, and avatar sprite/accessory selection.
- [ ] **Platform Administration (`U-03`):** Admin console for institutional space provisioning, user/role governance, moderation, and audit logs.
- [ ] **Institutional Integration (Optional P2):** University SSO (SAML/OIDC) and LMS/SIS roster sync evaluation.
- [ ] **Production Readiness:** Code-splitting (separate Phaser chunk), performance budgets, error telemetry, full WCAG AA audit, and mobile/tablet touch-joystick navigation ergonomics.

| Slice ID | Vertical slice | Feature IDs | GitHub issues | Status | Demo outcome |
|---|---|---|---|---|---|
| VS-18 | Production Auth, Avatar Picker & Admin Console | U-03, P2 | — | Planned | New user registers, picks avatar, joins class; admin monitors campus health |

**Exit criteria:** Production security checklist, self-service auth, admin controls, and automated CI quality gates pass cleanly.

## 4. Current Focus

- **Current focus:** **M5.5 Public Demo Onboarding & Semifinal Video Renders Complete** (Code, CI, live Vercel deploy at `https://learnnexus-nine.vercel.app`, engineering report, proposal draft, `9` screenshots, `2` refreshed Playwright `1080p` captures, and both HyperFrames `114.50s` MP4 deliverables `16:9` + `9:16` complete).
- **Completed scope (30 Nov 2026):** M0-M5.5 verified (`28/28` E2E, `27/27` unit, `4/4` RLS across 13 tables + RPC blocks, `103`-module lazy Phaser build), Apache 2.0 `LICENSE`, GitHub Actions CI, Vercel deploy + smoke test, `docs/REPORT.md`, `docs/PROPOSAL_SEMIFINAL.md`, `docs/USABILITY_TEST_SHEET.md`, `docs/TEAM_SUBMISSION_CHECKLIST.md`, `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4` (`1920x1080`, `114.50s`), and `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4` (`1080x1920`, `114.50s`). Deferred to Track 2 / Final Day: **M7** (multi-map & layout editor), **M8** (Lecturer role `UI-08`), **M10** remaining (avatar picker, SSO, admin `U-03`), WebRTC audio/video, Storage binary uploads, and Lecturer deliverables grading (`UI-09`).
- **Dependencies:** Team execution of `docs/TEAM_SUBMISSION_CHECKLIST.md` and `docs/USABILITY_TEST_SHEET.md` against `https://learnnexus-nine.vercel.app` and `zftymjkcrdkhtshazzmw`.
- **Expected result:** Signed Declaration of Originality (`https://s.id/DeclarationOfOriginalitySTACK2026`), real peer usability data in `PROPOSAL_SEMIFINAL.md` Section 6, `<= 10`-page A4 PDF export, and verified upload of the final proposal and video links before **30 Nov 2026, 23:59 WIB**.
- **Verification:** `npm run typecheck`, `npm run test:unit` (`27/27`), `npm run test:rls` (`4/4` actors, 13 tables + RPC guards), `npm run build` (`103` modules), `npm run test:e2e` (`28/28`), live production smoke test, `hyperframes check --json` (`0` errors on `landscape-16x9` and `reel-9x16`), and `ffprobe`/`volumedetect` (`-18.9 dB` mean, `-1.0 dB` max on both MP4s) PASS.
- **Blockers:** Manual team submission items remain (`docs/TEAM_SUBMISSION_CHECKLIST.md`: usability test backfill, final PDF/declaration verification, and portal upload).

## 5. Next Actions

1. Follow `docs/TEAM_SUBMISSION_CHECKLIST.md`: collect signatures on `https://s.id/DeclarationOfOriginalitySTACK2026`, run 5-10 classmate usability tests using `docs/USABILITY_TEST_SHEET.md` and update `docs/PROPOSAL_SEMIFINAL.md` Section 6, confirm teammate roles, and export/verify the final A4 Proposal PDF (`<= 10` content pages + appendix).
2. Publish/upload `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4` (`16:9`) and `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4` (`9:16`) alongside the Proposal PDF via the official STACK 2026 submission form before **30 Nov 2026, 23:59 WIB**.
3. If selected for Final Day (19 Dec 2026) / post-semifinal: execute Track 2 milestones (`M8` Lecturer `UI-08`, `M7` Multi-Zone Campus Portals, `M9` Deliverables `UI-09` + Storage, and `M10` Production Ops).

## 6. Risks and Blockers

| Item | Impact | Owner/next action | Status |
|---|---|---|---|
| Canvas visual sharpness | Blurry canvas weakens prototype presentation | Enforced ADR-012 (`pixelArt: true`, `antialias: false`, `NEAREST`, DPR & integer zoom) | Resolved & Tested |
| Deadline is 30 Nov | Late usability testing or video assembly could rush final PDF | Follow `docs/TEAM_SUBMISSION_CHECKLIST.md`; run 5–10 peer tests immediately | Active |
| Realtime multiplayer scope | Synchronous networking could derail timeline if unbounded | Scoped `M6a` live presence/broadcast/chat verified without blocking Postgres persistence | Resolved (ADR-013) |
| Multi-map & layout complexity | Hand-building many maps + editor takes multi-week effort | Deferred `M7` multi-zone campus & layout editor to Track 2 / Final Day | Planned |
| Unapproved engine swap | Migrating to PixiJS would waste critical days | Retain Phaser 3; lazy-split via `vendor-phaser` chunk | Resolved (ADR-002) |
| Proposal alignment | Proposal must match implemented build and contain only real student test data | Drafted `PROPOSAL_SEMIFINAL.md` strictly to verified behavior; backfill Section 6 only with real peer results | In Progress (Team) |

## 7. Change History

| Date | Change |
|---|---|
| 25 Nov 2026 | Clean slate reset: reverted project progress to M0 starting point; synced canonical docs and prepared M0 baseline. |
| 25 Nov 2026 | Completed M0: verified repo/runtime/Supabase access, resolved `DESIGN.md` WCAG contrast conflicts, locked `UI_CONTRACT.md`, `src/styles/index.css`, `src/types/*`, `src/app/routerContract.ts`, and wrote M0 `HANDOFF.md`. |
| 26 Nov 2026 | Completed M1: clean-slated Supabase project `zftymjkcrdkhtshazzmw`, scaffolded React 19/Vite/TS/Tailwind/Phaser `3.88.2`/Playwright shell, ported Config A sharp studio scene + assets + typed `eventBridge`, passed `typecheck`, `build`, and `8/8` Playwright E2E specs, and wrote M1 `HANDOFF.md`. |
| 26 Nov 2026 | Completed M2 & M2.5: locked M2/M2.5 contracts (`components.ts`, `AuthRepository`, `DEMO_PROFILE_DESCRIPTORS`), delivered schema/RLS/seed/services + `EntryGateway` + `AcademicSpacesSelector` + `WorkstationPanel` (`ProjectOverviewPanel`, `TasksSprintBoardPanel`, `ResourceLibraryPanel`) across 3 isolated worktrees, pushed migration & seed to `zftymjkcrdkhtshazzmw`, wired `App.tsx`, verified `14/14` Playwright E2E specs, and wrote M2/M2.5 `HANDOFF.md`. |
| 26 Nov 2026 | Completed M3: added `onAuthStateChange` + session-expiry guards, per-task unsaved/retry/revert resilience, panel `Refresh` & `Seeded Demo Data` badges, `workspace_layouts` metadata, `tests/rls/verify-rls.mjs` (4-actor RLS pass), `tests/unit/m3-guards.test.ts` (`11/11` pass), and `tests/e2e/m3-persistence-and-resilience.spec.ts` (`18/18` E2E pass), plus M3 `HANDOFF.md`. |
| 26 Nov 2026 | Expanded roadmap into Track 1 (Semifinal Delivery `M0`–`M5`) and Track 2 (Full-Scale Platform `M6`–`M10`: Multi-User Realtime, Multi-Map/Configurable Layouts, Lecturer Studio `UI-08`, Full Project CRUD/Storage/Deliverables `UI-09`, Production Ops `U-03`) while preserving template prompt and M0–M3 verified records. |
| 26 Nov 2026 | Completed Pre-M4 Scoped M6 + M9 Prototype Showcase: pushed migration `20261126000002_m6_m9_collab_pm` to `zftymjkcrdkhtshazzmw`, shipped `realtimeService.ts`, multi-user Phaser avatars/proximity/bubbles/`whiteboard` (`UI-08b`), `StudioCollaborationBar`, Project Overview brief editor + trigger-backed `activity_logs`, full Task CRUD, Resource link CRUD, and `WhiteboardPanel`; verified `17/17` unit tests, `4/4` RLS actors across 13 tables, and `22/22` Playwright E2E specs on `main`, synced `HANDOFF.md`, and transitioned to M4 Quality & Integration. |
| 26 Nov 2026 | Completed M4 Quality Freeze & M5 Code/Deploy/Evidence Readiness: added Rollup vendor chunking + lazy `PhaserHost`, Apache 2.0 `LICENSE` (+ `assets/LICENSE.txt` exclusion), `vercel.json`, GitHub Actions CI, `m4-quality-audit.spec.ts` (`26/26` E2E passing), `9` screenshots (`docs/evidence/screenshots/`), `2` raw `1080p` recordings (`Take A` `62.87s`, `Take B` `75.73s`), onboarding `README.md`, `REPORT.md`, `PROPOSAL_SEMIFINAL.md`, `USABILITY_TEST_SHEET.md`, `TEAM_SUBMISSION_CHECKLIST.md`, and live Vercel deployment `https://learnnexus-nine.vercel.app` verified cleanly. |
| 30 Nov 2026 | Completed M5.5 Public Demo Onboarding & Self-Serve Spaces (Scoped M10a): added Cozy landing showcase (`CampusLandingShowcase.tsx` + `public/previews/*.png`), public Supabase Auth signup (`signUpWithPassword` + `mailer_autoconfirm: true`), `20261130000001_public_onboarding_space_rpc.sql` (`public.create_student_workspace`), `CreateSpaceDialog.tsx`, and 4-step `StudioGuideModal.tsx` across 3 isolated worktree lanes; verified `27/27` unit tests, `4/4` RLS actors + RPC blocks, `103`-module build, `28/28` Playwright E2E specs, merged to `main`, pushed, and deployed to `https://learnnexus-nine.vercel.app`. |
| 30 Nov 2026 | Completed M5 Semifinal Explanatory Video (`16:9` + `9:16`): refreshed live Playwright captures (`Take A` `64.40s`, `Take B` `32.93s`), mastered 4-member English voiceover clips + crossfaded `BGM.mp3` (`45%` / `24%` speech ducking) via `video/scripts/master-audio.py`, authored Cozy Digital Campus HyperFrames projects (`video/landscape-16x9/`, `video/reel-9x16/`) with burned-in captions, passed `hyperframes check --json` (`0` errors on both), and rendered verified `114.50s` `30 fps` H.264/AAC outputs `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4` (`1920x1080`, `16,516,594` bytes) and `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4` (`1080x1920`, `13,412,155` bytes) at `-18.9 dB` mean / `-1.0 dB` max loudness. |