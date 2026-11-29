# Handoff — M5.5 Public Demo Onboarding & Self-Serve Spaces (Scoped M10a)

- **Branch / Worktree:** `main` (merged `feature/public-demo-onboarding` via `--no-ff`, which integrated 3 isolated `wt` lanes: `feature/public-demo-data`, `feature/public-demo-landing`, `feature/public-demo-spaces-guide`; temporary worktrees and lane branches removed)
- **Owner:** Main Orchestrator (with 3 isolated worktree lanes)
- **Live Production URL:** `https://learnnexus-nine.vercel.app` (`zeenity/learnnexus`)
- **Linked Contract:** `UI_CONTRACT.md` (Locked M0–M5.5 contracts on `main`)
- **Date:** 30 November 2026

## Completed Scope & Exit Criteria

- **Phase 1 Shared Contracts (`feature/public-demo-onboarding`):**
  - Locked `SignUpInput`, `SignUpResult`, `CreateStudentWorkspaceInput`, `CreatedStudentWorkspace` in `src/types/contracts.ts`, extended `AuthRepository` / `AcademicRepository` in `src/types/database.ts`, added `StudioGuideModalProps` in `src/types/components.ts`, updated `UI_CONTRACT.md` Section 7 with M5.5 lane ownership and `data-testid` / focus-order invariants, and staged 5 verified real screenshots in `public/previews/`.
- **Lane 1 Data, Auth & Migration (`feature/public-demo-data`):**
  - Added and applied `supabase/migrations/20261130000001_public_onboarding_space_rpc.sql` (`public.create_student_workspace(...)` `SECURITY DEFINER`, `authenticated`-only, blocks `anon` & `is_demo = true` with `42501`, 5-space `team_lead` cap `22023`, case-insensitive duplicate course-code `-XXXX` suffixing, atomic creation of `classes`, `class_members`, `teams`, `team_members`, `projects`, `workspace_layouts`, starter `tasks`, `whiteboard_notes`, and `room_messages`) on `zftymjkcrdkhtshazzmw`.
  - Enabled hosted Supabase `mailer_autoconfirm: true` (`auth.email.enable_confirmations = false`) so public signups enter immediately without SMTP rate-limit bottlenecks.
  - Added `src/services/onboardingUtils.ts`, implemented `SupabaseAuthRepository.signUpWithPassword`, `SupabaseAcademicRepository.createStudentWorkspace`, updated `src/services/errorMapper.ts`, expanded `tests/rls/verify-rls.mjs`, and added `tests/unit/m5b-onboarding-guards.test.ts` (`10` unit tests).
- **Lane 2 Public Landing & Sign-Up (`feature/public-demo-landing`):**
  - Added `src/components/entry/CampusLandingShowcase.tsx` (real `/previews/*.png` captures, accessible 4-tab workstation preview switcher, Demo vs. Personal comparison, keyboard controls legend, honest Available Now vs. Planned for Final Day scope summary) and Sign-Up mode (`auth-mode-signup-btn` below `credentials-submit-btn`) in `src/components/entry/EntryGateway.tsx`, preserving `<h1>Welcome to LearnNexus</h1>` and the `demo-enter-btn` <-> `email-input` `Shift+Tab` invariant.
- **Lane 3 Self-Serve Spaces & Studio Guide (`feature/public-demo-spaces-guide` + `App.tsx`):**
  - Added focus-trapped `src/components/campus/CreateSpaceDialog.tsx`, updated `src/components/campus/AcademicSpacesSelector.tsx` (`+ Create New Space` for non-demo accounts; `demo-fixed-spaces-note` isolating demo profiles), added focus-trapped 4-step `src/components/onboarding/StudioGuideModal.tsx`, and wired `StudioGuideModal` + `studio-guide-btn` in `src/app/App.tsx` (`localStorage` auto-open once for `!profile.isDemo`, suspends Phaser input while open).

## Verified Commands & Results

- `npm run typecheck` (`tsc --noEmit`): **PASS** (exit `0`)
- `npm run test:unit` (`m3-guards.test.ts`, `m6-m9-guards.test.ts`, `m5b-onboarding-guards.test.ts`): **PASS** (`27/27` tests across `13` suites)
- `npm run test:rls` (`node tests/rls/verify-rls.mjs`): **PASS** (`4/4` actors across `13` tables + `anon`, `nadia.demo`, `rani.demo` `42501` RPC rejection verified after cleanup)
- `npm run build` (`tsc --noEmit && vite build`): **PASS** (`103` modules; lazy `PhaserHost` + `vendor-phaser` chunk split preserved)
- `npx playwright test --reporter=list`: **PASS** (`28/28` tests across all suites including `tests/e2e/m5b-public-onboarding.spec.ts`, `0` failed, `0` skipped)
- Live Vercel Production Deploy (`https://learnnexus-nine.vercel.app`): **PASS** (deployed and smoke-tested post-merge)

## Remaining Team Submission Actions Before 30 November 2026, 23:59 WIB

Tracked in `docs/TEAM_SUBMISSION_CHECKLIST.md`:
1. Sign official Declaration of Originality (`https://s.id/DeclarationOfOriginalitySTACK2026`) by all 4 members.
2. Run 5–10 real peer usability tests (`docs/USABILITY_TEST_SHEET.md`) and replace Section 6 placeholder in `docs/PROPOSAL_SEMIFINAL.md` with factual measured results.
3. Confirm teammate roles, export `<= 10`-page A4 Proposal PDF with Declaration appendix, and finalize the `<= 2:00` `>= 1080p` English video before 23:59 WIB.
