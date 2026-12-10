#!/usr/bin/env python3
"""Muse voice -> pipeline v4 timing. The person makes the voice with Muse; this script only
hands them the lines and turns their audio files into build/vo.wav + timing.json/js.

    # 1. lines for Muse: one spoken line per beat of script.txt ([cue] marks and {pause} removed)
    python3 scripts/voice_muse.py export videos/NN/script.txt
    #    -> videos/NN/lines.txt  (read each line with Muse, save as audio/vo-01.mp3, vo-02.mp3, ...
    #       e.g. python3 scripts/render_voice.py videos/NN/lines.txt videos/NN/audio/  if `tts` is on PATH)

    # 1b. (optional) draft timing with no audio, to build the animation while the voice is recorded
    python3 scripts/voice_muse.py draft videos/NN/script.txt videos/NN/build/ [170]

    # 2. import: join the files with the script's pauses, estimate word times, write timing
    .venv/bin/python scripts/voice_muse.py import videos/NN/script.txt videos/NN/audio/ videos/NN/build/

Word times: Muse gives no word timestamps, so each word's time is estimated inside its line.
The line's audio is split at its silences (commas, full stops); when the number of silences
matches the punctuation breaks in the text, each phrase is pinned to its own speech segment,
and words inside a phrase are spread by syllable length. Typical error ±0.15 s — fine for
animation cues; put a cue on the FIRST word of a phrase when it must land exactly.
script.txt format is the same as for Kokoro: one beat per line, [cue]word, {pause=0.6}.
"""
import json, os, re, subprocess, sys
try:
    import numpy as np            # only `import` needs it (.venv); `export` runs on plain python3
except ImportError:
    np = None

SR = 24000
LEAD = 0.25
GAP = 0.35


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
        beats.append({"text": " ".join(words), "words": words, "cues": cues, "pause": pause})
    return beats


def load(path):
    """decode any audio file to mono float32 at SR with ffmpeg"""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def speech_segments(a, min_gap=0.14, thr_db=-38):
    """[(start,end)] of speech inside a line, split at silences >= min_gap seconds"""
    hop = int(0.01 * SR)
    n = len(a) // hop
    rms = np.sqrt(np.mean(a[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms / (rms.max() + 1e-12))
    floor = np.percentile(db, 10)                    # room tone / music bed level
    on = db > max(thr_db, floor + 10)
    segs, start, quiet = [], None, 0
    for i, v in enumerate(on):
        if v:
            if start is None: start = i
            quiet = 0
        elif start is not None:
            quiet += 1
            if quiet * 0.01 >= min_gap:
                segs.append((start * 0.01, (i - quiet + 1) * 0.01)); start = None; quiet = 0
    if start is not None:
        segs.append((start * 0.01, (len(on) - quiet) * 0.01))
    return segs


def weight(w):
    core = re.sub(r"[^\w]", "", w)
    if not core:
        return 0.0                         # "—", "…": not spoken
    return 0.6 + 0.12 * len(core)          # a syllable has a base length, longer spellings a bit more


def phrases(words):
    """split word indexes at punctuation -> [[i, i+1, ...], ...]"""
    out, cur = [], []
    for i, w in enumerate(words):
        if not re.sub(r"[^\w]", "", w):            # a bare dash/ellipsis token ends the phrase before it
            if cur: out.append(cur); cur = []
            continue
        cur.append(i)
        if re.search(r"[.,;:!?…—]$", w):
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out


def spread(idx, words, a, b):
    ws = [weight(words[i]) for i in idx]; tot = sum(ws); t = a; res = {}
    for i, w in zip(idx, ws):
        d = (b - a) * w / tot; res[i] = (t, t + d); t += d
    return res


def time_words(words, a):
    segs = speech_segments(a)
    if not segs:
        segs = [(0.0, len(a) / SR)]
    ph = phrases(words)
    while len(segs) > len(ph) > 0:                   # extra breaths: merge the two segments with the smallest gap
        k = min(range(len(segs) - 1), key=lambda j: segs[j + 1][0] - segs[j][1])
        segs[k:k + 2] = [(segs[k][0], segs[k + 1][1])]
    times = {i: (0.0, 0.0) for i, w in enumerate(words) if not re.sub(r"[^\w]", "", w)}
    if len(segs) == len(ph):                         # one speech segment per phrase: pin them
        for p, (s, e) in zip(ph, segs):
            times.update(spread(p, words, s, e))
    else:                                            # fall back: whole line, skipping silences
        times.update(spread(list(range(len(words))), words, segs[0][0], segs[-1][1]))
    return times, len(segs) == len(ph)


def cmd_export(script):
    beats = parse(script)
    out = os.path.join(os.path.dirname(os.path.abspath(script)), "lines.txt")
    open(out, "w", encoding="utf-8").write("\n".join(b["text"] for b in beats) + "\n")
    print(f"{len(beats)} lines -> {out}")
    print("Read each line with Muse and save as audio/vo-01.mp3, vo-02.mp3, ... (same order).")


def cmd_import(script, audio_dir, outdir):
    beats = parse(script)
    files = sorted(f for f in os.listdir(audio_dir) if re.match(r"vo-\d+\.(mp3|wav|m4a|aac|flac)$", f))
    if len(files) != len(beats):
        sys.exit(f"script.txt has {len(beats)} lines but {audio_dir} has {len(files)} vo-NN files — they must match 1:1")
    os.makedirs(outdir, exist_ok=True)
    chunks = [np.zeros(int(LEAD * SR), dtype=np.float32)]
    t = LEAD
    out_beats, out_words, cues, pinned = [], [], {}, 0
    for bi, (b, f) in enumerate(zip(beats, files)):
        a = load(os.path.join(audio_dir, f))
        nz = np.where(np.abs(a) > 0.01)[0]
        if len(nz):                                   # trim the silence Muse leaves at both ends
            a = a[max(0, nz[0] - int(0.03 * SR)): min(len(a), nz[-1] + int(0.08 * SR))]
        dur = len(a) / SR
        times, ok = time_words(b["words"], a); pinned += ok
        for wi, w in enumerate(b["words"]):
            s, e = times[wi]
            if not re.sub(r"[^\w]", "", w):
                continue                              # dash/ellipsis tokens are not words
            out_words.append({"w": w, "start": round(t + s, 3), "end": round(t + e, 3), "beat": bi})
            if wi in b["cues"]:
                cues[b["cues"][wi]] = round(t + s, 3)
        out_beats.append({"i": bi, "start": round(t, 3), "end": round(t + dur, 3), "text": b["text"]})
        chunks.append(a); t += dur
        if bi < len(beats) - 1:
            chunks.append(np.zeros(int(b["pause"] * SR), dtype=np.float32)); t += b["pause"]
    chunks.append(np.zeros(int(0.6 * SR), dtype=np.float32))
    audio = np.concatenate(chunks)
    import soundfile as sf
    sf.write(os.path.join(outdir, "vo.wav"), audio, SR)
    data = {"voice": "muse", "speed": None, "total": round(len(audio) / SR, 3),
            "beats": out_beats, "words": out_words, "cues": cues, "word_timing": "estimated"}
    json.dump(data, open(os.path.join(outdir, "timing.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    open(os.path.join(outdir, "timing.js"), "w", encoding="utf-8").write("window.TIMING = " + json.dumps(data, ensure_ascii=False) + ";\n")
    wpm = len(out_words) / (data["total"] / 60)
    print(f"muse: total={data['total']}s words={len(out_words)} ({wpm:.0f} tiếng/phút) cues={len(cues)} "
          f"phrases pinned to silences in {pinned}/{len(beats)} lines")
    for b in out_beats:
        print(f"  beat {b['i']+1}: {b['start']:6.2f}-{b['end']:6.2f}  {b['text'][:60]}")
    print("  cues:", ", ".join(f"{k}@{v}" for k, v in cues.items()))


def cmd_draft(script, outdir, rate=170.0):
    """timing WITHOUT audio, so the animation can be built while the voice is being recorded.
    Each tiếng gets 60/rate s, punctuation adds a short breath. `import` later overwrites it with real times."""
    beats = parse(script)
    os.makedirs(outdir, exist_ok=True)
    per = 60.0 / rate
    t = LEAD
    out_beats, out_words, cues = [], [], {}
    for bi, b in enumerate(beats):
        t0, k = t, 0.0
        for wi, w in enumerate(b["words"]):
            if not re.sub(r"[^\w]", "", w):
                continue
            d = per * weight(w) / 1.1
            out_words.append({"w": w, "start": round(t0 + k, 3), "end": round(t0 + k + d, 3), "beat": bi})
            if wi in b["cues"]:
                cues[b["cues"][wi]] = round(t0 + k, 3)
            k += d + (0.28 if re.search(r"[.,;:!?…—]$", w) else 0)
        dur = k
        out_beats.append({"i": bi, "start": round(t0, 3), "end": round(t0 + dur, 3), "text": b["text"]})
        t = t0 + dur + (b["pause"] if bi < len(beats) - 1 else 0)
    total = round(t + 0.6, 3)
    data = {"voice": "draft", "speed": None, "total": total, "beats": out_beats, "words": out_words,
            "cues": cues, "word_timing": "draft"}
    json.dump(data, open(os.path.join(outdir, "timing.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    open(os.path.join(outdir, "timing.js"), "w", encoding="utf-8").write("window.TIMING = " + json.dumps(data, ensure_ascii=False) + ";\n")
    print(f"DRAFT timing (no audio, {rate:.0f} tiếng/phút): total={total}s cues={len(cues)} -> {outdir}")
    print("  re-run `import` once the Muse files exist — the page follows the new times by itself")


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "export":
        cmd_export(sys.argv[2])
    elif len(sys.argv) in (4, 5) and sys.argv[1] == "draft":
        cmd_draft(sys.argv[2], sys.argv[3], *(float(x) for x in sys.argv[4:]))
    elif len(sys.argv) == 5 and sys.argv[1] == "import":
        cmd_import(*sys.argv[2:])
    else:
        print(__doc__); sys.exit(1)
