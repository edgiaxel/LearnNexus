# Review Notes: LearnNexus 16:9 Semifinal Video

> Historical production QA notes for the existing render. Not revalidated during the 25 December 2026 documentation update.

- **Creative calls:** Chose warm cream `#F7F4EC` editorial ground + real crisp `1080p` app gameplay over generic dark motion-graphic slides so every claim maps directly to verified M5.5 code (`UI-01..UI-08b`). Mastered all 4 teammates' raw audio files by removing blown takes and pauses `>0.30s` down to `0.10s`, normalizing loudness uniformly (`-18.8 dB` mean), and ducking `BGM.mp3` (`45% -> 24% -> 45%`).
- **Fixes applied from snapshot & check review:**
  - Converted sub-stages inside `s01`..`s05` into `.clip` blocks so GSAP `immediateRender` never occluded prior stages (`0` lint/layout/craft/audio errors).
  - Bumped all supporting tag/caption sizes to `>= 28px` and staggered diagram nodes to eliminate `dead_stretch` warnings.
  - Added `09-multiuser-realtime-split.png` opening preview (`0.0-2.45s`) in `s04-realtime-arch.html` and removed fade-from-0 opacity traps on scene starts (`s02`, `s05`) so every seam frame (`16.4s`, `42.2s`, `66.4s`, `92.25s`) holds live content.
  - Split `c26` in `captions.html` and enlarged `arch-stage` bottom padding (`168px`) so captions never crowd the database boxes.
- **Measured vs. looked vs. not heard:** Automated `hyperframes check --json` passed `runtime`, `layout`, `craft`, and `audio` (`0` errors, `0` warnings). Visual beats and seam frames inspected via PNG contact sheets. Mastered `vo-01..05.mp3` and raw `BGM.mp3` listened directly via `read_file`; final rendered MP4 audio mix measured via `ffprobe`, `hyperframes audio`, and `ffmpeg volumedetect`.
- **Weakest shot:** `s04-realtime-arch` architecture SVG diagram is informative rather than interactive footage; balanced by flanking it immediately with `09-multiuser-realtime-split.png` and real `Take B` split-screen chat/whiteboard video.
- **Warnings kept on purpose:** 5 `nested_media_start_basis_ambiguous` lint notices on sequential sub-composition `<video>` elements inside `s03-prototype.html` and `s04-realtime-arch.html`, because keeping all videos inside their owning scene sub-composition preserves clean Studio modularity.
