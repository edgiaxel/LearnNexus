# Handoff - M5.5 Public Demo Spaces & Studio Guide UI

- **Branch / Worktree:** `feature/public-demo-spaces-guide`
- **Owner:** Lane 3 Spaces & Tutorial UI Engineer
- **Linked Contract:** `UI_CONTRACT.md` (verified unchanged)
- **Antislop Mode & Design Read:** `antislop active: during (session override).` Reading this as an academic workspace directory, self-serve space creation modal, and 4-step studio orientation guide for university students and hackathon evaluators in Cozy Digital Campus style (`#F7F4EC` / `#FFFFFF` / `#EEF1E8` / `#4A6B46` / `#30343B`), dial `ENERGY 1 / RHYTHM 2 / MOTION 1`.

## Files Touched
- `src/components/campus/CreateSpaceDialog.tsx` - New focus-trapped modal implementing `CreateSpaceDialogProps` with client-side field length checks (`courseCode` 2..16, `courseName` 2..80, `teamName` 2..60, `projectTitle` 2..100, optional `projectSummary`), submitting disabled state, `create-space-error-banner` (`role="alert"`), `onSessionExpired` handling on `auth` errors, `Escape` close when idle, and focus restoration.
- `src/components/campus/AcademicSpacesSelector.tsx` - Preserved all existing M2/M3 `data-testid` attributes and demo isolation; added `createDialogOpen` state, opener button ref focus restoration, `+ Create New Space` (`create-space-open-btn`) for `!profile.isDemo` (both header action group when `!isEmptyState` and primary CTA inside `spaces-empty-state`), `demo-fixed-spaces-note` for `profile.isDemo`, and `<CreateSpaceDialog />` entry straight into `onSelectSpace(created.space, created.workspace)`.
- `src/components/onboarding/StudioGuideModal.tsx` - New focus-trapped 4-step `StudioGuideModal` implementing `StudioGuideModalProps` (`isOpen`, `isDemoSession`, `teamName`, `onClose`), resetting to step 0 on open, wrapping `Tab`/`Shift+Tab`, closing on `Escape` with focus restoration, and presenting studio movement, 4 workstations, realtime collaboration (`64px` proximity rings, 5s speech bubbles), and real Postgres persistence (`isDemoSession` vs personal note).
- `src/components/campus/HANDOFF.md` - Lane 3 handoff report, static audit results, contrast verification, and Antislop Delivery Gate checklist.

## Exported Entry Points / Contracts
- `CreateSpaceDialog`, `CreateSpaceDialogProps` from `src/components/campus/CreateSpaceDialog.tsx`
- `AcademicSpacesSelector` from `src/components/campus/AcademicSpacesSelector.tsx` (implements `AcademicSpacesSelectorProps` from `src/types/components.ts`)
- `StudioGuideModal` from `src/components/onboarding/StudioGuideModal.tsx` (implements `StudioGuideModalProps` from `src/types/components.ts`)
- Locked `data-testid` hooks implemented:
  - `AcademicSpacesSelector`: `academic-spaces-directory`, `space-card-<code>`, `enter-studio-btn`, `spaces-empty-state`, `spaces-error-banner`, `spaces-retry-btn`, `switch-profile-btn`, `create-space-open-btn`, `demo-fixed-spaces-note`
  - `CreateSpaceDialog`: `create-space-dialog`, `create-space-code-input`, `create-space-name-input`, `create-space-team-input`, `create-space-project-input`, `create-space-summary-input`, `create-space-error-banner`, `create-space-cancel-btn`, `create-space-submit-btn`
  - `StudioGuideModal`: `studio-guide-modal`, `studio-guide-step-indicator`, `studio-guide-prev-btn`, `studio-guide-next-btn`, `studio-guide-dismiss-btn`

## Database / Environment Changes
- Migrations added under `supabase/migrations/`: None (calls `AcademicRepository.createStudentWorkspace` implemented by Lane 1 `feature/public-demo-data`)
- Env vars referenced: None

## Zero-Mock & Verification Evidence
- Zero-mock compliance: `CreateSpaceDialog` invokes `repository.createStudentWorkspace(...)` directly, disables controls during the async call, surfaces `result.error.message` in `create-space-error-banner` without mock fallbacks, calls `onSessionExpired?.()` when `result.error.code === 'auth'`, and invokes `onCreated(result.data)` only when `result.ok === true`.
- Commands run:
  - `npm run typecheck`: Not run against TypeScript compiler in this worktree (`sh: 1: tsc: not found` because `node_modules` is not installed and `npm install` is disallowed per lane instructions). Verified type imports/exports and strict signatures (`CreateSpaceDialogProps`, `AcademicSpacesSelectorProps`, `StudioGuideModalProps`, `CreateStudentWorkspaceInput`, `CreatedStudentWorkspace`, `RepositoryResult`) by inspection against `src/types/*`.
  - `npm run test:unit`: `tests/unit/m6-m9-guards.test.ts` passed (`6/6` tests across `4/4` suites); `tests/unit/m3-guards.test.ts` failed (`ERR_MODULE_NOT_FOUND` for `@supabase/supabase-js` due to absent `node_modules`).
  - Static Antislop & testid audit (`python3` inspection across all 3 TSX files): PASS (`0` em dashes `\u2014`, `0` en dashes `\u2013`, `0` `animate-pulse`/`animate-bounce`, `0` `outline-none`/`outline: none`/`outline: 0`, `0` non-ASCII decorative emojis, all 23 expected `data-testid` attributes verified present).
  - WCAG contrast verification (`antislop-human/contrast-check.py`): PASS (`#5C665C` on `#FFFFFF` = 5.98:1, `#5C665C` on `#EEF1E8` = 5.24:1, `#5C665C` on `#F7F4EC` = 5.44:1, `#30343B` on `#C9DFE8` = 9.05:1, `#30343B` on `#F0DFA7` = 9.42:1, `#785A10` on `#FBF4DE` = 5.84:1, `#8E2F29` on `#FAECEB` = 7.05:1, `#2D5A34` on `#EAF2EB` = 7.01:1, `#757E74` on `#FFFFFF` = 4.21:1 >= 3.0:1 control boundary).

## Contract & Antislop Delivery Gate Checklist
- [x] Zero edits to locked central files (`UI_CONTRACT.md`, root `HANDOFF.md`, `src/styles/index.css`, `src/types/*`, `src/app/*`, `src/game/**`, `src/services/**`, `supabase/**`, `public/**`, `package.json`, `vite.config.ts`)
- [x] No duplicate navbars, global layouts, or custom theme overrides (modals and directory stay inside Cozy Digital Campus CSS primitives)
- [x] R-02 / R-16 / R-17 / R-18 / R-36 / R-38 PASS: Zero em dashes (`\u2014`), zero buzzwords, zero fake names/stats, honest placeholders (`CS-204`, `Web Engineering Studio`, `Team Atlas`, `Campus Study Planner`, `Brief goal for your team workspace`)
- [x] R-03 / R-25 / R-32 PASS (code + contrast verified): `>= 44px` tap targets (`.btn-*`, `.control-input`, `min-h-[44px] min-w-[44px]` close/dismiss buttons), responsive `max-h-[calc(100dvh-24px)]` modal scroll bodies, WCAG AA color pairings verified, `role="dialog"` + `aria-modal="true"` + `Tab`/`Shift+Tab` trap + `Escape` close + focus restoration, zero `outline: none`
- [x] R-27 PASS: Loading (`aria-busy="true"`, static `#EEF1E8` skeletons), empty (`profile.isDemo` vs personal account next actions), and error (`spaces-error-banner`, `create-space-error-banner` with `role="alert"`) states handled
- [ ] R-35 Pending Orchestrator Integration: Live `npm run typecheck`, `npm run build`, and Playwright interactive browser click-through require Phase 3 integration with Lane 1 (`AcademicService.createStudentWorkspace`), Lane 2 (`EntryGateway`), `App.tsx` mounting `<StudioGuideModal />`, and installed `node_modules`.

## Caveats & Next Steps
- Phase 3 Orchestrator should mount `<StudioGuideModal isOpen={...} isDemoSession={profile.isDemo} teamName={activeWorkspace.teamName} onClose={...} />` in `src/app/App.tsx` (ensuring `studio-guide-btn` renders inside `<main>` above `StudioCollaborationBar` and the guide never auto-opens when `profile.isDemo === true`), then run `npm run typecheck`, `npm run build`, and Playwright E2E checks across `390x844`, `1024x700`, and `1280x720`.
- `CreateSpaceDialog` preserves user inputs when `repository.createStudentWorkspace` fails so students can correct errors (such as reaching the 5-space cap) without retyping.
