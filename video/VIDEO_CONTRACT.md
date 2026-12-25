# Video Contract & Shared Boundaries: LearnNexus STACK 2026 Semifinal

> **Historical artifact contract:** Applies to the existing semifinal renders and their source projects. It is not a current product-status document; submission and public reuse permissions remain unverified.

> **Project:** LearnNexus (Team SibukTA, STMIK LIKMI)
> **Deliverables:**
> - Primary 16:9 (`1920x1080`, `30 fps`, H.264 + AAC): `submission/SibukTA_LearnNexus_Semifinal_Video_1080p.mp4`
> - Instagram Reel 9:16 (`1080x1920`, `30 fps`, H.264 + AAC): `submission/SibukTA_LearnNexus_Semifinal_Reel_9x16.mp4`
> **Duration Limit:** Strictly `<= 120.0s` (`2:00`). Target runtime `~112s` (`1:52`).
> **Antislop Design Read:** STACK 2026 semifinal explanatory and product demo film for hackathon judges and Instagram Reel viewers, in LearnNexus's Cozy Digital Campus warm editorial and crisp pixel-art style (`docs/DESIGN.md`), dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.

---

## 1. Visual System & Contrast (WCAG AA Verified)

- **Ground & Surfaces:**
  - Warm cream ground: `#F7F4EC` (`#30343B` text: `11.37:1` AAA)
  - Primary card surface: `#FFFFFF` (`#30343B` text: `12.50:1` AAA)
  - Secondary sage tint: `#EEF1E8` (`#30343B` text: `10.94:1` AAA; `#5C665C` text: `5.24:1` AA)
  - Hairline border: `#E3E5DC`; control border: `#757E74`
- **Typography & Ink:**
  - Bundled font family: `'Inter', sans-serif` (zero unbundled external fonts)
  - Primary ink: `#30343B`; Charcoal display ink: `#343A40`; Secondary muted ink: `#5C665C` (`5.98:1` on `#FFFFFF`)
  - Minimum readable body/caption size at 1080p: `>= 28px` (`16:9` captions `34px`, `9:16` captions `36px`). Display headings `56px` to `84px` (`-0.02em` tracking).
- **Accents & Domain Tags:**
  - Primary CTA / brand accent: `#4A6B46` paired exclusively with `#FFFFFF` text (`6.03:1` AA)
  - Overview tag: `#C9D7BA` with `#30343B` text (`8.28:1`)
  - Sprint Tasks tag: `#F1D2BC` with `#30343B` text (`8.74:1`)
  - Resource Library tag: `#C9DFE8` with `#30343B` text (`9.05:1`)
  - Team Whiteboard tag: `#DAD2E9` with `#30343B` text (`8.56:1`)
- **Pixel-Art Fidelity (ADR-012):**
  - Every 2D studio screenshot or recorded gameplay video must declare `image-rendering: pixelated; image-rendering: crisp-edges;`.
- **9:16 Instagram Reel Safe Zone (`vertical.md`):**
  - Top `0px` to `168px`: clear warm cream ground only (no text or controls under Instagram status/search bar).
  - Active safe band `168px` to `1330px`: all headlines (`>= 38px`), portraits, stacked video frames, and captions (`top ~1170px`, max 4-5 words per line).
  - Bottom `1330px` to `1920px`: quiet warm background/texture only (clear of Instagram caption, handle, and right action rail).

---

## 2. Factual Parity (Must Match `docs/PROPOSAL_SEMIFINAL.md` Verbatim)

### Team SibukTA (STMIK LIKMI, Bandung)
1. **Edgi Axel Limandibrata** (`2023130007`) - Team Leader & Project Technical Lead (`Edgi.jpeg`, `object-position: 50% 42%`)
2. **Deffa Kiane Basyar** (`2023130015`) - Product Concept & UI/UX Designer (`Deffa.jpeg`, `object-position: 52% 40%`)
3. **Jonathan Lukas Wijaya** (`2023130030`) - Systems Architect (`Jonathan.jpeg`, `object-position: 55% 32%`)
4. **Khaerul Husnaen** (`2023130021`) - Visual Asset Curator & Environment Coordinator (`Khaerul.jpeg`, `object-position: 45% 28%`)

### Honest Scope Ledger
- **Completed & Live Today (M0 to M5.5 + Scoped M6/M9):**
  - Entry Gateway, Demo Mode & Personal Supabase Auth Sign-Up (`UI-01`)
  - Academic Spaces & Self-Serve `+ Create New Space` RPC (`UI-02`)
  - Crisp 2D Pixel Studio (`Phaser 3.88.2`) & 4-Step Studio Guide (`UI-03/04`)
  - 4 Workstations: Project Overview, Sprint Tasks CRUD, Resource Library, Team Whiteboard
  - Live Realtime Avatars, 64 px Proximity Cues, Studio Chat & Speech Bubbles (`M6`)
  - Verified Gates: `27/27` unit, `4/4` RLS (`13` tables), `28/28` E2E, `103` modules, live at `learnnexus-nine.vercel.app`
- **Planned for Final Day (19 Dec 2026) & Post-Semifinal:**
  - Lecturer Studio Management & Role-Scoped RLS (`UI-08`, `M8`)
  - Multi-Zone Campus Portals & Configurable Layouts (`UI-10/11/12`, `M7`)
  - Deliverables Submission & Supabase Storage Uploads (`UI-09`, `M9`)
  - Structured Peer Usability Study (7 to 16 Dec 2026, 5 to 10 students)

---

## 3. Hard Guardrails (Antislop + HyperFrames Contract)

1. **Zero em dashes**, zero AI buzzwords (`seamless`, `robust`, `revolutionary`, `unlock`, `elevate`, `cutting-edge`, `next-level`, `empower`), zero fabricated numbers, zero dark sci-fi voids, zero decorative glows or perpetual pulsing/floating loops.
2. **HyperFrames Contract:**
   - Every sub-composition puts styles, markup, and `<script>` inside `<template>`, styles its root `#root` with `inset: 0`, and registers `window.__timelines["<data-composition-id>"] = tl`.
   - Host `id`, host `data-composition-id`, scene `#root` `data-composition-id`, and timeline key must match identically.
   - Use `gsap.fromTo` (never `from`). Never tween `display`, `visibility`, or `autoAlpha` on `.clip`. Never set CSS `transform` on an element GSAP transforms.
   - Every `<video>` clip is `muted` (no duplicate audio). Never nest `<video>` inside another timed `.clip`.
   - Every `<audio>` has an explicit `id`. Never set both `data-volume` and a `volume` lane in `data-automation` on the same `<audio>`. Write double-quoted JSON attributes (`&quot;`) when using `data-fx-chain` and `data-automation`.
   - All asset paths are relative (`assets/...`, zero leading `/`).
   - Captions live in one host (`data-track-kind="captions"`) with hard kills at each group's end (`tl.set(el, { opacity: 0, visibility: "hidden" }, end)`).
   - No edits to `src/`, `package.json`, `package-lock.json`, `supabase/`, `scripts/`, or existing `submission/` inputs.
