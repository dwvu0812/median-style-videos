#!/usr/bin/env python3
"""Gate 2 check for pipeline v4 — the opening holds people (WORKFLOW.md §9).

    .venv/bin/python scripts/check_hook.py videos/NN/animation.html --payoff "stole|caught"

Replaces check_density.py for v4 pages (that script only reads the old BEATS[]/scenes[]
arrays). It reads the word timings Kokoro wrote (build/timing.json next to the page) and
the cues the page actually uses (C.name / E.C.name in animation.html), then checks:

  1. PAYOFF SPOKEN BY 5 s.  The first spoken match of --payoff (regex, case-insensitive,
     matched on the spoken words, e.g. "stole|two million") must START before 5.0 s.
     It is also the title's promise: the click is confirmed in 5 s or people leave.
  2. HOOK DENSITY.  >= 6 visual events (cues the page uses) in the first 60 s.
  3. NO DEAD STRETCH IN THE FIRST MINUTE.  Gap between used cues in the first 60 s:
     Shorts <= 4 s, long-form <= 8 s — otherwise WARN (continuous motion may still
     cover it; look at that stretch with --stills, and confirm with measure_framediff).
  4. SHORTS LENGTH.  Shorts > 45 s = WARN: harder to watch to the end and to loop.

Shorts vs long-form is taken from the page size (height > width = Short) unless
--kind is given. Exit code 1 on FAIL.
"""
import argparse, json, os, re, sys


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html")
    ap.add_argument("--payoff", required=True, help='regex on spoken words, e.g. "stole|caught"')
    ap.add_argument("--timing", help="timing.json (default: build/timing.json next to the page)")
    ap.add_argument("--kind", choices=["short", "long"])
    a = ap.parse_args()

    html = open(a.html, encoding="utf-8").read()
    tpath = a.timing or os.path.join(os.path.dirname(os.path.abspath(a.html)), "build", "timing.json")
    T = json.load(open(tpath))
    words, cues, total = T["words"], T["cues"], T["total"]

    kind = a.kind
    if not kind:
        m = re.search(r'viewBox="0 0 (\d+) (\d+)"', html)
        kind = "short" if m and int(m.group(2)) > int(m.group(1)) else "long"

    fails, warns = [], []
    print(f"page: {a.html}  ({kind}, {total:.1f}s, voice {T.get('voice')})")

    # 1. payoff spoken by 5 s — match on the joined spoken words, map back to word start
    text, starts = "", []
    for w in words:
        starts.append((len(text), w["start"]))
        text += w["w"] + " "
    m = re.search(a.payoff, text, re.I)
    if not m:
        fails.append(f"payoff /{a.payoff}/ is never spoken")
    else:
        t_pay = max(s for i, s in starts if i <= m.start())
        print(f"payoff “{m.group(0)}” spoken at {t_pay:.2f}s")
        if t_pay >= 5.0:
            fails.append(f"payoff spoken at {t_pay:.1f}s — must be before 5 s (say the title's promise first)")

    # 2–3. cues the page actually uses, inside the first 60 s
    # used = C.name, or the name as a string (e.g. ["prices","pops"].forEach(c => ... C[c]))
    used = set(re.findall(r"\b(?:E\.)?C\.([A-Za-z_]\w*)", html)) | set(re.findall(r"[\"']([A-Za-z_]\w*)[\"']", html))
    times = sorted(t for k, t in cues.items() if k in used and t <= 60.0)
    unused = sorted(k for k in cues if k not in used)
    print(f"visual events in first 60s: {len(times)} (cues used by the page)")
    if unused:
        print(f"  cues marked in script but not used by the page: {', '.join(unused[:12])}{' …' if len(unused) > 12 else ''}")
    if len(times) < 6:
        fails.append(f"only {len(times)} visual events in the first 60 s — need >= 6")
    limit = 4.0 if kind == "short" else 8.0
    edge = min(60.0, total)
    pts = [0.0] + times + [edge]
    gaps = [(b - a_, a_, b) for a_, b in zip(pts, pts[1:]) if b - a_ > limit]
    for g, s, e in gaps:
        warns.append(f"no cue for {g:.1f}s ({s:.1f}–{e:.1f}s) — check that stretch moves (limit {limit:.0f}s)")

    # 4. Shorts length
    if kind == "short" and total > 45:
        warns.append(f"Short is {total:.0f}s — aim for 25–45 s unless the story needs more (easier to finish and loop)")

    for w in warns: print("WARN:", w)
    for f in fails: print("FAIL:", f)
    print("PASS" if not fails else "")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
