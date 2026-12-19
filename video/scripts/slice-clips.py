#!/usr/bin/env python3
"""Slice deterministic 16:9 and 9:16 silent demo sub-clips from Playwright 1080p captures."""

import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REC_A = ROOT / "recordings" / "take-a-single-user-core-crud-1080p.mp4"
REC_B = ROOT / "recordings" / "take-b-multi-user-splitscreen-1080p.mp4"
OUT_16X9 = ROOT / "video" / "shared" / "clips"
OUT_9X16 = ROOT / "video" / "shared" / "clips-9x16"


def run(cmd):
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Failed: {' '.join(cmd)}\n{proc.stderr}")
    return proc


def ffprobe_info(path: Path) -> str:
    proc = run([
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-show_entries",
        "stream=width,height,r_frame_rate,codec_name",
        "-of",
        "compact=p=0:nk=0",
        str(path),
    ])
    return proc.stdout.strip().replace("\n", " | ")


def slice_16x9():
    OUT_16X9.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="ln-c16-") as tmp:
        tmp_dir = Path(tmp)

        # 1. Entry Gateway -> Academic Spaces -> Studio spawn (1.0s -> 9.0s at 1.25x = 6.4s)
        run([
            "ffmpeg", "-y", "-ss", "1.0", "-to", "9.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.25,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_16X9 / "take-a-entry-spaces.mp4"),
        ])

        # 2. WASD Walk -> Overview + Tasks Create (11.5s -> 31.2s at 1.80x = 10.94s -> pad/align cleanly)
        # Split into Overview (11.5->15.0) + Tasks walk/create (21.5->31.0) so we skip excess empty walk
        p2a = tmp_dir / "p2a.mp4"
        p2b = tmp_dir / "p2b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "11.5", "-to", "15.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.15,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p2a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "21.5", "-to", "31.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.30,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p2b),
        ])
        lst2 = tmp_dir / "lst2.txt"
        lst2.write_text(f"file '{p2a}'\nfile '{p2b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst2),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_16X9 / "take-a-walk-workstations.mp4"),
        ])

        # 3. Resource Library + Whiteboard quick showcase (52.0->55.0 + 57.5->60.5 -> ~4.0s at 1.5x)
        p3a = tmp_dir / "p3a.mp4"
        p3b = tmp_dir / "p3b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "52.0", "-to", "55.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.5,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p3a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "57.5", "-to", "60.5", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.5,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p3b),
        ])
        lst3 = tmp_dir / "lst3.txt"
        lst3.write_text(f"file '{p3a}'\nfile '{p3b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst3),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_16X9 / "take-a-resources-wb.mp4"),
        ])

        # 4. Reload & Persistence Payoff: 31.2->36.8 at 1.8x (3.11s) + 36.8->39.6 at 1.0x (2.80s) -> 5.91s
        p4a = tmp_dir / "p4a.mp4"
        p4b = tmp_dir / "p4b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "31.2", "-to", "36.8", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.80,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p4a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "36.8", "-to", "39.8", "-i", str(REC_A),
            "-vf", "scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p4b),
        ])
        lst4 = tmp_dir / "lst4.txt"
        lst4.write_text(f"file '{p4a}'\nfile '{p4b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst4),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_16X9 / "take-a-reload-persist.mp4"),
        ])

        # 5. Take B Walk + Proximity + Two-Way Chat + Speech Bubbles (6.0s -> 19.8s at 1.35x = 10.2s)
        run([
            "ffmpeg", "-y", "-ss", "6.0", "-to", "19.8", "-i", str(REC_B),
            "-vf", "setpts=PTS/1.35,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_16X9 / "take-b-walk-chat.mp4"),
        ])

        # 6. Take B Live Whiteboard Sync (22.0s -> 29.7s at 1.25x = 6.16s, stops cleanly before undo/delete!)
        run([
            "ffmpeg", "-y", "-ss", "22.0", "-to", "29.7", "-i", str(REC_B),
            "-vf", "setpts=PTS/1.25,scale=1920:1080:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_16X9 / "take-b-whiteboard-sync.mp4"),
        ])


def slice_9x16():
    OUT_9X16.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="ln-c916-") as tmp:
        tmp_dir = Path(tmp)

        # 1. Entry & Spaces focused crop (x=360..1560, y=0..900 -> 1200x900 -> 1080x810)
        run([
            "ffmpeg", "-y", "-ss", "1.0", "-to", "9.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.25,crop=1200:900:360:0,scale=1080:810:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_9X16 / "take-a-entry-spaces-v.mp4"),
        ])

        # 2. Overview + Tasks drawer crop (x=700..1900, y=50..1030 -> 1200x980 -> 1080x882)
        p2a = tmp_dir / "v2a.mp4"
        p2b = tmp_dir / "v2b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "11.5", "-to", "15.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.15,crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p2a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "21.5", "-to", "31.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.30,crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p2b),
        ])
        lst2 = tmp_dir / "vlst2.txt"
        lst2.write_text(f"file '{p2a}'\nfile '{p2b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst2),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_9X16 / "take-a-walk-workstations-v.mp4"),
        ])

        # 3. Resource Library + Whiteboard vertical crop (x=700..1900, y=50..1030 -> 1080x882)
        p3a = tmp_dir / "v3a.mp4"
        p3b = tmp_dir / "v3b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "52.0", "-to", "55.0", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.5,crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p3a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "57.5", "-to", "60.5", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.5,crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p3b),
        ])
        lst3 = tmp_dir / "vlst3.txt"
        lst3.write_text(f"file '{p3a}'\nfile '{p3b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst3),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_9X16 / "take-a-resources-wb-v.mp4"),
        ])

        # 4. Reload & Persistence Payoff vertical crop (1200x980 -> 1080x882)
        p4a = tmp_dir / "v4a.mp4"
        p4b = tmp_dir / "v4b.mp4"
        run([
            "ffmpeg", "-y", "-ss", "31.2", "-to", "36.8", "-i", str(REC_A),
            "-vf", "setpts=PTS/1.80,crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p4a),
        ])
        run([
            "ffmpeg", "-y", "-ss", "36.8", "-to", "39.8", "-i", str(REC_A),
            "-vf", "crop=1200:980:700:50,scale=1080:882:flags=neighbor",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16",
            str(p4b),
        ])
        lst4 = tmp_dir / "vlst4.txt"
        lst4.write_text(f"file '{p4a}'\nfile '{p4b}'\n", encoding="utf-8")
        run([
            "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst4),
            "-c", "copy", "-movflags", "+faststart",
            str(OUT_9X16 / "take-a-reload-persist-v.mp4"),
        ])

        # 5. Take B Walk + Chat vertically stacked (y=408..928 keeps live chat + avatars + speech bubbles unclipped)
        run([
            "ffmpeg", "-y", "-ss", "6.0", "-to", "19.8", "-i", str(REC_B),
            "-filter_complex",
            "[0:v]setpts=PTS/1.35,crop=960:520:0:408[l];"
            "[0:v]setpts=PTS/1.35,crop=960:520:960:408[r];"
            "color=c=0x4A6B46:s=960x8:r=30[bar];"
            "[l][bar][r]vstack=inputs=3:shortest=1[v]",
            "-map", "[v]",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_9X16 / "take-b-walk-chat-stacked.mp4"),
        ])

        # 6. Take B Whiteboard Sync side-by-side cropped to BOTH drawers (y=24..944 keeps header + sticky notes intact)
        run([
            "ffmpeg", "-y", "-ss", "22.0", "-to", "29.7", "-i", str(REC_B),
            "-filter_complex",
            "[0:v]setpts=PTS/1.25,crop=536:920:418:24[l];"
            "[0:v]setpts=PTS/1.25,crop=536:920:1378:24[r];"
            "color=c=0x4A6B46:s=8x920:r=30[bar];"
            "[l][bar][r]hstack=inputs=3:shortest=1[v]",
            "-map", "[v]",
            "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-crf", "16", "-movflags", "+faststart",
            str(OUT_9X16 / "take-b-whiteboard-stacked.mp4"),
        ])


def main():
    slice_16x9()
    slice_9x16()
    for d in (OUT_16X9, OUT_9X16):
        print(f"=== {d.name} ===")
        for f in sorted(d.glob("*.mp4")):
            print(f"  {f.name}: {ffprobe_info(f)}")


if __name__ == "__main__":
    main()
