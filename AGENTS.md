# LearnNexus agent notes

LearnNexus is a student collaboration prototype, not a production-ready university platform. Keep changes within the requested scope and report evidence accurately.

## Canonical docs

- [`docs/PRD.md`](docs/PRD.md): product requirements and scope.
- [`docs/DESIGN.md`](docs/DESIGN.md): visual and interaction behavior.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): technical boundaries, setup, and verification.
- [`docs/MILESTONES.md`](docs/MILESTONES.md): delivery history and deferred work.
- [`README.md`](README.md): onboarding.
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md): dated project changes.

Code is the source of truth for implementation. Distinguish **planned**, **implemented in source**, **tested on a recorded date**, and **released**. A prior test result does not prove current behavior.

## Product boundaries

- React owns application chrome, navigation, forms, drawers, and productivity panels.
- Phaser 3 owns the isolated 2D campus scene. Keep sharp pixel-art settings and the typed `eventBridge` boundary.
- Supabase PostgreSQL with RLS is the durable data source. Realtime is an enhancement, not a persistence dependency.
- Keep the Cozy Digital Campus visual system in [`docs/DESIGN.md`](docs/DESIGN.md) and [`UI_CONTRACT.md`](UI_CONTRACT.md).
- Do not add AI features, replace the approved stack, or promote deferred lecturer, upload, multi-zone, or production features without an approved requirement.

## Safe work and evidence

- Inspect status, source, and relevant docs before editing. Preserve unrelated changes.
- Do not invent versions, environment variables, commands, feature behavior, or test results.
- Use only synthetic data and disposable services for database or browser tests. Never print or commit credentials; client config must not contain a service-role key.
- Review scripts and setup before executing project code. Do not run database checks against a shared demo or production project.
- Run documented checks only when requested and safe. Record exact commands and limits.
- Do not change dependencies, migrations, deployment, or remote GitHub state without explicit scope.

## Verified commands in package configuration

`npm run dev`, `npm run typecheck`, `npm run test:unit`, `npm run build`, `npm run test:e2e`, and `npm run test:rls` exist. RLS and E2E require a configured disposable test environment. See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
