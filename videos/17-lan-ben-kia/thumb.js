/* thumb.js — thumbnails for video 17 (Lemora, Median-style: dark gradient, one object, logo top-right,
 * two uppercase lines bottom-left: small lead + big line). Page sets window.V = "a" | "b". */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, a = {}, p) => { const e = document.createElementNS(NS, tag); for (const k in a) k === "text" ? (e.textContent = a[k]) : e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const MINT = "#6FCF97", CORAL = "#FF6B5E", INK = "#F2F2F2", SLATE = "#6980A5", PERI = "#8C9EFF", GREY = "#7A7A7A";
  const svg = document.getElementById("svg"), defs = svg.querySelector("defs");
  const gr = mk("radialGradient", { id: "bg", cx: "70%", cy: "35%", r: "85%" }, defs);
  mk("stop", { offset: "0", "stop-color": "#2B2B2B" }, gr); mk("stop", { offset: "1", "stop-color": "#030303" }, gr);
  mk("rect", { width: 1280, height: 720, fill: "url(#bg)" }, svg);
  const T = (x, y, text, size, fill = INK, glow = false) => mk("text", Object.assign({ x, y, text, "font-size": size, "font-weight": 800, fill, class: "sans", "letter-spacing": 1 }, glow ? { filter: "url(#g)" } : {}), svg);
  const car = (p, x, y, col, s = 1, glow = false) => { const g = mk("g", { transform: `translate(${x} ${y}) scale(${s})` }, p);
    mk("rect", { x: -37, y: -18, width: 74, height: 36, rx: 12, fill: col, filter: glow ? "url(#g)" : "none" }, g);
    mk("rect", { x: 6, y: -14, width: 16, height: 28, rx: 5, fill: "#000", opacity: 0.55 }, g); mk("rect", { x: -26, y: -13, width: 12, height: 26, rx: 4, fill: "#000", opacity: 0.4 }, g); return g; };
  const road = (yFast, ySlow, rot, nSlow, nFast, youK, stopAfter = 99) => {
    const g = mk("g", { transform: `rotate(${rot} 760 270)` }, svg);
    mk("rect", { x: 260, y: yFast - 80, width: 1200, height: ySlow - yFast + 160, fill: "#121212" }, g);
    [yFast - 80, ySlow + 80].forEach((y) => mk("line", { x1: 260, x2: 1460, y1: y, y2: y, stroke: "#5A5A5A", "stroke-width": 4 }, g));
    mk("line", { x1: 260, x2: 1460, y1: (yFast + ySlow) / 2, y2: (yFast + ySlow) / 2, stroke: "#6A6A6A", "stroke-width": 4, "stroke-dasharray": "34 30" }, g);
    for (let k = 0; k < Math.min(nFast, stopAfter); k++) car(g, 330 + k * (1100 / nFast), yFast, SLATE);
    for (let k = 0; k < Math.min(nSlow, stopAfter); k++) if (k !== youK) car(g, 310 + k * (1100 / nSlow), ySlow, "#8A8A8A", 0.92);
    return g;
  };
  const V = window.V || "a";
  if (V === "a") {          // BẠN ĐỨNG / SAI CHỖ — dense slow lane, you circled in it
    const g = road(150, 330, -8, 15, 5, 8);
    const x = 310 + 8 * (1100 / 15);
    car(g, x, 330, MINT, 1.05, true);
    mk("circle", { cx: x, cy: 330, r: 74, fill: "none", stroke: CORAL, "stroke-width": 9, filter: "url(#g)" }, g);
    T(56, 540, "BẠN ĐỨNG", 76); T(50, 680, "SAI CHỖ", 156, CORAL, true);
  } else {                  // 70% NGƯỜI / NHÌN NHẦM — you are actually faster, arrows say otherwise
    const g = road(150, 330, -8, 9, 9, 4, 5);
    const x = 310 + 4 * (1100 / 9);
    car(g, x, 330, MINT, 1.05, true);
    mk("path", { d: `M${x + 60} 330 h330 m-40 -34 l40 34 l-40 34`, fill: "none", stroke: MINT, "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round", filter: "url(#g)" }, g);
    mk("path", { d: `M${x + 60} 150 h200 m-40 -34 l40 34 l-40 34`, fill: "none", stroke: SLATE, "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    mk("text", { x: x + 200, y: 228, text: "?", "font-size": 90, "font-weight": 800, fill: CORAL, class: "sans", filter: "url(#g)" }, g);
    T(56, 540, "70% NGƯỜI", 76); T(50, 680, "NHÌN NHẦM", 150, CORAL, true);
  }
  // logo (drawn last so nothing covers it) top-right (avatar: thin white "?" + periwinkle dot)
  const lg = mk("g", { transform: "translate(1206 70)" }, svg);
  mk("circle", { r: 34, fill: "#000", stroke: "#444", "stroke-width": 2 }, lg);
  mk("text", { x: 0, y: 14, text: "?", "font-size": 44, "font-weight": 300, fill: "none", stroke: INK, "stroke-width": 2, "text-anchor": "middle", class: "sans" }, lg);
  mk("circle", { cx: 14, cy: -16, r: 5, fill: PERI }, lg);
})();
