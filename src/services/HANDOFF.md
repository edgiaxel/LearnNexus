# Handoff: Lane 1 M5.5 Public Demo Onboarding & Self-Serve Spaces

- **Branch / Worktree:** `feature/public-demo-data` (branched from `feature/public-demo-onboarding`)
- **Owner:** Lane 1 Backend, Data & Auth Engineer (`supabase/migrations/20261130000001_public_onboarding_space_rpc.sql`, `src/services/**`, `tests/rls/verify-rls.mjs`, `tests/unit/m5b-onboarding-guards.test.ts`)
- **Linked Contract:** `UI_CONTRACT.md` (verified unchanged)

## Files Touched
- `supabase/migrations/20261130000001_public_onboarding_space_rpc.sql` - Added idempotent `public.create_student_workspace(...)` `security definer` RPC with `auth.uid()` check (`42501`), profile existence and `is_demo` guard (`42501`), 5-space `team_lead` cap (`22023`), course code normalization and uniqueness suffix loop (`23505` on exhaustion), field bounds (`22023`), atomic inserts across 9 workspace/starter tables, and `authenticated`-only execute grant.
- `src/services/onboardingUtils.ts` - Added pure TypeScript helpers (`stripEmDashes`, `normalizeCourseCode`, `validateSignUpInput`, `validateCreateWorkspaceInput`, `parseCreatedStudentWorkspace`) with zero DOM or Supabase imports so `node --test` executes directly.
- `src/services/authService.ts` - Implemented `SupabaseAuthRepository.signUpWithPassword(input: SignUpInput)` with validation, Supabase Auth `signUp` metadata (`role: 'student'`, `is_demo: false`), duplicate-email empty-identities guard, immediate-session profile load, and email-confirmation response branch.
- `src/services/academicService.ts` - Implemented `SupabaseAcademicRepository.createStudentWorkspace(input: CreateStudentWorkspaceInput)` with validation, `requireActiveSession` check, `client.rpc('create_student_workspace', ...)` invocation, and strict `parseCreatedStudentWorkspace` parsing (zero mocks or fallback fabrication).
- `src/services/errorMapper.ts` - Added mapping for `user_already_exists` / `email_exists`, `weak_password`, `email_address_invalid`, `over_email_send_rate_limit`, `signup_disabled`, Postgres `22023`, and custom RPC demo-guard `42501` messages while keeping existing RLS `42501` fallback intact and stripping `\u2014` em dashes.
- `tests/rls/verify-rls.mjs` - Added `42501` assertions proving `anon`, `nadia.demo@learnnexus.edu`, and `rani.demo@learnnexus.edu` cannot invoke `rpc('create_student_workspace', ...)` and insert 0 rows, while preserving all existing 4-actor 13-table assertions.
- `tests/unit/m5b-onboarding-guards.test.ts` - Added 10 Node unit tests across 5 suites covering `stripEmDashes`, `normalizeCourseCode`, `validateSignUpInput`, `validateCreateWorkspaceInput`, and `parseCreatedStudentWorkspace`.
- `src/services/HANDOFF.md` - Lane 1 handoff report.

## Exported Entry Points / Contracts
- Postgres RPC: `public.create_student_workspace(p_course_code text, p_course_name text, p_semester text default '2026/2027 Odd', p_team_name text default null, p_project_title text default null, p_project_summary text default null) returns jsonb` returning `{ space: AcademicSpace, workspace: TeamWorkspace }`.
- `src/services/onboardingUtils.ts`: `DEFAULT_SEMESTER`, `DEFAULT_PROJECT_SUMMARY`, `ONBOARDING_BOUNDS`, `stripEmDashes`, `normalizeCourseCode`, `validateSignUpInput`, `validateCreateWorkspaceInput`, `parseCreatedStudentWorkspace`.
- `src/services/authService.ts`: `SupabaseAuthRepository.signUpWithPassword(input: SignUpInput): Promise<RepositoryResult<SignUpResult>>`.
- `src/services/academicService.ts`: `SupabaseAcademicRepository.createStudentWorkspace(input: CreateStudentWorkspaceInput): Promise<RepositoryResult<CreatedStudentWorkspace>>`.

## Database / Environment Changes
- Added migration `supabase/migrations/20261130000001_public_onboarding_space_rpc.sql` (not pushed from this isolated worktree; orchestrator applies after integration).
- No new environment variables added; references existing `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Zero-Mock & Verification Evidence
- Zero mock data or silent fallbacks: `signUpWithPassword` and `createStudentWorkspace` call live Supabase Auth and Postgres RPCs after pre-flight validation and `requireActiveSession`.
- `node --test tests/unit/m5b-onboarding-guards.test.ts`: **PASS** (`10/10` tests across `5` suites, `0` failed, `0` skipped).
- `node --test tests/unit/m6-m9-guards.test.ts`: **PASS** (`6/6` tests across `4` suites, `0` failed, `0` skipped).
- `node --check` on `src/services/onboardingUtils.ts`, `src/services/authService.ts`, `src/services/academicService.ts`, `src/services/errorMapper.ts`, `tests/unit/m5b-onboarding-guards.test.ts`, and `tests/rls/verify-rls.mjs`: **PASS** (exit `0`).
- Not run in this worktree (no `node_modules` or `.env` present, `npm install` prohibited): `npm run typecheck`, `npm run build`, `node --test tests/unit/m3-guards.test.ts` (imports `@supabase/supabase-js`), and `npm run test:rls` (`node tests/rls/verify-rls.mjs`).

## Contract & Antislop Gate Checklist
- [x] Zero edits to locked central files (`UI_CONTRACT.md`, `HANDOFF.md`, `HANDOFF_TEMPLATE.md`, `src/styles/index.css`, `src/types/*`, `src/app/*`, `src/game/**`, `src/components/**`, `public/**`, `package.json`, `vite.config.ts`, `tsconfig.json`)
- [x] No duplicate navbars, global layouts, or custom theme overrides (service/DB/test lane only)
- [ ] WCAG AA contrast, keyboard navigation, and `:focus-visible` verified in UI lanes (not applicable to service/SQL files)
- [x] Zero literal em dashes (`\u2014`) in any authored SQL, TypeScript, test, or handoff file; validation and server errors provide clear non-empty guidance

## Caveats & Next Steps
- **Integration checks pending orchestrator:** After merging Lane 1 into `feature/public-demo-onboarding`, run `npm run typecheck`, `npm run build`, `npm run test:unit`, and `node --test tests/unit/m5b-onboarding-guards.test.ts` with workspace `node_modules` installed.
- **Database migration push & live RLS check:** Push `supabase/migrations/20261130000001_public_onboarding_space_rpc.sql` to the target Supabase instance, then run `npm run test:rls` (`node tests/rls/verify-rls.mjs`) and verify a real newly signed-up non-demo student can create up to 5 custom spaces and is rejected with `22023` on the 6th.
- **Email confirmation mode note:** When Supabase Auth email confirmation is enabled on a project, `signUpWithPassword` returns `{ profile: null, requiresEmailConfirmation: true, message }`; when auto-confirm is enabled, it loads `profiles` and returns `{ profile, requiresEmailConfirmation: false }`.
