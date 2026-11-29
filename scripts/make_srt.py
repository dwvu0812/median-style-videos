#!/usr/bin/env python3
"""Write YouTube subtitles (.srt) from build/timing.json word timings.

    python3 scripts/make_srt.py videos/NN/build/timing.json videos/NN/captions.srt

Cues are ≤42 characters / ≤2.8 s, split on punctuation, timed to the spoken words.
"""
import json, sys


def ts(t):
    t = max(0, t); h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int(round((s % 1) * 1000)) % 1000:03d}"


def main(src, out):
    words = json.load(open(src))["words"]
    cues, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        text = " ".join(x["w"] for x in cur)
        nxt = words[i + 1] if i + 1 < len(words) else None
        end = (nxt is None or nxt["beat"] != w["beat"] or w["w"][-1] in ".?!," and len(text) > 18
               or len(text) > 34 or w["end"] - cur[0]["start"] > 2.8)
        if end:
            cues.append((cur[0]["start"], w["end"] + 0.15, text)); cur = []
    with open(out, "w") as f:
        for k, (a, b, txt) in enumerate(cues, 1):
            if k < len(cues):
                b = min(b, cues[k][0] - 0.02)
            f.write(f"{k}\n{ts(a)} --> {ts(b)}\n{txt}\n\n")
    print(f"{len(cues)} cues -> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
