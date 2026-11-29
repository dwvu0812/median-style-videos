# Video 05 — "One Digit Caught Him" (Benford's Law) — vertical Short — BUILD NOTE

**File:** `short-one-digit-caught-him.mp4` — 1080×1920, 30 fps, 57.9 s, H.264 + AAC 192k, ~26 MB.
**First video made with pipeline v4** (see WORKFLOW.md §10). Not uploaded.

## Story (one idea)
A state employee stole ~$1.9M with 23 fake checks, kept every check under $100k,
made the amounts "random" — and that was the mistake: real-world numbers start with 1
about 30% of the time (Benford's Law), his started with 7, 8, 9. Loop ending: "one digit
can give you away" flows back into frame 1 "ONE DIGIT CAUGHT HIM".

Case: State of Arizona v. Wayne James Nelson (Arizona State Treasurer's office), total
$1,878,687.58, 23 checks, as described by Mark Nigrini (Journal of Accountancy, 1999).
Check amounts on screen are **illustrative** (labelled on screen); only the total, the
count and the 7/8/9 pattern come from the case. Benford numbers: P(1)=30.1%, P(9)=4.6%,
9→10 needs +11.1%.

## Beats (cue = spoken word in script.txt)
1. Hook 0–5.9: 23 checks fly into a pile, counter runs to $1,877,910+, punch-in on the
   first digit of the top check (turns coral). Payoff in the picture at frame 1.
2. 6.4–15: checks MORPH into a bar chart (one bar per check), scanner reads every amount,
   $100,000 line draws, bars shuffle on "random".
3. 15.5–18.7: first digits under the bars turn coral on "mistake"; bars fall away, the
   number field rushes the camera on "not random".
4. 19–28.5: prices / populations / river lengths tickers; first digits light mint;
   dashed "your guess: 11% each" bins.
5. 29–33.8: music drops out 0.5 s, BOOM on "Wrong", digits pour into the bins, real
   Benford bars rise, 30.1% counts up, 4.6% on "nine".
6. 34–43: "Why?" → growth ruler: a number grows at a steady rate 1→10, the time it spends
   on each first digit draws the Benford shape again (×2 vs +11%).
7. 43.6–46.5: "Benford's Law" + formula; the 23 checks come back.
8. 46.9–52.5: each check morphs into a coral block in its first-digit bin: towers on
   7/8/9 vs the "honest numbers" outline, ×10, FLAGGED stamp + boom.
9. 53–57.9: magnifier audit, dive into the 9 tower, flash, checks fly in again = loop.

## Numbers (scripts/measure_framediff.py, final file)
| metric | old Shorts | GPS cinematic v3 | **05 v3** | bar |
|---|---|---|---|---|
| median frame-diff | 0.20 | 2.03 | **6.51** | ≥1.5 |
| burst (max) | 4.1 | 10.6 | **40.8** | ≥25 |
| near-frozen <0.2 | 51% | 0% | **0%** | ≤10% |
| near-frozen <0.5 | 62% | 12.8% | **0%** | ~0% |
| first-5 s median | 0.33 | 1.25 | **10.1** | ≥1.0 |
Grain does not inflate the meter (no-grain render measured 6.36 / 0% frozen).
Audio: −14.1 LUFS integrated; voice sits +9.6 dB over the bed while talking.

## Iterations
- v1: whole story working. Faults found on rewatch: 6–14 s bars static, data cards small,
  "Why?" frame empty, honest-numbers outline too dim, loop flash too long/grey, caption
  "HUNDRED THOUSAND DOLLARS," clipped at the frame edge, "4.6%" overlapping "5.1%",
  end zoom leaking into the loop frames, `top` name clash with window.top (page dead).
- v2: scanner across the bars (+ ticks), bigger cards, giant "Why?", filled peri outline,
  0.15 s loop flash, captions auto-fit to 980 px.
- v3: mix rebalanced (v2 had SFX louder than the voice: +1.8 dB → +9.6 dB), two-pass
  linear loudnorm, final re-encode 413 MB → 26 MB (lighter grain + denoise).

## Honest rewatch
Would I rewatch it? Yes — the check→bar morph, the "Wrong" drop, the growth ruler that
re-draws the Benford shape, and the blocks stacking into 7/8/9 towers are the parts worth
replaying, and the loop seam is clean. Weakest left: (1) the voice is Kokoro af_heart —
clear but slightly flat on the punchlines ("Wrong."); (2) beat 7 (43–46 s) is the calmest
stretch — title + formula only; (3) I could not *listen* to the mix myself — balance is
measured, not heard. Swap voice: `KOKORO_VOICE=am_michael` and re-run the 4 commands.
