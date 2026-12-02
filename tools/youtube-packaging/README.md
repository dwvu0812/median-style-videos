# youtube-packaging tools

Small, dependency-free Python tools for the packaging lint in `WORKFLOW.md`
(section "Packaging lint — title + thumbnail as one pairing").

Vendored 2026-12-02 from [jakeschincariol/youtube-agent-skill](https://github.com/jakeschincariol/youtube-agent-skill)
(8,445 stars, MIT licence, no API key). Same layout as upstream `skills/` so the
tools' relative paths keep working — only the `.py` tools and `hooks.json` are
vendored, the skill prose lives in `WORKFLOW.md`.

## Run

```bash
python3 tools/youtube-packaging/yt-package/title.py --title "..." --thumb "THUMB WORDS"
python3 tools/youtube-packaging/yt-script/hookscore.py --hook "one line"
python3 tools/youtube-packaging/yt-retention/retention.py retention.csv --duration 600
python3 tools/youtube-packaging/yt-viral/swipe.py collected.json --min 2.0
python3 tools/youtube-packaging/yt-chapters/chapters.py transcript.srt
python3 tools/youtube-packaging/yt-edit/deadair.py transcript.srt
```

## What each does

- `yt-package/title.py` — lint title + thumbnail as ONE pairing: ≤60 chars desktop,
  ≤40 mobile (check the mobile cut keeps the subject), thumbnail must not repeat
  the title, max 3 words on the thumbnail, needs a number/name/date.
- `yt-script/hookscore.py` — score a spoken hook on 5 properties (specificity,
  address, stakes, curiosity, brevity). WEAK signal only: it is calibrated on
  talking-head hooks and barely separates a creator's hits from misses. Our
  paradox-claim openings score low on it while real view data says otherwise —
  never a publish gate.
- `yt-retention/retention.py` — read a Studio Audience-retention CSV export:
  hook leak (<25% lost in first 30 s is healthy), cliffs, slide.
- `yt-viral/swipe.py` — rank collected videos by multiple over their OWN
  channel's median (needs ≥4 videos per channel). Input: JSON list of
  `{"channel","title","views","url","duration"}`.
- `yt-chapters/chapters.py` — chapters from a transcript, validated against
  YouTube's rules (first 0:00, ≥3, each ≥10 s — one broken rule kills all).
- `yt-edit/deadair.py` — edit decision list (dead air, filler, retakes) from
  an `.srt`/`.vtt`/Whisper transcript.
