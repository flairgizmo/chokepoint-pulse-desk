#!/usr/bin/env python3
"""Voice one QNT Desk podcast episode in Fretful Oak and prepend the new intro.

Usage:
  python3 scripts/voice-episode.py --n 01 --title "The Internet of Value" \
      --script .podcast-scripts/ep-01.txt --out public/podcast/audio/ep-01.mp3

- Intro (new wording, title inserted) is voiced per episode.
- Body is chunked at sentence boundaries (~1300 chars) and voiced in parts
  with `tts speak`, then concatenated with ffmpeg.
- Final file is 24kHz mono 128k MP3, matching the existing episodes.
- Work files live under .podcast-voice/ep-NN/ (kept, not committed).
"""
import argparse
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

VOICE = "avocado_v2:vd2_quivering_oak"
INTRO_TEMPLATE = (
    "You're listening to QNT Desk. I'm Adam. We explain Quant, tokenisation, "
    "programmable money, AI and tech — simply, from the record. No hype, just "
    "what happened and what it means. This episode: {title}."
)
CHUNK_MAX = 1300


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        print(f"FAILED: {' '.join(cmd)}\n{r.stdout}\n{r.stderr}", file=sys.stderr)
        sys.exit(1)
    return r


def chunk_text(text):
    sentences = re.split(r"(?<=[.!?])\s+", text.replace("\n", " "))
    chunks, cur = [], ""
    for s in sentences:
        s = s.strip()
        if not s:
            continue
        if len(cur) + len(s) + 1 > CHUNK_MAX and cur:
            chunks.append(cur)
            cur = s
        else:
            cur = f"{cur} {s}".strip() if cur else s
    if cur:
        chunks.append(cur)
    return chunks


def tts(text, out_path):
    r = subprocess.run(
        ["tts", "speak", "--text-stdin", "--voice", VOICE, "--output", str(out_path)],
        input=text, capture_output=True, text=True,
    )
    if r.returncode != 0 or not out_path.exists() or out_path.stat().st_size == 0:
        print(f"TTS FAILED for {out_path}:\n{r.stdout}\n{r.stderr}", file=sys.stderr)
        sys.exit(1)


def concat_mp3s(parts, out_path):
    # Unique list file: several voice jobs run in parallel and must not share
    # one concat.txt (two jobs deleting the same file broke a final concat).
    fd, list_name = tempfile.mkstemp(prefix="concat-", suffix=".txt")
    lst = Path(list_name)
    with os.fdopen(fd, "w") as f:
        f.write("".join(f"file '{p.resolve()}'\n" for p in parts))
    try:
        run([
            "ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
            "-i", str(lst), "-ar", "24000", "-ac", "1", "-b:a", "128k", str(out_path),
        ])
    finally:
        lst.unlink(missing_ok=True)


def duration(path):
    r = run([
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "csv=p=0", str(path),
    ])
    return float(r.stdout.strip())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--n", required=True)
    ap.add_argument("--title", required=True)
    ap.add_argument("--script", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    n = args.n.zfill(2)
    work = Path(f".podcast-voice/ep-{n}")
    work.mkdir(parents=True, exist_ok=True)

    raw = Path(args.script).read_text()
    # Dump files start with the title line; drop it (the intro carries the title).
    lines = raw.split("\n", 1)
    body = lines[1] if len(lines) > 1 else raw
    body = re.sub(r"\s+", " ", body).strip()

    intro_path = work / "intro.mp3"
    if not intro_path.exists():
        tts(INTRO_TEMPLATE.format(title=args.title), intro_path)
    print(f"ep-{n} intro: {duration(intro_path):.1f}s")

    chunks = chunk_text(body)
    print(f"ep-{n} body: {len(chunks)} chunks, {len(body.split())} words")
    parts = []
    for i, ch in enumerate(chunks):
        p = work / f"part-{i:02d}.mp3"
        if not p.exists():
            tts(ch, p)
        parts.append(p)
    body_path = work / "body.mp3"
    concat_mp3s(parts, body_path)

    out = Path(args.out)
    concat_mp3s([intro_path, body_path], out)
    print(f"ep-{n} DONE: {duration(out):.1f}s -> {out}")


if __name__ == "__main__":
    main()
