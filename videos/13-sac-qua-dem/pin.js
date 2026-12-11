/* pin.js — shared drawings for video 13 (long) and Shorts 14–16.
 * Load after engine.js + kit.js, then call Pin.init({ T }) once.
 *   Pin.cell(parent)   -> { g, update(t, { fill, stuck, heat, crowd, glowCrust }) }  opened Li-ion cell, 60 ions (illustrative)
 *   Pin.icon(parent)   -> { g, update(pct, col) }                                     battery icon with % text
 *   Pin.phone(parent)  -> { g, update({ pct, charging, hot, t }) }                     phone with big % on screen
 *   Pin.pillow(parent) -> g                                                           pillow outline
 *   Pin.thermo(parent) -> { g, update(tempC, col) }                                   thermometer 0–45 °C
 */
const Pin = (() => {
  const { mk, set, clamp, lerp, ease } = E;
  let T;
  const N = 60;
  function init(o) { T = o.T; }

  function cell(parent) {
    const g = mk("g", {}, parent);
    const heatRim = mk("rect", { x: -540, y: -250, width: 1080, height: 500, rx: 54, fill: "none", stroke: COL.CORAL, "stroke-width": 14, filter: "url(#glow)", opacity: 0 }, g);
    mk("rect", { x: -520, y: -230, width: 1040, height: 460, rx: 40, fill: "#070707", stroke: COL.INK, "stroke-width": 6 }, g);
    mk("rect", { x: 520, y: -50, width: 26, height: 100, rx: 8, fill: COL.INK }, g);
    // graphite: layered sheets (left)
    mk("rect", { x: -490, y: -200, width: 190, height: 400, rx: 14, fill: "#111", stroke: "#3A3A3A", "stroke-width": 3 }, g);
    for (let k = 0; k <= 6; k++) mk("line", { x1: -482, x2: -308, y1: -180 + k * 60, y2: -180 + k * 60, stroke: "#4A4A4A", "stroke-width": 5 }, g);
    // oxide: lattice (right)
    mk("rect", { x: 300, y: -200, width: 190, height: 400, rx: 14, fill: "#0D1018", stroke: "#2E3A52", "stroke-width": 3 }, g);
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) mk("circle", { cx: 318 + c * 31 + (r % 2) * 15, cy: -180 + r * 60, r: 6, fill: COL.SLATE, opacity: 0.55 }, g);
    // separator (dashed, middle)
    mk("line", { x1: 0, x2: 0, y1: -200, y2: 200, stroke: "#2A2A2A", "stroke-width": 3, "stroke-dasharray": "10 12" }, g);
    const crust = mk("rect", { x: -300, y: -200, width: 8, height: 400, rx: 4, fill: "#D08A4A", opacity: 0.25 }, g);
    const labG = T(g, -395, 270, "THAN CHÌ", { size: 34, w: 800, fill: COL.GREY, ls: 4 });
    const labO = T(g, 395, 270, "KIM LOẠI", { size: 34, w: 800, fill: COL.GREY, ls: 4 });
    const r = E.rng(13), ions = [];
    for (let i = 0; i < N; i++) {
      const row = Math.floor(i / 10), col = i % 10;
      ions.push({ i, gx: -472 + col * 17.5, gy: -150 + row * 60, ox: 316 + col * 17.5, oy: -150 + row * 60, ord: r(), ph: r() * 6, sx: -284 + r() * 6, sy: -185 + r() * 370 });
    }
    // charge order: which ion moves first; stuck order: which ion gets trapped first
    [...ions].sort((a, b) => a.ord - b.ord).forEach((o, k) => (o.k = k));
    [...ions].sort((a, b) => (a.ph % 1) - (b.ph % 1)).forEach((o, k) => (o.sk = k));
    ions.forEach((o) => { o.el = mk("circle", { r: 9, fill: COL.MINT }, g); o.x1 = mk("path", { d: "M-6 -6 L6 6 M6 -6 L-6 6", stroke: "#000", "stroke-width": 3, opacity: 0 }, g); });
    function update(t, s = {}) {
      const fill = s.fill ?? 0, stuck = s.stuck ?? 0, heat = s.heat ?? 0, crowd = s.crowd ?? 0;
      set(heatRim, { opacity: heat * (0.6 + 0.4 * Math.sin(t * 6)) });
      set(crust, { opacity: 0.25 + Math.min(1, stuck / 12) * 0.6 + (s.glowCrust ?? 0) * 0.4 * (0.5 + 0.5 * Math.sin(t * 8)), width: 8 + Math.min(stuck, 20) * 0.6, filter: (s.glowCrust ?? 0) > 0.1 ? "url(#glow)" : "none" });
      ions.forEach((o) => {
        const st = clamp(stuck - o.sk);               // 0 free … 1 fully stuck
        const e = ease.inOut(clamp((fill * (N + 8) - o.k) / 8));   // ion k crosses as fill passes k/N
        const jit = 1.5 + heat * 7 + crowd * 5 * e;
        const jx = Math.sin(t * (9 + heat * 14) + o.ph) * jit, jy = Math.cos(t * (11 + heat * 12) + o.ph * 2) * jit;
        let x = lerp(o.ox, o.gx, e), y = lerp(o.oy, o.gy, e) - Math.sin(Math.PI * e) * 70;
        x = lerp(x, o.sx, ease.inOut(st)); y = lerp(y, o.sy, ease.inOut(st));
        const sj = 1 - st;
        set(o.el, { cx: x + jx * sj, cy: y + jy * sj, r: lerp(9, 7, st), fill: st > 0.5 ? "#6A6A6A" : COL.MINT, filter: st < 0.5 && (crowd > 0.3 || heat > 0.3) ? "url(#glow)" : "none" });
        set(o.x1, { transform: `translate(${x} ${y})`, opacity: st > 0.9 ? 1 : 0 });
      });
    }
    return { g, update, labG, labO, crust };
  }

  function icon(parent, w = 220, h = 100) {
    const g = mk("g", {}, parent);
    mk("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: "none", stroke: COL.INK, "stroke-width": 6 }, g);
    mk("rect", { x: w / 2 + 4, y: -h / 5, width: 14, height: (2 * h) / 5, rx: 4, fill: COL.INK }, g);
    const bar = mk("rect", { x: -w / 2 + 10, y: -h / 2 + 10, width: 0, height: h - 20, rx: 9, fill: COL.MINT }, g);
    const txt = T(g, 0, h / 2 + 64, "", { size: 52, w: 800 });
    function update(pct, col = COL.MINT, label) { set(bar, { width: Math.max(0, (w - 20) * pct / 100), fill: col }); set(txt, { text: label ?? `${Math.round(pct)}%`, fill: col }); }
    return { g, update, txt };
  }

  function phone(parent) {
    const g = mk("g", {}, parent);
    const hot = mk("rect", { x: -150, y: -290, width: 300, height: 580, rx: 46, fill: "none", stroke: COL.CORAL, "stroke-width": 16, filter: "url(#glow)", opacity: 0 }, g);
    mk("rect", { x: -140, y: -280, width: 280, height: 560, rx: 40, fill: "#0A0A0A", stroke: COL.INK, "stroke-width": 6 }, g);
    mk("rect", { x: -40, y: -262, width: 80, height: 14, rx: 7, fill: "#222" }, g);
    const pct = T(g, 0, 30, "", { size: 96, w: 800 });
    const bolt = mk("path", { d: "M8 -150 L-26 -82 L2 -82 L-10 -24 L32 -100 L4 -100 L16 -150Z", fill: COL.GOLD, opacity: 0 }, g);
    const bar = mk("rect", { x: -90, y: 100, width: 0, height: 26, rx: 13, fill: COL.MINT }, g);
    mk("rect", { x: -90, y: 100, width: 180, height: 26, rx: 13, fill: "none", stroke: "#444", "stroke-width": 3 }, g);
    const cable = mk("path", { d: "M0 280 v40 q0 60 -80 70 h-400", fill: "none", stroke: "#8A8A8A", "stroke-width": 8, "stroke-linecap": "round", opacity: 0 }, g);
    function update({ pct: p = 0, charging = 0, heat = 0, t = 0, col } = {}) {
      const c = col ?? (p >= 99.5 ? COL.MINT : p < 10 ? COL.CORAL : COL.INK);
      set(pct, { text: `${Math.round(p)}%`, fill: c }); set(bar, { width: 180 * p / 100, fill: c === COL.INK ? COL.MINT : c });
      set(bolt, { opacity: charging * (0.7 + 0.3 * Math.sin(t * 3)) }); set(cable, { opacity: charging });
      set(hot, { opacity: heat * (0.55 + 0.45 * Math.sin(t * 5)) });
    }
    return { g, update };
  }

  function pillow(parent) {
    const g = mk("g", {}, parent);
    mk("path", { d: "M-380 -120 Q-400 -170 -330 -170 Q0 -150 330 -170 Q400 -170 380 -120 Q400 0 380 120 Q400 170 330 170 Q0 150 -330 170 Q-400 170 -380 120 Q-400 0 -380 -120Z", fill: "#0C0C0C", stroke: "#BDBDBD", "stroke-width": 6 }, g);
    mk("path", { d: "M-300 -40 q300 30 600 0 M-300 50 q300 30 600 0", fill: "none", stroke: "#333", "stroke-width": 4 }, g);
    return g;
  }

  function thermo(parent, hgt = 420) {
    const g = mk("g", {}, parent);
    mk("rect", { x: -28, y: -hgt / 2, width: 56, height: hgt, rx: 28, fill: "#0A0A0A", stroke: COL.INK, "stroke-width": 6 }, g);
    mk("circle", { cx: 0, cy: hgt / 2 + 30, r: 52, fill: "#0A0A0A", stroke: COL.INK, "stroke-width": 6 }, g);
    const bulb = mk("circle", { cx: 0, cy: hgt / 2 + 30, r: 38, fill: COL.CORAL }, g);
    const col = mk("rect", { x: -14, y: 0, width: 28, height: 0, rx: 14, fill: COL.CORAL }, g);
    const lab = T(g, 90, 0, "", { size: 54, w: 800, anchor: "start" });
    const yOf = (c) => hgt / 2 - (hgt - 30) * clamp(c / 45);
    function update(c, colr = COL.CORAL) { const y = yOf(c); set(col, { y, height: hgt / 2 + 40 - y, fill: colr }); set(bulb, { fill: colr }); set(lab, { y: y + 18, text: `${Math.round(c)}°C`, fill: colr }); }
    return { g, update, yOf, lab };
  }

  return { init, cell, icon, phone, pillow, thermo, N };
})();
