# Video 08 — "These Bullet Holes Are Lying to You" — vertical Short — BUILD NOTE

**File:** `short-bullet-holes-that-lied.mp4` — 1080×1920, 30 fps, 35 s, ~13 MB, −14.4 LUFS. Pairs with long-form 07.
**Voice:** Kokoro `bm_fable,bm_lewis`, speed 0.88. Uses `template/kit.js` (captions, camera) and `../07-missing-holes-long/bomber.js`.

**Gate 1:** frame 1 = "THESE HOLES ARE LYING TO YOU" (8.4% of height) over a bomber full of holes — `check_frame1.py` PASS.
**Gate 2:** `check_hook.py` PASS — "bullet holes" spoken at 0.89 s; length 35 s (inside 25–45 s). Three WARN
gaps of ~4.3 s between cues are covered by motion (plates stamping, ghost planes falling, camera push):
frame-diff near-frozen 0%.

| metric | 05 | **08** | bar |
|---|---|---|---|
| median frame-diff | 6.51 | **5.15** | ≥1.5 |
| first-5 s median | — | **4.45** | ≥1.0 |
| burst (max) | 40.8 | **24.2** | ≥25 |
| near-frozen | 0% | **0%** | ≤10% |
| voice over bed | +9.6 dB | **+11.4 dB** | ≥+10 |

**Below the bar:** burst 24.2 vs 25. The meter samples once a second, so the "WRONG." flash (0.24 s) is
mostly missed; a stronger flash did not move it. Left as is rather than adding a fake cut — the Short changes
every second (median 5.15).
**Loop:** last line "…remember the planes that never came back." → frame 1 headline returns at 33.6 s.
