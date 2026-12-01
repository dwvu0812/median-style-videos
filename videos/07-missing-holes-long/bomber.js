/* bomber.js — shared top-down bomber for videos 07 (long), 08 (Short) and the thumbnails.
 * Local coords: nose up, centre (0,0), span ±505, length ±340. Generic 4-engine silhouette.
 *   Bomber.draw(parent, mk, opts) -> {g, parts:{fus,wingL,wingR,tailL,tailR,eng:[4]}, holes:<g>}
 *   Bomber.part(x,y)  -> 'engine' | 'fuselage' | 'fuel' | 'wing' | 'tail' | null
 *   Bomber.hit(rng)   -> {x,y,part}  uniform over the plane's area (rejection sampling)
 *   Bomber.symbol(defs, mk) -> adds <symbol id="bomberSym"> for cheap <use> copies
 */
(function () {
  const ENG = [-280, -140, 140, 280].map((x) => ({ x, y: -75, rx: 24, ry: 62 }));
  const FUS = "M0,-340 C26,-332 40,-285 40,-200 L36,250 C34,300 20,332 0,340 C-20,332 -34,300 -36,250 L-40,-200 C-40,-285 -26,-332 0,-340Z";
  const WING = (s) => `M${38 * s},-90 L${500 * s},-40 L${505 * s},-12 L${500 * s},15 L${38 * s},40 Z`;
  const TAIL = (s) => `M${36 * s},238 L${190 * s},268 L${192 * s},292 L${36 * s},300 Z`;

  function fusHalf(y) {
    if (y < -340 || y > 340) return -1;
    if (y < -200) return 40 * Math.sqrt(Math.max(0, 1 - ((y + 200) / 140) ** 2));
    if (y <= 250) return 40 - (4 * (y + 200)) / 450;
    return 36 * Math.sqrt(Math.max(0, 1 - ((y - 250) / 90) ** 2));
  }
  function part(x, y) {
    for (const e of ENG) if (((x - e.x) / e.rx) ** 2 + ((y - e.y) / e.ry) ** 2 <= 1) return "engine";
    if (Math.abs(x) <= fusHalf(y)) return "fuselage";
    const ax = Math.abs(x);
    if (ax >= 38 && ax <= 505) {
      const le = -90 + ((ax - 38) / 462) * 50, te = 40 - ((ax - 38) / 462) * 25;
      if (y >= le && y <= te) return ax < 215 ? "fuel" : "wing";
    }
    if (ax >= 36 && ax <= 192) {
      const le = 238 + ((ax - 36) / 156) * 30, te = 300 - ((ax - 36) / 156) * 8;
      if (y >= le && y <= te) return "tail";
    }
    return null;
  }
  function hit(rng) {
    for (;;) {
      const x = (rng() * 2 - 1) * 505, y = (rng() * 2 - 1) * 340, p = part(x, y);
      if (p) return { x, y, part: p };
    }
  }
  // area of each part in plane units² (Monte Carlo once, deterministic)
  const AREA = (() => {
    let s = 12345; const r = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    const c = { engine: 0, fuselage: 0, fuel: 0, wing: 0, tail: 0 }; const N = 60000;
    for (let i = 0; i < N; i++) { const p = part((r() * 2 - 1) * 505, (r() * 2 - 1) * 340); if (p) c[p]++; }
    const box = 1010 * 680; for (const k in c) c[k] = (c[k] / N) * box; return c;
  })();

  function draw(parent, mk, o = {}) {
    const g = mk("g", {}, parent);
    const sw = o.stroke || 3, st = o.strokeCol || "#5A5A5A";
    const wingL = mk("path", { d: WING(-1), fill: o.wing || "#2A2A28", stroke: st, "stroke-width": sw, "stroke-linejoin": "round" }, g);
    const wingR = mk("path", { d: WING(1), fill: o.wing || "#2A2A28", stroke: st, "stroke-width": sw, "stroke-linejoin": "round" }, g);
    const tailL = mk("path", { d: TAIL(-1), fill: o.wing || "#2A2A28", stroke: st, "stroke-width": sw, "stroke-linejoin": "round" }, g);
    const tailR = mk("path", { d: TAIL(1), fill: o.wing || "#2A2A28", stroke: st, "stroke-width": sw, "stroke-linejoin": "round" }, g);
    const eng = ENG.map((e) => {
      const eg = mk("g", {}, g);
      mk("ellipse", { cx: e.x, cy: e.y, rx: e.rx, ry: e.ry, fill: o.eng || "#464845", stroke: st, "stroke-width": sw }, eg);
      mk("line", { x1: e.x - 30, x2: e.x + 30, y1: e.y - e.ry - 4, y2: e.y - e.ry - 4, stroke: "#8A8A8A", "stroke-width": 4, "stroke-linecap": "round" }, eg);
      return eg;
    });
    const fus = mk("path", { d: FUS, fill: o.fus || "#3A3A38", stroke: st, "stroke-width": sw }, g);
    mk("path", { d: "M-14,-300 Q0,-318 14,-300 L12,-276 L-12,-276 Z", fill: "#6980A5", opacity: 0.8 }, g);
    mk("line", { x1: 0, x2: 0, y1: 255, y2: 335, stroke: "#5A5A5A", "stroke-width": 6, "stroke-linecap": "round" }, g);
    const holes = mk("g", {}, g);
    return { g, parts: { fus, wingL, wingR, tailL, tailR, eng }, holes };
  }
  function symbol(defs, mk) {
    const s = mk("symbol", { id: "bomberSym", viewBox: "-510 -345 1020 690", overflow: "visible" }, defs);
    [WING(-1), WING(1), TAIL(-1), TAIL(1)].forEach((d) => mk("path", { d, fill: "currentColor", opacity: 0.75 }, s));
    ENG.forEach((e) => mk("ellipse", { cx: e.x, cy: e.y, rx: e.rx, ry: e.ry, fill: "currentColor" }, s));
    mk("path", { d: FUS, fill: "currentColor" }, s);
    return s;
  }
  window.Bomber = { draw, part, hit, symbol, ENG, AREA };
})();
