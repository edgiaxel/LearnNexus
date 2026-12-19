#!/usr/bin/env python3
"""Master LearnNexus STACK 2026 semifinal voiceovers and build ducked BGM loop.

Stage 1 (--master-vo):
  - Trims false starts from submission/{Edgi.mp4,Deffa.mp4,Khaerul.mp4,Jonathan.mpeg}
  - Removes dead-air pauses longer than 0.30s down to 0.16s with 20ms crossfade padding
  - Applies speech cleanup filters and two-pass EBU R128 loudnorm (-16 LUFS, TP=-1.5)
  - Writes video/shared/audio/vo-01..05.mp3 and vo-segments.json

Stage 2 (--build-bgm):
  - Reads vo-segments.json (or timeline timing) and loops submission/BGM.mp3
    with a 1.5s crossfade to totalDuration, exporting video/shared/audio/bgm-loop.mp3
"""

import argparse
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SUBMISSION = ROOT / "submission"
AUDIO_OUT = ROOT / "video" / "shared" / "audio"

VOICE_SPECS = [
    {
        "id": "vo-01",
        "out": "vo-01-edgi-open.mp3",
        "speaker": "Edgi",
        "src": "Edgi.mp4",
        "start": 1.28,
        "end": 18.52,
        "silence_db": -34,
        "min_silence_d": 0.30,
        "target_gap": 0.10,
        "pre_filter": "highpass=f=80,lowpass=f=12000",
    },
    {
        "id": "vo-02",
        "out": "vo-02-deffa.mp3",
        "speaker": "Deffa",
        "src": "Deffa.mp4",
        "start": 14.40,
        "end": 42.05,
        "silence_db": -34,
        "min_silence_d": 0.30,
        "target_gap": 0.10,
        "pre_filter": "highpass=f=80,lowpass=f=12000",
    },
    {
        "id": "vo-03",
        "out": "vo-03-khaerul.mp3",
        "speaker": "Khaerul",
        "src": "Khaerul.mp4",
        "start": 17.75,
        "end": 43.55,
        "silence_db": -34,
        "min_silence_d": 0.30,
        "target_gap": 0.10,
        "pre_filter": "highpass=f=80,lowpass=f=12000",
    },
    {
        "id": "vo-04",
        "out": "vo-04-jonathan.mp3",
        "speaker": "Jonathan",
        "src": "Jonathan.mpeg",
        "start": 0.95,
        "end": 28.61,
        "silence_db": -52,
        "min_silence_d": 0.30,
        "target_gap": 0.10,
        "pre_filter": "highpass=f=85,afftdn=nf=-28,lowpass=f=11000",
    },
    {
        "id": "vo-05",
        "out": "vo-05-edgi-close.mp3",
        "speaker": "Edgi",
        "src": "Edgi.mp4",
        "start": 21.64,
        "end": 41.88,
        "silence_db": -34,
        "min_silence_d": 0.30,
        "target_gap": 0.10,
        "pre_filter": "highpass=f=80,lowpass=f=12000",
    },
]


def run(cmd):
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Command failed: {' '.join(cmd)}\n{proc.stderr}")
    return proc


def ffprobe_duration(path: Path) -> float:
    proc = run([
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(path),
    ])
    return float(proc.stdout.strip())


def detect_speech_segments(wav_path: Path, db: int, min_d: float, total_dur: float):
    proc = run([
        "ffmpeg",
        "-i",
        str(wav_path),
        "-af",
        f"silencedetect=n={db}dB:d={min_d}",
        "-f",
        "null",
        "-",
    ])
    starts = [float(x) for x in re.findall(r"silence_start:\s*([\d.]+)", proc.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end:\s*([\d.]+)", proc.stderr)]

    silences = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else total_dur
        silences.append((s, e))

    raw_speech = []
    cur = 0.0
    for s, e in silences:
        if s > cur + 0.04:
            raw_speech.append((cur, s))
        cur = e
    if cur < total_dur - 0.04:
        raw_speech.append((cur, total_dur))

    # Merge tiny gaps <= target_gap and keep small 55ms breath/tail margin around words
    pad = 0.055
    padded = []
    for a, b in raw_speech:
        pa = max(0.0, a - pad)
        pb = min(total_dur, b + pad)
        if padded and pa <= padded[-1][1] + 0.08:
            padded[-1] = (padded[-1][0], max(padded[-1][1], pb))
        else:
            padded.append((pa, pb))
    return padded


def two_pass_loudnorm(in_wav: Path, out_mp3: Path):
    pass1 = run([
        "ffmpeg",
        "-y",
        "-i",
        str(in_wav),
        "-af",
        "loudnorm=I=-16:TP=-1.5:LRA=9:print_format=json",
        "-f",
        "null",
        "-",
    ])
    m = re.search(r"\{\s*\"input_i\".*?\}", pass1.stderr, re.S)
    if not m:
        raise RuntimeError(f"Could not parse loudnorm pass1 stats for {in_wav}")
    stats = json.loads(m.group(0))

    filt = (
        f"loudnorm=I=-16:TP=-1.5:LRA=9:"
        f"measured_I={stats['input_i']}:"
        f"measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:"
        f"measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:"
        f"linear=true"
    )
    run([
        "ffmpeg",
        "-y",
        "-i",
        str(in_wav),
        "-af",
        filt,
        "-ar",
        "48000",
        "-ac",
        "2",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "192k",
        str(out_mp3),
    ])


def volumedetect(path: Path):
    proc = run(["ffmpeg", "-i", str(path), "-af", "volumedetect", "-f", "null", "-"])
    mean_m = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", proc.stderr)
    max_m = re.search(r"max_volume:\s*([-\d.]+)\s*dB", proc.stderr)
    return {
        "mean_db": float(mean_m.group(1)) if mean_m else None,
        "max_db": float(max_m.group(1)) if max_m else None,
    }


def master_voiceovers():
    AUDIO_OUT.mkdir(parents=True, exist_ok=True)
    report = {}

    with tempfile.TemporaryDirectory(prefix="ln-vo-") as tmp:
        tmp_dir = Path(tmp)
        for spec in VOICE_SPECS:
            src_path = SUBMISSION / spec["src"]
            raw_wav = tmp_dir / f"{spec['id']}_raw.wav"
            clean_wav = tmp_dir / f"{spec['id']}_clean.wav"
            joined_wav = tmp_dir / f"{spec['id']}_joined.wav"

            # 1. Extract coarse clean take window as 48kHz stereo PCM
            run([
                "ffmpeg",
                "-y",
                "-ss",
                f"{spec['start']:.3f}",
                "-to",
                f"{spec['end']:.3f}",
                "-i",
                str(src_path),
                "-vn",
                "-ar",
                "48000",
                "-ac",
                "2",
                "-c:a",
                "pcm_s16le",
                str(raw_wav),
            ])
            raw_dur = ffprobe_duration(raw_wav)

            # 2. Detect speech segments on raw window (with raw dynamic range)
            segments = detect_speech_segments(
                raw_wav, spec["silence_db"], spec["min_silence_d"], raw_dur
            )

            # 3. Apply noise/rumble cleanup
            run([
                "ffmpeg",
                "-y",
                "-i",
                str(raw_wav),
                "-af",
                spec["pre_filter"],
                "-ar",
                "48000",
                "-ac",
                "2",
                "-c:a",
                "pcm_s16le",
                str(clean_wav),
            ])

            # 4. Slice each speech segment with short 18ms edge fades and join with target_gap silence
            gap_wav = tmp_dir / f"{spec['id']}_gap.wav"
            run([
                "ffmpeg",
                "-y",
                "-f",
                "lavfi",
                "-i",
                "anullsrc=r=48000:cl=stereo",
                "-t",
                f"{spec['target_gap']:.3f}",
                "-c:a",
                "pcm_s16le",
                str(gap_wav),
            ])

            concat_list = tmp_dir / f"{spec['id']}_concat.txt"
            concat_lines = []
            out_segments = []
            cursor = 0.0

            for idx, (a, b) in enumerate(segments):
                seg_len = b - a
                if seg_len < 0.08:
                    continue
                seg_wav = tmp_dir / f"{spec['id']}_seg_{idx:02d}.wav"
                fade_d = min(0.018, seg_len * 0.25)
                fade_out_st = max(0.0, seg_len - fade_d)
                run([
                    "ffmpeg",
                    "-y",
                    "-ss",
                    f"{a:.3f}",
                    "-to",
                    f"{b:.3f}",
                    "-i",
                    str(clean_wav),
                    "-af",
                    f"afade=t=in:st=0:d={fade_d:.4f},afade=t=out:st={fade_out_st:.4f}:d={fade_d:.4f}",
                    "-c:a",
                    "pcm_s16le",
                    str(seg_wav),
                ])
                real_seg_dur = ffprobe_duration(seg_wav)
                out_segments.append({
                    "start": round(cursor, 3),
                    "end": round(cursor + real_seg_dur, 3),
                    "dur": round(real_seg_dur, 3),
                    "orig_start": round(spec["start"] + a, 3),
                    "orig_end": round(spec["start"] + b, 3),
                })
                concat_lines.append(f"file '{seg_wav}'")
                cursor += real_seg_dur
                if idx < len(segments) - 1:
                    concat_lines.append(f"file '{gap_wav}'")
                    cursor += spec["target_gap"]

            concat_list.write_text("\n".join(concat_lines) + "\n", encoding="utf-8")
            run([
                "ffmpeg",
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_list),
                "-c:a",
                "pcm_s16le",
                str(joined_wav),
            ])

            # 5. Two-pass loudnorm to -16 LUFS
            out_mp3 = AUDIO_OUT / spec["out"]
            two_pass_loudnorm(joined_wav, out_mp3)
            final_dur = ffprobe_duration(out_mp3)
            vol = volumedetect(out_mp3)

            report[spec["id"]] = {
                "file": f"video/shared/audio/{spec['out']}",
                "speaker": spec["speaker"],
                "duration": round(final_dur, 3),
                "mean_db": vol["mean_db"],
                "max_db": vol["max_db"],
                "segments": out_segments,
            }

    total_vo = sum(v["duration"] for v in report.values())
    report["_summary"] = {
        "total_speech_duration": round(total_vo, 3),
        "recommended_total_with_padding": round(0.45 + total_vo + 4 * 0.40 + 2.55, 3),
    }

    seg_file = AUDIO_OUT / "vo-segments.json"
    seg_file.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))


def build_bgm(total_duration: float):
    AUDIO_OUT.mkdir(parents=True, exist_ok=True)
    src_bgm = SUBMISSION / "BGM.mp3"
    out_bgm = AUDIO_OUT / "bgm-loop.mp3"

    with tempfile.TemporaryDirectory(prefix="ln-bgm-") as tmp:
        tmp_dir = Path(tmp)
        loop_wav = tmp_dir / "bgm-loop.wav"
        # Two copies of 67.94s BGM joined with 1.5s crossfade easily covers up to 134s
        run([
            "ffmpeg",
            "-y",
            "-i",
            str(src_bgm),
            "-i",
            str(src_bgm),
            "-filter_complex",
            "[0:a][1:a]acrossfade=d=1.5:c1=tri:c2=tri[a]",
            "-map",
            "[a]",
            "-t",
            f"{total_duration:.3f}",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(loop_wav),
        ])
        run([
            "ffmpeg",
            "-y",
            "-i",
            str(loop_wav),
            "-ar",
            "48000",
            "-ac",
            "2",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(out_bgm),
        ])
    dur = ffprobe_duration(out_bgm)
    vol = volumedetect(out_bgm)
    print(f"Built {out_bgm} (dur={dur:.3f}s, mean={vol['mean_db']} dB, max={vol['max_db']} dB)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--master-vo", action="store_true")
    parser.add_argument("--build-bgm", type=float, default=None, help="Total video duration in seconds")
    args = parser.parse_args()

    if args.master_vo:
        master_voiceovers()
    if args.build_bgm is not None:
        build_bgm(args.build_bgm)


if __name__ == "__main__":
    main()
