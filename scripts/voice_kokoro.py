#!/usr/bin/env python3
"""Render narration with Kokoro TTS (local, free) and emit WORD-LEVEL timing.

    .venv/bin/python scripts/voice_kokoro.py videos/NN-x/script.txt videos/NN-x/build/

script.txt: one beat per line. Blank lines and lines starting with # are ignored.
Put a cue marker in front of any word: `One [digit]digit gave him away.`
The cue gets the start time of the word that follows it, so animation events
are tied to the spoken word, not to hand-measured seconds.
Optional per-line pause after the line: end the line with `{pause=0.9}`.

Outputs in build/:
  vo.wav       whole narration, 24 kHz mono, lead-in + gaps included
  timing.json  {total, beats:[{i,start,end,text}], words:[{w,start,end,beat}], cues:{name:t}}
  timing.js    same data as `window.TIMING = {...}` so the HTML can load it from file://
"""
import json, re, sys, os
import numpy as np
import soundfile as sf
from kokoro import KPipeline

SR = 24000
LEAD = 0.25          # silence before the first word (Shorts: start talking at once)
GAP = 0.35           # default pause between beats
VOICE = os.environ.get("KOKORO_VOICE", "af_heart")
SPEED = float(os.environ.get("KOKORO_SPEED", "1.0"))


def parse(path):
    beats = []
    for raw in open(path, encoding="utf-8"):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        pause = GAP
        m = re.search(r"\{pause=([\d.]+)\}\s*$", line)
        if m:
            pause = float(m.group(1)); line = line[: m.start()].strip()
        cues, words = {}, []
        for tok in line.split():
            mm = re.match(r"^\[([\w-]+)\](.*)$", tok)
            if mm:
                cues[len(words)] = mm.group(1); tok = mm.group(2)
            if tok:
                words.append(tok)
        beats.append({"text": " ".join(words), "cues": cues, "pause": pause})
    return beats


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def main(script, outdir):
    os.makedirs(outdir, exist_ok=True)
    pipe = KPipeline(lang_code=VOICE[0], repo_id="hexgrad/Kokoro-82M")
    beats = parse(script)
    chunks = [np.zeros(int(LEAD * SR), dtype=np.float32)]
    t = LEAD
    out_beats, out_words, cues = [], [], {}
    for bi, b in enumerate(beats):
        audio_parts, toks = [], []
        off = 0.0
        for r in pipe(b["text"], voice=VOICE, speed=SPEED):
            a = r.audio.numpy() if hasattr(r.audio, "numpy") else np.asarray(r.audio)
            for tk in r.tokens or []:
                if tk.start_ts is None:
                    continue
                toks.append((tk.text, off + tk.start_ts, off + tk.end_ts))
            audio_parts.append(a); off += len(a) / SR
        a = np.concatenate(audio_parts).astype(np.float32)
        # trim trailing silence so gaps are what we asked for
        nz = np.where(np.abs(a) > 0.01)[0]
        if len(nz):
            a = a[: min(len(a), nz[-1] + int(0.08 * SR))]
        dur = len(a) / SR
        # map script words -> tokens (tokens split punctuation off)
        words = [w for w in b["text"].split()]
        wt = [tk for tk in toks if norm(tk[0])]
        k = 0
        for wi, w in enumerate(words):
            target = norm(w)
            st = en = None
            acc = ""
            while k < len(wt) and len(acc) < len(target):
                if st is None:
                    st = wt[k][1]
                acc += norm(wt[k][0]); en = wt[k][2]; k += 1
            if st is None:  # ran out of tokens — place at end
                st = en = dur
            out_words.append({"w": w, "start": round(t + st, 3), "end": round(t + en, 3), "beat": bi})
            if wi in b["cues"]:
                cues[b["cues"][wi]] = round(t + st, 3)
        out_beats.append({"i": bi, "start": round(t, 3), "end": round(t + dur, 3), "text": b["text"]})
        chunks.append(a)
        t += dur
        if bi < len(beats) - 1:
            chunks.append(np.zeros(int(b["pause"] * SR), dtype=np.float32)); t += b["pause"]
    chunks.append(np.zeros(int(0.6 * SR), dtype=np.float32)); t += 0.6
    audio = np.concatenate(chunks)
    sf.write(os.path.join(outdir, "vo.wav"), audio, SR)
    data = {"voice": VOICE, "speed": SPEED, "total": round(len(audio) / SR, 3),
            "beats": out_beats, "words": out_words, "cues": cues}
    json.dump(data, open(os.path.join(outdir, "timing.json"), "w"), indent=1)
    open(os.path.join(outdir, "timing.js"), "w").write("window.TIMING = " + json.dumps(data) + ";\n")
    wpm = len(out_words) / (data["total"] / 60)
    print(f"voice={VOICE} total={data['total']}s words={len(out_words)} ({wpm:.0f} wpm) cues={len(cues)}")
    for b in out_beats:
        print(f"  beat {b['i']+1}: {b['start']:6.2f}-{b['end']:6.2f}  {b['text'][:60]}")
    print("  cues:", ", ".join(f"{k}@{v}" for k, v in cues.items()))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
