/* thumb.js — 3 thumbnail variants for YouTube "Test & Compare". Page sets window.V = "a" | "b" | "c". */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, a = {}, p) => { const e = document.createElementNS(NS, tag); for (const k in a) k === "text" ? (e.textContent = a[k]) : e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const MINT = "#6FCF97", CORAL = "#FF6B5E", INK = "#F2F2F2", SLATE = "#6980A5";
  const svg = document.getElementById("svg");
  mk("rect", { width: 1280, height: 720, fill: "#000" }, svg);
  let s = 7; const rng = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const LOSS = { engine: 0.8, fuel: 0.1, fuselage: 0.05, wing: 0.02, tail: 0.03 }, SURV = [], LOSTE = [];
  for (let i = 0; i < 200; i++) { const k = 2 + Math.floor(rng() * 5), h = []; for (let j = 0; j < k; j++) h.push(Bomber.hit(rng)); let lost = false; h.forEach((x) => { if (rng() < LOSS[x.part]) lost = true; });
    (lost ? h.filter((x) => x.part === "engine").forEach((x) => LOSTE.push(x)) : h.forEach((x) => SURV.push(x))); }
  const T = (x, y, text, size, fill = INK, anchor = "start", glow = false) => mk("text", Object.assign({ x, y, text, "font-size": size, "font-weight": 800, fill, "text-anchor": anchor, class: "sans" }, glow ? { filter: "url(#g)" } : {}), svg);
  const pl = Bomber.draw(svg, mk, { stroke: 4 });
  const holes = (n, r = 11) => SURV.slice(0, n).forEach((h) => { mk("circle", { cx: h.x, cy: h.y, r, fill: "#050505", stroke: CORAL, "stroke-width": 4.5 }, pl.holes); });
  const V = window.V || "a";
  if (V === "a") {          // THE HOLES LIED
    pl.g.setAttribute("transform", "translate(850 400) rotate(-14) scale(0.78)"); holes(260);
    Bomber.ENG.forEach((e) => mk("ellipse", { cx: e.x, cy: e.y, rx: e.rx + 22, ry: e.ry + 22, fill: "none", stroke: MINT, "stroke-width": 10, filter: "url(#g)" }, pl.g));
    T(60, 250, "THE HOLES", 112); T(60, 380, "LIED", 150, CORAL, "start", true);
  } else if (V === "b") {   // YOU'D ARMOR THE WRONG PART
    pl.g.setAttribute("transform", "translate(950 410) scale(0.62)"); holes(240);
    [[-330, -40, 230, 70], [330, -40, 230, 70], [0, 40, 70, 380]].forEach(([x, y, w, h]) => mk("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 8, fill: SLATE, stroke: "#9DB2D6", "stroke-width": 6 }, pl.g));
    mk("path", { d: "M740 170 L1160 620 M1160 170 L740 620", stroke: CORAL, "stroke-width": 26, "stroke-linecap": "round", filter: "url(#g)" }, svg);
    T(50, 200, "YOU'D", 96); T(50, 310, "ARMOR", 104); T(50, 420, "THE WRONG", 88, CORAL); T(50, 520, "PART", 88, CORAL);
  } else {                  // LOOK WHERE THE HOLES AREN'T
    pl.g.setAttribute("transform", "translate(900 430) rotate(8) scale(0.72)"); holes(260, 10);
    Bomber.ENG.forEach((e) => mk("ellipse", { cx: e.x, cy: e.y, rx: e.rx + 20, ry: e.ry + 20, fill: "none", stroke: MINT, "stroke-width": 10, filter: "url(#g)" }, pl.g));
    T(50, 180, "LOOK WHERE", 96); T(50, 290, "THE HOLES", 96); T(50, 410, "AREN'T", 120, MINT, "start", true);
  }
})();
