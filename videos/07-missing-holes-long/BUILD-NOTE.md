# Video 07 — "The Planes That Never Came Back" (survivorship bias) — long-form — BUILD NOTE

**File:** `planes-that-never-came-back.mp4` — 1920×1080, 30 fps, 5:38, ~67 MB, −14.4 LUFS. Pipeline v4 + `template/kit.js`. Not uploaded.
**Voice:** Kokoro `bm_fable,bm_lewis`, speed 0.82 (same deep voice as 06).
**Extras:** 3 thumbnails for Test & Compare (`thumbnail-a/b/c.png`, all PASS `check_frame1.py --thumb`), `captions.srt` (144 cues), `youtube-publish-pack.md`.
**Shared:** `bomber.js` (top-down bomber + hit sampler) is also used by Short 08 and the thumbnails.

## Order of work (3 gates)
Gate 1 first: title "The Planes That Never Came Back — Survivorship Bias" + 3 thumbnail sentences that
complete it without repeating its words. Then the script. Gate 2: `check_hook.py` PASS — "bombers" spoken
at 2.99 s, 22 visual events in the first minute.

## Structure
Hook (holes pop onto a bomber, ghosts fall, "lying.", armor plates stamp on → "exactly backwards", engines
light up, 3 promises) → P1 armor problem (weight vs speed/fuel/range, shot down, holes counted, Ellenberg's
per-square-foot table) → P2 Wald (SRG card, 1902 → 1938 → USA timeline, "where are the missing holes?") →
**P3 the simulation** (random hits are even; 200 seeded bombers fly, engine-hit planes fall, 120 come back,
their holes fly onto one plane: engines clean, the lost planes' engine holes appear as dashed rings) →
P4 the gap (expected vs observed bars from the same simulation; Wald's 1943 memo) → P5 everywhere (132
cats 1987, buildings, dropouts, funds with computed survivor average) → P6 three questions → recap.
The simulation is computed in the page (seed 7, loss chance per engine hit 0.8) — numbers on screen are
real outputs of it, labelled illustrative.

## Numbers (final file)
| metric | 06 | **07** | bar |
|---|---|---|---|
| median frame-diff | 1.55 | **1.56** | ≥1.5 |
| burst (max) | 50.3 | **47.3** | ≥25 |
| near-frozen <0.2 (whole) | 2.7% | **2.7%** | — |
| near-frozen in first 60 s | 0.0% | **0.0%** | ≤10% |
| voice over bed | +12.0 dB | **+10.6 dB** | ≥+10 |

## Iterations
- v1 stills review: camera push cropped the engine row and the eyebrow; "looks safe" sat on the wing;
  "80 LOST" overlapped "120 COME BACK"; bottom lines cut by the push; memo title broke mid-word;
  only ~46 cats; fund labels ran off the right edge.
- v2 (final): all of the above fixed; gap chart now builds on "gap" instead of 4 s later.

## Honest rewatch
Worth rewatching: the 200 bombers → holes flying onto one plane → dashed "missing holes" on the engines
(~2:40–3:05), and the expected-vs-observed gap chart. Weakest left: (1) Part 2 is text-heavy (no image of
Wald — none used on purpose); (2) the cat injury curve is a shape only, not the paper's data; (3) voice is
+10.6 dB over the bed — passes, but less margin than 06; (4) checked by measurement and stills, not by ear.
