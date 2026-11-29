/* engine.js — deterministic animation engine for the cinematic pipeline (v4).
 *
 * The whole picture is a PURE FUNCTION OF TIME: renderAt(t) sets every
 * attribute from t, nothing depends on wall-clock, CSS transitions or SMIL.
 * That gives:
 *   - frame-exact export (scripts/render_frames.py steps t = i/fps and screenshots)
 *   - free scrubbing/preview in the browser (?t=12.5 jumps there, space plays)
 *   - no click offset, no audio-clock drift, no realtime recording
 *
 * A video registers updaters:  E.on(t => { ... })   — called every frame, in order.
 * Timing comes from window.TIMING (written by scripts/voice_kokoro.py):
 *   E.C.name   cue time (start of the word marked [name] in script.txt)
 *   E.B[i]     beat {start,end,text}
 */
(function () {
  const E = (window.E = {});
  const updaters = [];
  E.on = (fn) => updaters.push(fn);

  // ---------- math ----------
  E.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  E.lerp = (a, b, p) => a + (b - a) * p;
  E.mix = (a, b, p) => a.map((v, i) => v + (b[i] - v) * p);
  const ease = (E.ease = {
    linear: (p) => p,
    in: (p) => p * p * p,
    out: (p) => 1 - Math.pow(1 - p, 3),
    inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    outExpo: (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)),
    inExpo: (p) => (p <= 0 ? 0 : Math.pow(2, 10 * p - 10)),
    outBack: (p) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
    outElastic: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  });
  /** 0→1 between a and b with easing (clamped). */
  E.ramp = (t, a, b, e = ease.out) => (b <= a ? (t >= a ? 1 : 0) : e(E.clamp((t - a) / (b - a))));
  /** visible window: fades in over din at a, out over dout ending at b. */
  E.win = (t, a, b, din = 0.4, dout = 0.35) =>
    Math.min(E.ramp(t, a, a + din, ease.out), 1 - E.ramp(t, b - dout, b, ease.inOut));
  /** 0→1→0 bump of length d starting at a. */
  E.bump = (t, a, d) => { const p = E.clamp((t - a) / d); return Math.sin(Math.PI * p); };
  /** damped shake offset at time t for a hit at a. */
  E.shake = (t, a, amp = 14, d = 0.5, seed = 1) => {
    if (t < a || t > a + d) return [0, 0];
    const k = 1 - (t - a) / d, w = (t - a) * 60;
    return [Math.sin(w * 1.3 + seed) * amp * k * k, Math.cos(w * 1.7 + seed * 2) * amp * k * k];
  };
  /** seeded RNG (mulberry32) — deterministic layouts. */
  E.rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // ---------- DOM ----------
  const NS = "http://www.w3.org/2000/svg";
  E.$ = (id) => document.getElementById(id);
  /** create svg element: E.mk('rect', {x:1}, parent) */
  E.mk = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) {
      if (k === "text") el.textContent = attrs[k];
      else el.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(el);
    return el;
  };
  /** set attributes only when changed (cheap per frame). */
  E.set = (el, attrs) => {
    if (!el) return;
    el.__c = el.__c || {};
    for (const k in attrs) {
      let v = attrs[k];
      if (typeof v === "number") v = Math.round(v * 1000) / 1000;
      if (el.__c[k] === v) continue;
      el.__c[k] = v;
      if (k === "text") el.textContent = v;
      else el.setAttribute(k, v);
    }
  };
  E.op = (el, o) => E.set(el, { opacity: E.clamp(o), visibility: o <= 0.001 ? "hidden" : "visible" });
  E.tf = (el, x = 0, y = 0, s = 1, r = 0) =>
    E.set(el, { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})` });
  /** blur-in: opacity + gaussian blur via filter url per element is slow; use a stepped CSS filter. */
  E.blur = (el, px) => E.set(el, { style: px > 0.05 ? `filter:blur(${px.toFixed(2)}px)` : "" });

  // ---------- paths ----------
  /** progressive stroke draw (path must have pathLength="100"). */
  E.draw = (el, p) => E.set(el, { "stroke-dasharray": "100 100", "stroke-dashoffset": 100 * (1 - E.clamp(p)) });
  E.along = (path, p) => {
    const L = path.getTotalLength(), q = E.clamp(p) * L;
    const a = path.getPointAtLength(q), b = path.getPointAtLength(Math.min(L, q + 0.5));
    return { x: a.x, y: a.y, angle: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI };
  };

  // ---------- numbers ----------
  E.fmt = (v, kind = "int") => {
    if (kind === "int") return Math.round(v).toLocaleString("en-US");
    if (kind === "usd") return "$" + Math.round(v).toLocaleString("en-US");
    if (kind === "1dp") return v.toFixed(1);
    if (kind === "pct1") return v.toFixed(1) + "%";
    if (kind === "pct0") return Math.round(v) + "%";
    return String(v);
  };

  // ---------- camera ----------
  /** world group camera: centre (cx,cy) of a W×H canvas shown at scale s. */
  E.camera = (g, cx, cy, s, W, H, dx = 0, dy = 0, rot = 0) =>
    E.set(g, { transform: `translate(${W / 2 + dx} ${H / 2 + dy}) rotate(${rot}) scale(${s}) translate(${-cx} ${-cy})` });

  // ---------- captions (word-level, from TIMING.words) ----------
  /** chunk words into caption groups: ≤maxWords, break after punctuation or long gaps. */
  E.captionGroups = (words, maxWords = 3) => {
    const groups = [];
    let cur = [];
    words.forEach((w, i) => {
      cur.push(w);
      const next = words[i + 1];
      const punct = /[.,!?;:…]$/.test(w.w);
      const gap = next ? next.start - w.end : 9;
      if (cur.length >= maxWords || punct || gap > 0.3 || !next || next.beat !== w.beat) {
        groups.push({ words: cur, start: cur[0].start, end: cur[cur.length - 1].end });
        cur = [];
      }
    });
    groups.forEach((g, i) => { g.hide = groups[i + 1] ? Math.min(groups[i + 1].start, g.end + 0.6) : g.end + 0.8; });
    return groups;
  };

  // ---------- timing ----------
  E.T = window.TIMING || { total: 10, beats: [], words: [], cues: {} };
  E.C = new Proxy(E.T.cues, { get: (o, k) => (k in o ? o[k] : (console.warn("missing cue", k), 0)) });
  E.B = E.T.beats;
  E.duration = E.T.total;

  // ---------- run ----------
  let last = -1;
  window.renderAt = (t) => { last = t; for (const fn of updaters) fn(t); return t; };
  window.ENGINE_READY = false;
  E.start = () => {
    const q = new URLSearchParams(location.search);
    window.ENGINE_READY = true;
    if (q.has("render")) { document.documentElement.classList.add("render"); renderAt(0); return; }
    // preview mode: scrub with ?t=, space = play/pause, ←/→ = ±2s, click = play
    let t0 = parseFloat(q.get("t") || "0"), playing = false, base = 0, startT = t0;
    const audio = document.querySelector("audio");
    const hud = document.getElementById("hud");
    renderAt(t0);
    const loop = () => {
      if (!playing) return;
      const t = startT + (performance.now() - base) / 1000;
      if (t >= E.duration) { playing = false; if (audio) audio.pause(); return; }
      renderAt(t);
      if (hud) hud.textContent = t.toFixed(2) + "s";
      requestAnimationFrame(loop);
    };
    const play = (from) => {
      startT = from; base = performance.now(); playing = true;
      if (audio) { audio.currentTime = from; audio.play().catch(() => {}); }
      requestAnimationFrame(loop);
    };
    const pause = () => { playing = false; if (audio) audio.pause(); };
    addEventListener("keydown", (e) => {
      if (e.code === "Space") { e.preventDefault(); playing ? pause() : play(last); }
      if (e.code === "ArrowRight") { pause(); renderAt(Math.min(E.duration, last + 2)); }
      if (e.code === "ArrowLeft") { pause(); renderAt(Math.max(0, last - 2)); }
      if (hud) hud.textContent = last.toFixed(2) + "s";
    });
    addEventListener("click", () => (playing ? pause() : play(last >= E.duration - 0.05 ? 0 : last)));
  };
})();
