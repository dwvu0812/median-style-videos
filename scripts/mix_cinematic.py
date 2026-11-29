#!/usr/bin/env python3
"""Cinematic audio mix (pipeline v4): voice + synthesized SFX + synthesized score.

    .venv/bin/python scripts/mix_cinematic.py videos/NN/build/

Reads build/vo.wav, build/timing.json, build/sfx.json (dumped from the page by
render_frames.py --dump-sfx, so SFX sit on the exact frames the picture uses).
Writes build/mix.wav (48 kHz stereo, loudness-normalised to -14 LUFS, TP -1).

Everything is synthesized with numpy — no sample packs, no licensing:
  score : dark pulse (A minor), pad, sub; drops out for 0.45 s before the
          biggest hit ("silence before the boom"), swells in the last act
  sfx   : flick, whoosh, swish, boom, hit, stamp, riser, rise, pop, tick,
          ping, chime, block, shuffle, fall, note1..note10
  duck  : score ducks ~7 dB under the voice (envelope follower)
Optional build/score.json overrides: {"bpm":96, "drops":[t,...], "swell_from":t}
"""
import json, os, subprocess, sys
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
rng = np.random.default_rng(7)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, "low", fs=SR, output="sos"), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, "high", fs=SR, output="sos"), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "band", fs=SR, output="sos"), x)


def env(n, a, d, curve=4.0):
    """attack a sec, exponential decay over d sec."""
    t = np.arange(n) / SR
    e = np.where(t < a, t / max(a, 1e-4), np.exp(-curve * (t - a) / max(d, 1e-4)))
    return e


def tone(f, dur, kind="sine"):
    t = np.arange(int(dur * SR)) / SR
    if kind == "sine":
        return np.sin(2 * np.pi * f * t)
    if kind == "saw":
        return 2 * ((f * t) % 1) - 1
    if kind == "tri":
        return 2 * np.abs(2 * ((f * t) % 1) - 1) - 1


def noise(dur):
    return rng.standard_normal(int(dur * SR))


# ---------------------------------------------------------------- SFX
def sfx_flick():          # paper card snapping into place
    n = noise(0.09); return bp(n, 1800, 7000) * env(len(n), 0.002, 0.05, 5) * 0.5


def sfx_whoosh(d=0.55):
    n = noise(d); t = np.linspace(0, 1, len(n))
    out = np.zeros_like(n)
    for i, f in enumerate(np.linspace(400, 3500, 12)):      # moving band-pass sweep
        seg = slice(int(i * len(n) / 12), int((i + 1) * len(n) / 12))
        out[seg] = bp(n, f * 0.7, f * 1.3)[seg]
    return out * np.sin(np.pi * t) ** 1.5 * 0.7


def sfx_swish():
    return sfx_whoosh(0.35) * 0.8


def sfx_boom():           # sub drop + noise burst = trailer hit
    d = 2.2; t = np.arange(int(d * SR)) / SR
    f = 30 + 70 * np.exp(-t * 9)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    body = lp(noise(d), 900) * np.exp(-t * 7) * 0.8
    crack = hp(noise(d), 2500) * np.exp(-t * 30) * 0.5
    return np.tanh(1.6 * (sub * 1.1 + body + crack)) * 0.9


def sfx_hit():
    d = 0.8; t = np.arange(int(d * SR)) / SR
    return np.tanh(2 * (np.sin(2 * np.pi * 55 * t) * np.exp(-t * 6) + lp(noise(d), 1500) * np.exp(-t * 14) * 0.6)) * 0.7


def sfx_stamp():
    d = 0.9; t = np.arange(int(d * SR)) / SR
    thump = np.sin(2 * np.pi * (80 + 60 * np.exp(-t * 30)) * t) * np.exp(-t * 9)
    slap = bp(noise(d), 300, 3000) * np.exp(-t * 40)
    return np.tanh(2.2 * (thump + slap * 0.9)) * 0.9


def sfx_riser(d=1.0):     # noise + pitch sweep up into a hit
    t = np.arange(int(d * SR)) / SR
    p = t / d
    f = 200 + 1800 * p ** 2
    sweep = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.25
    n = hp(noise(d), 1500) * 0.6
    return (sweep + n) * p ** 2.2 * 0.8


def sfx_rise():
    d = 0.8; t = np.arange(int(d * SR)) / SR
    f = 440 * 2 ** (t / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) * 0.25


def sfx_pop(f=880):
    d = 0.18; t = np.arange(int(d * SR)) / SR
    return np.sin(2 * np.pi * f * (1 + 0.5 * np.exp(-t * 60)) * t) * np.exp(-t * 28) * 0.5


def sfx_tick():
    n = noise(0.03); return hp(n, 4000) * env(len(n), 0.0005, 0.015, 6) * 0.5


def sfx_ping():
    return (tone(1320, 0.9) * 0.5 + tone(1980, 0.9) * 0.2) * env(int(0.9 * SR), 0.003, 0.7, 4) * 0.35


def sfx_chime():
    out = np.zeros(int(2.0 * SR))
    for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
        s = tone(f, 1.8) * env(int(1.8 * SR), 0.004, 1.5, 3.5) * 0.18
        o = int(i * 0.06 * SR); out[o:o + len(s)] += s
    return out


def sfx_block():          # wooden block landing on a stack
    d = 0.25; t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) + bp(noise(d), 600, 2500) * np.exp(-t * 50) * 0.5) * 0.6


def sfx_shuffle():
    out = np.zeros(int(0.6 * SR))
    for i in range(7):
        s = sfx_flick(); o = int(i * 0.075 * SR); out[o:o + len(s)] += s * 0.8
    return out


def sfx_fall():
    d = 1.2; t = np.arange(int(d * SR)) / SR
    f = 900 * np.exp(-t * 2)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.15 + lp(noise(d), 1200) * 0.3) * np.exp(-t * 2.5)


NOTE = {i + 1: 220 * 2 ** (s / 12) for i, s in enumerate([0, 3, 5, 7, 10, 12, 15, 17, 19, 22])}  # A minor pentatonic up


def sfx_note(k):
    f = NOTE[k]; d = 0.7
    s = tone(f * 2, d, "tri") * 0.6 + tone(f * 4, d) * 0.2
    return s * env(int(d * SR), 0.004, 0.5, 4) * 0.35


SFX = {"flick": sfx_flick, "whoosh": sfx_whoosh, "swish": sfx_swish, "boom": sfx_boom, "hit": sfx_hit,
       "stamp": sfx_stamp, "riser": sfx_riser, "rise": sfx_rise, "pop": sfx_pop, "tick": sfx_tick,
       "ping": sfx_ping, "chime": sfx_chime, "block": sfx_block, "shuffle": sfx_shuffle, "fall": sfx_fall}
PRE = {"riser": 1.0}      # risers END on their cue


# ---------------------------------------------------------------- score
def score(total, bpm, drops, swell_from):
    n = int(total * SR); t = np.arange(n) / SR
    beat = 60 / bpm
    # chord roots per bar: Am - F - C - G  (i - VI - III - VII), 4 beats each
    roots = [110.0, 87.31, 130.81, 98.0]
    bar = (t / (4 * beat)).astype(int) % 4
    root = np.array(roots)[bar]
    # pulse bass: eighth notes, filtered saw, envelope per eighth
    ph8 = (t / (beat / 2)) % 1
    e8 = np.exp(-ph8 * 5)
    saw = 2 * ((np.cumsum(root / 2) / SR) % 1) - 1
    bass = lp(saw, 420) * e8 * 0.35
    sub = np.sin(2 * np.pi * np.cumsum(root / 2) / SR) * 0.25 * (0.6 + 0.4 * e8)
    # pad: root + minor/major third + fifth, detuned saws, slow filter
    pad = np.zeros(n)
    third = np.where(np.isin(bar, [0]), 1.1892, 1.2599)       # minor third on Am, major elsewhere
    for ratio, g in [(1, 0.5), (third, 0.35), (1.4983, 0.35), (2, 0.2)]:
        for det in (-0.12, 0.12):
            pad += (2 * ((np.cumsum(root * ratio * 2 ** (det / 12)) / SR) % 1) - 1) * g
    pad = lp(pad, 900) * 0.07
    # hi pulse ticks on 16ths in the last act
    ph16 = (t / (beat / 4)) % 1
    hats = hp(noise(total), 7000) * np.exp(-ph16 * 40) * 0.05
    kick_ph = (t / beat) % 1
    kick = np.sin(2 * np.pi * (50 + 90 * np.exp(-kick_ph * 25)) * kick_ph * beat) * np.exp(-kick_ph * 9) * 0.3
    swell = np.clip((t - swell_from) / 2.0, 0, 1)
    mix = bass + sub + pad + hats * swell + kick * swell
    # dropouts: 0.45 s silence before each drop time, back in hard on the hit
    g = np.ones(n)
    for d in drops:
        a, b = int((d - 0.5) * SR), int(d * SR)
        g[max(0, a):max(0, b)] = 0
        if a > 0:
            fade = np.linspace(1, 0, min(a, int(0.12 * SR)))
            g[a - len(fade):a] *= fade
    # fade in/out
    g *= np.clip(t / 0.05, 0, 1) * np.clip((total - t) / 0.4, 0, 1)
    return mix * g


def main(build):
    timing = json.load(open(os.path.join(build, "timing.json")))
    ev = json.load(open(os.path.join(build, "sfx.json")))
    cfg = {}
    if os.path.exists(os.path.join(build, "score.json")):
        cfg = json.load(open(os.path.join(build, "score.json")))
    total = ev["duration"]
    n = int(total * SR) + SR
    # voice 24k -> 48k
    vo, vsr = sf.read(os.path.join(build, "vo.wav"))
    vo = resample_poly(vo, SR, vsr) if vsr != SR else vo
    voice = np.zeros(n); voice[: len(vo)] = vo[: n]
    # sfx bus
    fx = np.zeros(n)
    for e in ev["sfx"]:
        k = e["kind"]
        if e["gain"] <= 0:
            continue
        s = sfx_note(int(k[4:])) if k.startswith("note") else SFX[k]() if k in SFX else None
        if s is None:
            print("unknown sfx", k); continue
        o = int((e["t"] - PRE.get(k, 0)) * SR)
        if o < 0:
            s = s[-o:]; o = 0
        m = min(len(s), n - o); fx[o:o + m] += s[:m] * e["gain"]
    # score
    cues = ev["cues"]
    drops = cfg.get("drops", [cues[c] for c in ("wrong", "never") if c in cues])
    swell_from = cfg.get("swell_from", cues.get("his", total * 0.75))
    mus = np.zeros(n)
    sc = score(total, cfg.get("bpm", 96), drops, swell_from); mus[: len(sc)] = sc
    # duck music under voice
    ve = np.abs(voice)
    ve = lp(ve, 6, 1)
    duck = 1 - 0.55 * np.clip(ve / (np.percentile(ve[ve > 1e-4], 70) + 1e-9), 0, 1)
    mus *= duck
    MUS, FX = cfg.get("music_gain", 0.17), cfg.get("fx_gain", 0.20)
    fx *= 1 - 0.5 * (1 - duck)        # sfx duck half as much as music: hits stay punchy, words stay clear
    mix_m = voice * 1.0 + fx * FX + mus * MUS
    talk = np.abs(lp(np.abs(voice), 4, 1)) > 0.01
    rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
    print(f"voice over bed while talking: {rms(voice[talk]) - rms((fx * FX + mus * MUS)[talk]):+.1f} dB (aim >= +10; music {rms(voice[talk]) - rms(mus[talk] * MUS):+.1f}, fx {rms(voice[talk]) - rms(fx[talk] * FX):+.1f})")
    # stereo: music + fx slightly wide, voice centre
    widen = np.roll(mus * MUS + fx * FX * 0.35, int(0.012 * SR))
    L = mix_m + 0.25 * widen; R = mix_m - 0.25 * widen + 0.25 * np.roll(mus * MUS, int(0.007 * SR))
    st = np.stack([L, R], 1)[: int(total * SR)]
    st /= np.max(np.abs(st)) + 1e-9
    raw = os.path.join(build, "mix-raw.wav")
    sf.write(raw, st * 0.8, SR, subtype="PCM_24")
    out = os.path.join(build, "mix.wav")
    # two-pass loudnorm, LINEAR (one static gain + true-peak limit) so the mix balance is kept
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json",
                        "-f", "null", "-"], capture_output=True, text=True)
    js = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
    af = (f"loudnorm=I=-14:TP=-1:LRA=11:linear=true:measured_I={js['input_i']}:measured_TP={js['input_tp']}"
          f":measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", af, "-ar", str(SR), out], check=True)
    os.remove(raw)
    print(f"mix -> {out} ({total:.2f}s, {len(ev['sfx'])} sfx, drops at {drops})")


if __name__ == "__main__":
    main(sys.argv[1])
