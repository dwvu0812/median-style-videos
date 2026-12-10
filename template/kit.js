/* kit.js — shared building blocks for pipeline-v4 videos (load after engine.js).
 * Everything here was copy-pasted between videos 05/06/07 before; use it instead.
 *
 *   const K = Kit({ W: 1920, H: 1080, parts: { hook: 0, p1: 5, ... } });   // parts = beat index each chapter starts at
 *   const { T, G, sfx, section, eyebrow, pop, mixHex, captions, camera } = K;
 *
 *   T(parent, x, y, text, {size, w, fill, anchor, ls, serif, italic, attrs})   text element
 *   G(parent)                         new <g> (default parent: #world)
 *   sfx(t, kind, gain)                schedule a sound (read by mix_cinematic.py via window.SFX)
 *   section(key, fn)                  chapter group: fades in/out at its chapter edges, fn(t, g) runs while visible
 *   eyebrow(key, "PART 1 — …")        chapter label top-left (+ whoosh)
 *   pop(el, t, a, b, x, y, s0)        pop element in at a (scale s0→1), fade out at b
 *   mixHex(a, b, p)                   blend two #rrggbb colours
 *   fit(el, maxW)                     shrink a text's font-size until it is <= maxW wide (Vietnamese runs ~20% longer than English)
 *   captions({x, y, size, maxW, key, hot})   word-by-word burned captions (Shorts) into #caps
 *   camera({pushes, shakes, flashes, fadeFixed})   breathing camera on #world + push-ins + shakes + white flash (fadeFixed:false for looping Shorts)
 */
(function () {
  const { $, mk, set, op, ramp, win, bump, lerp, clamp, ease } = E;
  window.COL = { MINT: "#6FCF97", PERI: "#7E9BFF", CORAL: "#FF6B5E", INK: "#F2F2F2", GREY: "#8A8A8A", DIM: "#3A3A3A", CHAR: "#161616", SLATE: "#6980A5", GOLD: "#FFD27A" };
  const { INK, GREY, DIM, MINT, CORAL } = window.COL;

  window.Kit = function ({ W = 1920, H = 1080, parts = {} } = {}) {
    const B = E.B, END = E.duration;
    const SFX = (window.SFX = window.SFX || []);
    const sfx = (t, kind, gain = 1) => { if (isFinite(t)) SFX.push({ t: +Math.max(0, t).toFixed(3), kind, gain }); };
    const T = (parent, x, y, text, o = {}) => mk("text", Object.assign({ x, y, text, class: o.serif ? "serif" : "sans", "font-size": o.size || 40,
      "font-weight": o.w || (o.serif ? 400 : 700), fill: o.fill || INK, "text-anchor": o.anchor || "middle", "letter-spacing": o.ls || 0 },
      o.italic ? { "font-style": "italic" } : {}, o.attrs || {}), parent);
    const G = (parent = $("world")) => mk("g", {}, parent);
    const keys = Object.keys(parts);
    const partStart = (k) => B[parts[k]].start;
    const partEnd = (k) => { const i = keys.indexOf(k); return i + 1 < keys.length ? B[parts[keys[i + 1]]].start - 0.4 : END; };
    function section(key, fn, din = 0.6, dout = 0.6) {
      const g = G(); const a = partStart(key) - 0.3, b = partEnd(key) + 0.4;
      E.on((t) => { const v = win(t, a, b, din, dout); op(g, v); if (v > 0) fn(t, g); });
      return g;
    }
    function eyebrow(key, text, x = 120, y = 104) {
      const el = T($("fixed"), x, y, text, { size: 26, w: 700, fill: GREY, anchor: "start", ls: 6 });
      const line = mk("line", { x1: x, x2: x, y1: y + 20, y2: y + 20, stroke: DIM, "stroke-width": 2 }, $("fixed"));
      E.on((t) => { const a = partStart(key), b = partEnd(key); const v = win(t, a - 0.2, b, 0.5, 0.5); op(el, v); op(line, v);
        set(line, { x2: x + 420 * ramp(t, a, a + 1.2, ease.inOut) }); });
      sfx(partStart(key) - 0.25, "whoosh", 0.5);
    }
    function pop(el, t, a, b = 1e9, x = 0, y = 0, s0 = 0.6, e = ease.outBack) {
      const p = ramp(t, a, a + 0.45, e), o = ramp(t, a, a + 0.25) * (1 - ramp(t, b - 0.35, b));
      set(el, { transform: `translate(${x} ${y}) scale(${lerp(s0, 1, p)})`, opacity: o, visibility: o <= 0.001 ? "hidden" : "visible" });
      return o;
    }
    function mixHex(a, b, p) {
      const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
      return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(p)).toString(16).padStart(2, "0")).join("");
    }
    function fit(el, maxW) {
      let fs = +el.getAttribute("font-size");
      for (let i = 0; i < 30 && el.getComputedTextLength() > maxW; i++) { fs *= 0.95; el.setAttribute("font-size", fs.toFixed(1)); }
      return el;
    }
    /** word-by-word captions; key = regex of words to colour, hot = regex of key words shown in CORAL instead of MINT */
    function captions({ x = W / 2, y = H - 500, size = 76, maxW = W - 100, key = /^$/, hot = /^$/, words = 3 } = {}) {
      const groups = E.captionGroups(E.T.words, words);
      const capText = mk("text", { x, y, class: "cap", "font-size": size, "text-anchor": "middle" }, $("caps"));
      let cur = -1, fit = 1, spans = [];
      E.on((t) => {
        const gi = groups.findIndex((g) => t >= g.start - 0.05 && t < g.hide);
        if (gi !== cur) {
          cur = gi; while (capText.firstChild) capText.removeChild(capText.firstChild); spans = [];
          if (gi >= 0) groups[gi].words.forEach((w, i) => spans.push({ sp: mk("tspan", { text: (i ? " " : "") + w.w.replace(/[.,…]+$/, "").toUpperCase() }, capText), w }));
          fit = gi >= 0 ? Math.min(1, maxW / Math.max(1, capText.getComputedTextLength())) : 1;
        }
        if (gi < 0) { op(capText, 0); return; }
        const pin = ramp(t, groups[gi].start - 0.05, groups[gi].start + 0.12, ease.outBack);
        set(capText, { opacity: 1, visibility: "visible", transform: `translate(${x} ${y}) scale(${lerp(0.85, 1, pin) * fit}) translate(${-x} ${-y})` });
        spans.forEach(({ sp, w }) => { const on = t >= w.start - 0.03, k = key.test(w.w);
          set(sp, { fill: on ? (k ? (hot.test(w.w) ? CORAL : MINT) : INK) : "#9A9A9A" }); });
      });
    }
    /** pushes: [[a, b, x, y, zoom]], shakes: [[t, amp]], flashes: [[t, strength]] */
    function camera({ pushes = [], shakes = [], flashes = [], breathe = 1, extra, fadeFixed = true } = {}) {
      E.on((t) => {
        let cx = W / 2 + Math.sin(t * 0.11) * 14 * breathe, cy = H / 2 + Math.cos(t * 0.09) * 9 * breathe, s = 1 + 0.015 * breathe + 0.01 * breathe * Math.sin(t * 0.07), dx = 0, dy = 0;
        pushes.forEach(([a, b, x, y, k]) => { const z = ramp(t, a, a + 1.4, ease.inOut) * (1 - ramp(t, b, b + 1.0, ease.inOut)); cx = lerp(cx, x, z); cy = lerp(cy, y, z); s *= lerp(1, k, z); });
        if (extra) ({ cx, cy, s } = extra(t, { cx, cy, s }));
        shakes.forEach(([a, amp], i) => { const [x, y] = E.shake(t, a, amp, 0.45, i + 1); dx += x; dy += y; });
        E.camera($("world"), cx, cy, s, W, H, dx, dy);
        let f = 0; flashes.forEach(([a, k]) => (f += k * bump(t, a, 0.24)));
        set($("flash"), { opacity: clamp(f) });
        if (fadeFixed && $("fixed")) op($("fixed"), 1 - ramp(t, END - 0.8, END - 0.2));
      });
    }
    return { T, G, sfx, SFX, section, eyebrow, pop, mixHex, fit, captions, camera, partStart, partEnd, END, W, H };
  };
})();
