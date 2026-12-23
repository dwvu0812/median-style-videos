#!/usr/bin/env python3
"""Gate 1 check — the 2-second stranger test, run BEFORE rendering (WORKFLOW.md §9 "3 cửa viral").

    .venv/bin/python scripts/check_frame1.py videos/NN/animation.html            # Short / video frame 1
    .venv/bin/python scripts/check_frame1.py videos/NN/thumbnail.html --thumb    # long-form thumbnail

What a feed viewer sees in ~1 s is the BIGGEST text plus where the picture is.
This script renders frame 1 (renderAt(0)) or the thumbnail page and checks:

  1. BIGGEST TEXT IS A SENTENCE, not a label.  The largest visible text block (stacked
     lines of similar size are joined: "THE HOLES / LIED" is one sentence) must
     contain >= 2 words with letters (e.g. "HE STOLE $1.9M", "HẮN LẤY 43 TỶ" — any language).
     A bare number / symbol ("$122,851", "400×", "50.7%") as the biggest thing = FAIL:
     a stranger cannot tell what it means in 2 s.
  2. THE SENTENCE IS BIG.  The biggest sentence-like line must be >= 4.5% of frame
     height (vertical) / >= 7% (16:9 thumbnail) — readable on a phone, muted.
  3. STAKES ARE ON SCREEN.  Some visible text must carry a concrete stake: a number,
     money, a time, or a person ("he", "you", "bạn", "người", "tiền"…). Pure abstraction = WARN.
  4. NO EMPTY THIRD.  No horizontal band of the usable area taller than 1/3 of it may
     be empty (Shorts usable area: y < 1420 of 1920, above YouTube's UI).

It cannot judge if the sentence is *interesting* — read the top-3 lines it prints
out loud and ask: "do I know what this is about, and why I should watch?" (human gate).
Exit code 1 on FAIL.
"""
import argparse, asyncio, glob, os, re, sys
from playwright.async_api import async_playwright

JS = r"""
(t) => {
  if (window.renderAt) renderAt(t);
  const H = innerHeight, out = [];
  for (const el of document.querySelectorAll('text')) {
    const txt = el.textContent.trim(); if (!txt) continue;
    let o = 1, n = el, hidden = false;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      if (cs.visibility === 'hidden' || cs.display === 'none') { hidden = true; break; }
      o *= parseFloat(cs.opacity || '1'); n = n.parentNode;
    }
    if (hidden || o < 0.5) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.bottom < 0 || r.top > H || r.right < 0 || r.left > innerWidth) continue;
    out.push({ txt, h: r.height, y: r.top, cx: r.left + r.width / 2, o: +o.toFixed(2) });
  }
  // join stacked lines into one block: a headline split over 2–3 lines is ONE sentence
  out.sort((a, b) => a.y - b.y);
  const blocks = [];
  for (const l of out) {
    const b = blocks.find((q) => l.y >= q.top && l.y - q.bottom < 0.6 * Math.min(l.h, q.lineH) &&
                                 Math.min(l.h, q.lineH) / Math.max(l.h, q.lineH) > 0.45 && Math.abs(l.cx - q.cx) < 0.6 * innerWidth);
    if (b) { b.txt += " " + l.txt; b.h = Math.max(b.h, l.h); b.bottom = l.y + l.h; b.lineH = l.h; }
    else blocks.push({ txt: l.txt, h: l.h, y: l.y, top: l.y, bottom: l.y + l.h, lineH: l.h, cx: l.cx, o: l.o });
  }
  blocks.sort((a, b) => b.h - a.h);
  return blocks;
}
"""


def words(s):
    # any language: a word = a run of letters (Vietnamese syllables like "Họ", "ở" count)
    return re.findall(r"[^\W\d_][^\W\d_'’]*", s)


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html"); ap.add_argument("--t", type=float, default=0.0)
    ap.add_argument("--thumb", action="store_true", help="16:9 thumbnail page (1280x720)")
    ap.add_argument("--w", type=int); ap.add_argument("--h", type=int)
    a = ap.parse_args()
    vertical = not a.thumb and (a.h or 1920) > (a.w or 1080)
    W, H = (1280, 720) if a.thumb else (a.w or 1080, a.h or 1920)
    url = "file://" + os.path.abspath(a.html) + ("" if a.thumb else "?render=1")
    exe = os.environ.get("CHROMIUM_PATH") or (sorted(glob.glob(os.path.expanduser(
        "~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell"))) or [None])[-1]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=exe, args=["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] if sys.platform == "darwin" else [])
        pg = await b.new_page(viewport={"width": W, "height": H})
        await pg.goto(url)
        if not a.thumb:
            await pg.wait_for_function("window.ENGINE_READY === true", timeout=30000)
        await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
        lines = await pg.evaluate(JS, a.t)
        # ink rows for the empty-band check
        usable = 1420 if vertical else H
        shot = await pg.screenshot(type="png")
        await b.close()

    import numpy as np, io
    from PIL import Image
    img = np.asarray(Image.open(io.BytesIO(shot)).convert("L"), dtype=float)[:usable]
    ink = (img > 60).mean(axis=1) > 0.004          # a row "has something" if >0.4% of pixels are bright
    longest, run = 0, 0
    for v in ink:
        run = 0 if v else run + 1; longest = max(longest, run)
    empty_frac = longest / usable

    fails, warns = [], []
    print(f"frame: {a.html} @ t={a.t}s  ({W}x{H}{', thumbnail' if a.thumb else ''})")
    print("biggest visible text (what a stranger reads first):")
    for l in lines[:3]:
        print(f"  {100 * l['h'] / H:5.1f}% of height  “{l['txt'][:60]}”")
    if not lines:
        fails.append("no readable text on frame 1 — the stranger has nothing to read")
    else:
        top = lines[0]
        if len(words(top["txt"])) < 2:
            fails.append(f"the BIGGEST text “{top['txt'][:30]}” is a label/number, not a sentence — "
                         "make a ≤6-word sentence the biggest thing (e.g. “HE STOLE $1.9M”)")
        sent = [l for l in lines if len(words(l["txt"])) >= 2]
        need = 0.07 if a.thumb else 0.045
        if not sent or sent[0]["h"] / H < need:
            fails.append(f"no sentence is big enough (biggest {100 * (sent[0]['h'] / H if sent else 0):.1f}% "
                         f"of height, need ≥{100 * need:.1f}%) — readable on a phone, muted")
        stake = re.compile(r"(\$|£|€|¥|₫|\d|%|\b(he|she|you|your|they|we|i|man|woman|people|thief|killer|dead|lie|lied|lies|lying"
                           r"|bạn|tôi|họ|anh|chị|em|ông|bà|người|ai|chết|sống|tiền|triệu|tỷ|tỉ|nghìn|đồng|lừa|nói dối|mất|giết|tù|năm|ngày|giờ|phút)\b)", re.I)
        if not any(stake.search(l["txt"]) for l in lines[:6]):
            warns.append("no concrete stake visible (number, money, time or a person) — abstraction loses the feed")
    if empty_frac > 1 / 3:
        fails.append(f"an empty band covers {100 * empty_frac:.0f}% of the usable height — never leave a third empty")
    print(f"largest empty band: {100 * empty_frac:.0f}% of usable height")
    for w in warns: print("WARN:", w)
    for f in fails: print("FAIL:", f)
    print("PASS — now read the top line out loud: do I know what this is about and why to watch?" if not fails else "")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    asyncio.run(main())
