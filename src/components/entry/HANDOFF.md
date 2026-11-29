# Handoff: M5.5 Public Demo Landing and Supabase Sign-Up UI

- **Branch / Worktree:** `feature/public-demo-landing`
- **Owner:** Lane 2 (Landing and Auth UI Engineer)
- **Linked Contract:** `UI_CONTRACT.md` (verified unchanged)

## Design Read and Purpose Notes (Antislop Gate)

> Reading this as: public entry and showcase for university students and competition reviewers, in a Cozy Digital Campus warm cream and pastel pixel-art style, dial `ENERGY 1 / RHYTHM 2 / MOTION 1`.

- **Color & Surface Reason:** Reuses `src/styles/index.css` tokens (`#F7F4EC` warm cream, `#FFFFFF` primary cards, `#EEF1E8` secondary sage panels, `#4A6B46` strong sage CTA, `#343A40`/`#30343B`/`#5C665C` accessible text) to preserve visual continuity with the rest of the Cozy Digital Campus app.
- **Layout & Rhythm (`RHYTHM 2`):** Pairs the existing 7/5 entry fold (preserving `Demo Mode` on the left and `Student Sign In` / `Create Personal Account` on the right) with three varied sections below: (1) an asymmetric 4/8 interactive studio and workstation switcher using real `/previews/*.png` captures, (2) an asymmetric 5/7 comparison between Instant Demo Profiles and Personal Public Accounts, and (3) a horizontal keyboard guide above an honest Available Now vs. Planned for Final Day scope ledger and single-row footer.
- **Typography & Controls:** Uses the existing `--font-sans` scale, native `<kbd>` badges, and `.btn-primary` / `.btn-secondary` / `.btn-ghost` / `.control-input` / `.status-badge` primitives with `min-height: 44px` tap targets.
- **Motion (`MOTION 1`):** Hover/active CSS transitions from `src/styles/index.css` only; zero `animate-pulse`, zero `animate-bounce`, and `prefers-reduced-motion` respected for smooth scroll.

## Files Touched

- `src/components/entry/EntryGateway.tsx` - Added `authMode: 'signin' | 'signup'` (defaulting to `'signin'`), placed `auth-mode-signup-btn` below `credentials-submit-btn` to preserve the `demo-enter-btn` <-> `email-input` focus order invariant, implemented client-side validation + `authRepository.signUpWithPassword` integration + `signup-confirmation-notice` (`role="status"`) + keyboard focus restoration across mode transitions, and mounted `CampusLandingShowcase` below the entry fold grid.
- `src/components/entry/CampusLandingShowcase.tsx` - Added public showcase section (`#campus-preview` / `landing-showcase`) with real `1280x800` screenshots (`/previews/studio-canvas.png` alongside interactive tabs for `overview`, `tasks`, `resources`, and `whiteboard` switching `showcase-preview-img` and Postgres table captions), asymmetric Demo vs. Personal comparison with `showcase-create-account-btn`, keyboard controls guide, honest Available Now vs. Planned for Final Day scope summary, and minimal single-row footer.
- `src/components/entry/HANDOFF.md` - Lane 2 handoff and Antislop Delivery Gate verification record.

## Exported Entry Points / Contracts

- `EntryGateway` (`src/components/entry/EntryGateway.tsx`) - Conforms strictly to `EntryGatewayProps` in `src/types/components.ts` and `AuthRepository` in `src/types/database.ts`.
- `CampusLandingShowcase` and `CampusLandingShowcaseProps` (`src/components/entry/CampusLandingShowcase.tsx`) - Presentational showcase component accepting `onStartCreateAccount: () => void`.

## Database / Environment Changes

- Migrations added under `supabase/migrations/`: `None` (owned by Lane 1 `feature/public-demo-data`).
- Env vars referenced: `None` (delegates auth calls to `authRepository`).

## Zero-Mock & Verification Evidence

- **Zero-mock adherence:** `EntryGateway` delegates sign-in, demo sign-in, and sign-up (`authRepository.signUpWithPassword`) directly to the injected `AuthRepository` without hardcoded profiles or fake success fallbacks.
- **TypeScript strict check (targeting `EntryGateway.tsx` and `CampusLandingShowcase.tsx` via `typescript` compiler API against locked `src/types/*` and main repo `@types/react`):** PASS (`0` diagnostics).
- **SSR DOM & invariant check (`ReactDOMServer.renderToStaticMarkup` in default `'signin'` mode):** PASS (`17027` bytes rendered, `h1` count = `1` with exact `"Welcome to LearnNexus"`, zero `\u2014` em dashes, `0` focusable elements between `demo-enter-btn` and `email-input`, all 17 default-mode `data-testid`s present).
- **WCAG AA contrast verification (`antislop-human/contrast-check.py`):** PASS for primary and secondary pairings (`#FFFFFF`/`#4A6B46` = `6.03:1`, `#F7F4EC`/`#5C665C` = `5.44:1`, `#EEF1E8`/`#5C665C` = `5.24:1`, `#C9D7BA`/`#30343B` = `8.28:1`, `#DAD2E9`/`#30343B` = `8.56:1`, `#F1D2BC`/`#30343B` = `8.74:1`).
- **Not run in isolated worktree:** Full `npm run typecheck` / `npm run build` / Playwright E2E suite could not run in this worktree because `node_modules` is not installed (`Do NOT run npm install`) and Lane 1's `SupabaseAuthRepository.signUpWithPassword` implementation resides on `feature/public-demo-data`. Full integration verification is required once Lanes 1, 2, and 3 merge.

## Contract & Antislop Gate Checklist

- [x] Zero edits to locked central files (`UI_CONTRACT.md`, `HANDOFF.md`, `src/styles/index.css`, `src/types/*`, `src/app/*`, `src/game/**`, `src/services/**`, `supabase/**`, `public/**`, `package.json`, `vite.config.ts`)
- [x] No duplicate navbars, global layouts, or custom theme overrides
- [x] Focus order invariant preserved (`Shift+Tab` from `email-input` lands on `demo-enter-btn`; `<h1>Welcome to LearnNexus</h1>` is sole `<h1>`)
- [x] WCAG AA contrast, keyboard navigation (`Tab`/`Enter`/`Space`/arrow tab switching), visible `:focus-visible`, and >= `44px` tap targets verified via code/CSS inspection and contrast script
- [x] Zero em dashes (`\u2014`), zero `animate-pulse`/`animate-bounce`, zero decorative emoji, zero AI marketing buzzwords, zero fabricated metrics/testimonials, and explicit loading/validation/error/confirmation states implemented

## Caveats & Next Steps

- Run `npm run typecheck`, `npm run build`, and Playwright tests (`tests/e2e/m2-student-journey.spec.ts` and `tests/e2e/m4-quality-audit.spec.ts` plus M5.5 signup specs) after merging `feature/public-demo-data`, `feature/public-demo-landing`, and `feature/public-demo-spaces-guide` in an environment with `node_modules` and Supabase configured.
- Interactive click-through in headless Chromium (testing mobile `390x844` overflow, switching to `signup` mode, tab switching on `showcase-tab-*`, and submitting `signUpWithPassword`) awaits integration with Lane 1 in the merged branch.
