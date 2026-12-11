/* duong.js — shared drawings for video 17 (long) and Shorts 18–20.
 * Load after engine.js + kit.js, then Duong.init({ T }).
 *   Duong.car(parent, col)            -> g      top-down car, centre (0,0), 74×36, facing right
 *   Duong.road(parent, x0, x1, ys)    -> g      asphalt with lanes centred on ys[] (lane height 120)
 *   Duong.person(parent, col)         -> g      top-down person dot (head + shoulders)
 *   Duong.counter(parent, label)      -> {g, light}  checkout counter with a call light
 *   Duong.cum(f, end)                 -> t => ∫0..t f   (precomputed at 60 Hz, so frames stay a pure function of t)
 *   Duong.wrap(x, a, b)               -> x wrapped into [a, b)
 */
const Duong = (() => {
  const { mk, set } = E;
  let T;
  function init(o) { T = o.T; }
  function car(parent, col = COL.SLATE) {
    const g = mk("g", {}, parent);
    mk("rect", { x: -37, y: -18, width: 74, height: 36, rx: 12, fill: col }, g);
    mk("rect", { x: 6, y: -14, width: 16, height: 28, rx: 5, fill: "#000", opacity: 0.55 }, g);
    mk("rect", { x: -26, y: -13, width: 12, height: 26, rx: 4, fill: "#000", opacity: 0.4 }, g);
    return g;
  }
  function road(parent, x0, x1, ys, lh = 120) {
    const g = mk("g", {}, parent);
    const top = Math.min(...ys) - lh / 2, bot = Math.max(...ys) + lh / 2;
    mk("rect", { x: x0, y: top, width: x1 - x0, height: bot - top, fill: "#101010" }, g);
    mk("line", { x1: x0, x2: x1, y1: top, y2: top, stroke: "#5A5A5A", "stroke-width": 4 }, g);
    mk("line", { x1: x0, x2: x1, y1: bot, y2: bot, stroke: "#5A5A5A", "stroke-width": 4 }, g);
    for (let i = 0; i < ys.length - 1; i++) { const y = (ys[i] + ys[i + 1]) / 2; mk("line", { x1: x0, x2: x1, y1: y, y2: y, stroke: "#6A6A6A", "stroke-width": 4, "stroke-dasharray": "34 30" }, g); }
    return g;
  }
  function person(parent, col = COL.GREY, r = 15) {
    const g = mk("g", {}, parent);
    mk("ellipse", { cx: 0, cy: 6, rx: r * 1.25, ry: r * 0.8, fill: col, opacity: 0.55 }, g);
    mk("circle", { cx: 0, cy: -2, r: r * 0.72, fill: col }, g);
    return g;
  }
  function counter(parent, label) {
    const g = mk("g", {}, parent);
    mk("rect", { x: -90, y: -40, width: 180, height: 80, rx: 14, fill: "#141414", stroke: "#6A6A6A", "stroke-width": 4 }, g);
    const light = mk("circle", { cx: 0, cy: -64, r: 14, fill: "#333" }, g);
    if (label) T(g, 0, 12, label, { size: 30, w: 700, fill: COL.GREY });
    return { g, light };
  }
  function cum(f, end, hz = 60) {
    const n = Math.ceil(end * hz) + 2, arr = new Float64Array(n); let s = 0;
    for (let i = 1; i < n; i++) { s += f((i - 0.5) / hz) / hz; arr[i] = s; }
    return (t) => { const x = Math.max(0, Math.min(n - 1.001, t * hz)), i = Math.floor(x); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
  }
  const wrap = (x, a, b) => ((((x - a) % (b - a)) + (b - a)) % (b - a)) + a;
  return { init, car, road, person, counter, cum, wrap };
})();
