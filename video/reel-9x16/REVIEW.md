# Review Notes: LearnNexus 9:16 Vertical Instagram Reel

> Historical production QA notes for the existing render. Not revalidated during the 25 December 2026 documentation update.

- **Creative calls:** Recomposed the 16:9 story cleanly for `1080x1920` inside Instagram Reels' active safe band (`y: 240-1310px`), reserving `0-168px` top and `1340-1920px` bottom strictly for clean `#F7F4EC`/`#EEF1E8` breathing space. Cropped `Take A` around active drawers/studio (`1200x980` -> `1080x882`) and stacked `Take B` Nadia/Bima halves (`vstack` for chat/bubbles, side-by-side `hstack` for synced whiteboard drawers) so text remains legible on phone screens.
- **Fixes applied from snapshot & check review:**
  - Converted sub-stages to `.clip` blocks to eliminate `text_occluded` and GSAP `immediateRender` conflicts (`0` runtime/layout/craft/audio errors).
  - Adjusted `Take B` chat vertical crop (`y=408`) and whiteboard crop (`y=24`) after inspecting raw frame sheets so speech bubbles and `Team Whiteboard` headers never clip.
  - Added `09-multiuser-realtime-split.png` opening preview (`0.0-2.45s`) in `s04` and immediate visibility on `s02`/`s05` seams to prevent blank cut frames.
- **Measured vs. looked vs. not heard:** `hyperframes check --json` passed (`ok: true`, `0` errors across all categories). Contact sheets (`review-beats.jpg`, seams) inspected visually; voiceovers listened directly; final rendered MP4 audio verified via `ffprobe` and `ffmpeg volumedetect`.
- **Weakest shot:** Stacked `Take B` split-screen compresses two horizontal studios into one vertical column; mitigated by tight action-centric cropping around the live chat messages, floating bubbles, and side-by-side whiteboard pads.
- **Warnings kept on purpose:** 5 `nested_media_start_basis_ambiguous` lint warnings on sequential scene `<video>` tags and `outside_safe_zone` generic multi-platform TikTok/Shorts margin advisories (content stays inside Instagram Reels safe zone above `y=1330px`).
