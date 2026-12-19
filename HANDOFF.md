# Handoff - M5.5 Public Demo Onboarding & M5 Semifinal Video Deliverables

- **Branch / Worktree:** `main` (includes merged `feature/public-demo-onboarding` M5.5 deliverables plus `video/` HyperFrames video projects and rendered MP4s in `submission/`)
- **Owner:** Main Orchestrator
- **Live Production URL:** `https://learnnexus-nine.vercel.app` (`zeenity/learnnexus`)
- **Linked Contracts:** `UI_CONTRACT.md` (Locked M0-M5.5 contracts on `main`), `video/VIDEO_CONTRACT.md` (Semifinal `16:9` & `9:16` render contract)
- **Date:** 30 November 2026

## Completed Scope & Exit Criteria

- **M5 Semifinal Video Deliverables (`video/` & `submission/`):**
  - Refreshed raw live `1080p` Playwright captures against M5.5 (`recordings/take-a-single-user-core-crud-1080p.mp4` `64.40s`, `recordings/take-b-multi-user-splitscreen-1080p.mp4` `32.93s`) and sliced `16:9` + `9:16` silent clips via `video/scripts/slice-clips.py`.
  - Mastered 4-member English voiceovers (`vo-01..05`, denoised & pause-tightened, two-pass `-16 LUFS`) and built crossfaded `bgm-loop.mp3` mixed at `45%` in intro/transitions/outro and `24%` under speech via `video/scripts/master-audio.py` + `video/shared/timeline.json` (`114.50s` total).
  - Authored Cozy Digital Campus HyperFrames projects (`video/landscape-16x9/` & `video/reel-9x16/`) matching `DESIGN.md` tokens, with burned-in captions, honest Built & Live vs. Planned for Final Day cards, `0` errors on `hyperframes check --json`, and verified delivery MP4s:
    - `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4`: `1920x1080`, `30 fps` H.264 + 48kHz stereo AAC, `114.50s` (`1m 54.5s`), `16,516,594` bytes, `-18.9 dB` mean / `-1.0 dB` max loudness.
    - `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4`: `1080x1920` (`9:16`), `30 fps` H.264 + 48kHz stereo AAC, `114.50s` (`1m 54.5s`), `13,412,155` bytes, `-18.9 dB` mean / `-1.0 dB` max loudness.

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
- `npx -y hyperframes check` on `video/landscape-16x9` & `video/reel-9x16`: **PASS** (`0` lint/runtime/layout/craft/audio errors on both)
- `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4` (`ffprobe` + `volumedetect` + `hyperframes audio` + 12-frame sheet): **PASS** (`1920x1080`, `30 fps`, `114.50s`, `16,516,594` bytes, `-18.9 dB` mean / `-1.0 dB` peak, `0` warnings)
- `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4` (`ffprobe` + `volumedetect` + `hyperframes audio` + 12-frame sheet): **PASS** (`1080x1920`, `30 fps`, `114.50s`, `13,412,155` bytes, `-18.9 dB` mean / `-1.0 dB` peak, `0` warnings)

## Remaining Team Submission Actions Before 30 November 2026, 23:59 WIB

Tracked in `docs/TEAM_SUBMISSION_CHECKLIST.md`:
1. Confirm official Declaration of Originality (`https://s.id/DeclarationOfOriginalitySTACK2026`) is signed by all 4 members and appended to the Proposal PDF.
2. Run 5-10 real peer usability tests (`docs/USABILITY_TEST_SHEET.md`) and replace Section 6 placeholder in `docs/PROPOSAL_SEMIFINAL.md` with factual measured results before final PDF export (`<= 10` A4 content pages).
3. Publish/upload `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4` (`16:9`) / `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4` (`9:16`) and the final Proposal PDF via the official STACK 2026 portal before 23:59 WIB.
