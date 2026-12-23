/* kit-world.js — shared pieces for the "hỏng rồi sửa" (fail, fix, fail deeper) Shorts.
 * Needs build/timing.js and template/engine.js first. const K = KIT({head:[line1,line2]}) builds the stage:
 * canvas K.g (world) → svg K.mid → canvas K.f (in front) → svg K.top (text). Everything stays a pure function of t.
 * K.person(parent, style) returns pose => draw. K.go() loads fonts, lays out captions and starts. */
window.KIT = function (o) {
  const { mk, set, op, ramp, win, clamp, lerp, ease } = E, io = ease.inOut;
  document.head.insertAdjacentHTML("beforeend", `<style>
  @font-face{font-family:"BVP";src:url(BeVietnamPro-Medium.ttf);font-weight:500}@font-face{font-family:"BVP";src:url(BeVietnamPro-Bold.ttf);font-weight:700}
  html,body{margin:0;background:#000;height:100%;overflow:hidden}#stage{position:absolute;left:50%;top:0;width:1080px;height:1920px;transform-origin:0 0;overflow:hidden}html.render #stage{left:0}
  #stage canvas,#stage svg{position:absolute;left:0;top:0;width:1080px;height:1920px}text{font-family:"BVP","Helvetica Neue",Arial,sans-serif;font-weight:500;fill:#fff}
  .b{font-weight:700;letter-spacing:-0.025em}.num{font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-0.02em}.o{paint-order:stroke;stroke:rgba(8,6,14,.72);stroke-width:11px;stroke-linejoin:round}</style>`);
  const stage = document.createElement("div"); stage.id = "stage"; document.body.appendChild(stage);
  const cv = () => { const c = document.createElement("canvas"); c.width = 1080; c.height = 1920; stage.appendChild(c); return c; }, sv = () => mk("svg", { viewBox: "0 0 1080 1920" }, stage);
  const cw = cv(), mid = sv(), cf = cv(), top = sv(), g = cw.getContext("2d"), f = cf.getContext("2d");
  const fit = () => { if (/[?&]render/.test(location.search)) { stage.style.left = 0; return; } stage.style.transform = `scale(${innerHeight / 1920}) translateX(-50%)`; }; addEventListener("resize", fit); fit();
  const K = { g, f, mid, top, stage };
  // ── maths ──
  const key = (P, t, e = io) => { if (t <= P[0][0]) return P[0][1]; for (let i = 0; i < P.length - 1; i++) if (t <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], e(clamp((t - P[i][0]) / (P[i + 1][0] - P[i][0] || 1e-6)))); return P[P.length - 1][1]; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mixC = (a, b, u) => { const A = hex(a), Bq = hex(b); return "#" + A.map((v, i) => Math.round(lerp(v, Bq[i], clamp(u))).toString(16).padStart(2, "0")).join(""); };
  const stops = (S, v) => { if (v <= S[0][0]) return S[0][1]; for (let i = 0; i < S.length - 1; i++) if (v <= S[i + 1][0]) return mixC(S[i][1], S[i + 1][1], (v - S[i][0]) / (S[i + 1][0] - S[i][0])); return S[S.length - 1][1]; };
  const dot3 = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  // log steps between (px, value) pairs, for big number counters
  const scale = (MP, y) => { let i = 0; while (i < MP.length - 2 && y > MP[i + 1][0]) i++; const [a, A] = MP[i], [b, Z] = MP[i + 1], u = clamp((y - a) / (b - a)); return A <= 0 ? lerp(A, Z, u) : Math.exp(lerp(Math.log(A), Math.log(Z), u)); };
  Object.assign(K, { io, key, hash, mixC, stops, dot3, scale });
  // ── canvas bits ──
  K.rr = (q, x, y, w, h, r) => { q.beginPath(); q.roundRect(x, y, w, h, r); };
  K.clear = () => { for (const q of [g, f]) { q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, 1080, 1920); } };
  K.glow = (q, x, y, r, col, a = 1) => { const c = hex(col).join(","), z = q.createRadialGradient(x, y, 0, x, y, r); z.addColorStop(0, `rgba(${c},${a})`); z.addColorStop(1, `rgba(${c},0)`); q.fillStyle = z; q.fillRect(x - r, y - r, 2 * r, 2 * r); };
  K.poly = (q, pts, col, stroke, lw) => { q.beginPath(); pts.forEach((p, i) => q[i ? "lineTo" : "moveTo"](p[0], p[1])); q.closePath(); if (col) { q.fillStyle = col; q.fill(); } if (stroke) { q.strokeStyle = stroke; q.lineWidth = lw || 4; q.lineJoin = "round"; q.stroke(); } };
  K.cloud = (q, x, y, k, a = 0.9) => { q.fillStyle = `rgba(255,255,255,${a})`; q.beginPath(); for (const [dx, dy, r] of [[-60, 0, 40], [0, -18, 56], [62, 0, 42]]) { q.moveTo(x + dx * k + r * k, y + dy * k); q.arc(x + dx * k, y + dy * k, r * k, 0, 7); } q.fill(); };
  K.flame = (q, x, y, s, t, cols = ["#FF9A2E", "#FFE27A"]) => { q.save(); q.translate(x, y); cols.forEach((c, i) => { const k = i ? 0.6 : 1, w = Math.sin(t * 17 + x) * 3 * s; q.fillStyle = c; q.beginPath(); q.moveTo(-9 * s * k, 0); q.quadraticCurveTo(-12 * s * k, -16 * s * k, w, -36 * s * k); q.quadraticCurveTo(12 * s * k, -16 * s * k, 9 * s * k, 0); q.closePath(); q.fill(); }); q.restore(); };
  /** one seamless rock/soil tile: soft blotches, thin beds, lit stones, cracks. */
  K.tile = (seed, base, dark, light, p = {}) => {
    const TW = 1080, TH = 900, c = document.createElement("canvas"), r = E.rng(seed); c.width = TW; c.height = TH; const q = c.getContext("2d"); q.fillStyle = base; q.fillRect(0, 0, TW, TH);
    const wrap = (x, y, R, fn) => { for (const dx of [-TW, 0, TW]) for (const dy of [-TH, 0, TH]) if (x + dx > -R && x + dx < TW + R && y + dy > -R && y + dy < TH + R) { q.save(); q.translate(x + dx, y + dy); fn(); q.restore(); } };
    for (let i = 0; i < 90; i++) { const R = 60 + r() * 170, a = 0.12 + r() * 0.16, k = r() < 0.5 ? dark : light, sy = 0.25 + r() * 0.3; wrap(r() * TW, r() * TH, R, () => { q.scale(1, sy); const z = q.createRadialGradient(0, 0, 0, 0, 0, R); z.addColorStop(0, k); z.addColorStop(1, "rgba(0,0,0,0)"); q.globalAlpha = a; q.fillStyle = z; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); }); }
    for (let i = 0; i < (p.stones ?? 50); i++) { const R = 5 + Math.pow(r(), 2.4) * (p.big ?? 34), sq = 0.55 + r() * 0.35, rot = r() * 3, js = Array.from({ length: 7 }, () => 0.8 + r() * 0.35); wrap(r() * TW, r() * TH, R + 8, () => { q.rotate(rot); q.scale(1, sq); const path = (k, dx, dy) => { q.beginPath(); for (let j = 0; j <= 7; j++) { const a = (j / 7) * 2 * Math.PI, z = R * k * js[j % 7]; q[j ? "lineTo" : "moveTo"](dx + z * Math.cos(a), dy + z * Math.sin(a)); } q.closePath(); }; q.globalAlpha = 0.5; q.fillStyle = dark; path(1.12, 2, 3); q.fill(); q.globalAlpha = 0.75; q.fillStyle = light; path(1, 0, 0); q.fill(); q.globalAlpha = 0.25; q.fillStyle = "#fff"; path(0.55, -R * 0.22, -R * 0.25); q.fill(); }); }
    for (let i = 0; i < (p.cracks ?? 0); i++) { let a = r() * 6.3, px = 0, py = 0; const pts = [[0, 0]]; for (let j = 0; j < 7; j++) { a += (r() - 0.5) * 1.3; px += Math.cos(a) * 34; py += Math.sin(a) * 34; pts.push([px, py]); } wrap(r() * TW, r() * TH, 260, () => { q.globalAlpha = 0.5; q.strokeStyle = dark; q.lineWidth = 3; q.beginPath(); pts.forEach((z, k) => q[k ? "lineTo" : "moveTo"](z[0], z[1])); q.stroke(); }); }
    return g.createPattern(c, "repeat"); };
  // ── text ──
  const tx = (K.tx = (x, y, s, size, cls = "b", p = {}, par = top) => { const { fill, ...r } = p; return mk("text", Object.assign({ x, y, text: s, "font-size": size, class: cls, style: fill ? `fill:${fill}` : "" }, r), par); });
  // ── the person. Local units: 100 = full height, origin = middle of the body, feet at y 50, head at −35 ──
  const SK = "#F2C79B";
  K.person = (parent, st = {}) => {
    const S = Object.assign({ shirt: "#E5432D", shirtD: "#B8321F", pants: "#3A66A8", pantsD: "#2B4C7E", hat: "nonla", hair: "#1D1A24", shoe: "#F4EFE6" }, st), m = mk("g", {}, parent), line = (c, w) => mk("path", { fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, m);
    const back = mk("g", {}, m), legB = line(S.pantsD, S.fat ? 14 : 11), legF = line(S.pants, S.fat ? 14 : 11), armB = line(S.shirtD, S.fat ? 11 : 8.5), body = mk("path", { d: S.fat ? "M-13 -20 Q0 -27 13 -20 L13 13 Q0 18 -13 13 Z" : "M-10 -20 Q0 -25 10 -20 L9 12 Q0 16 -9 12 Z", fill: S.shirt, stroke: S.shirt, "stroke-width": 5, "stroke-linejoin": "round" }, m), front = mk("g", {}, m);
    const armF = line(S.shirt, S.fat ? 11 : 8.5), hand = [0, 1].map(() => mk("circle", { r: S.fat ? 5.6 : 4.8, fill: S.glove || SK }, m)), foot = [0, 1].map(() => mk("ellipse", { rx: 7.5, ry: 4.2, fill: S.shoe }, m)), headG = mk("g", {}, m);
    if (S.hat === "hood") mk("circle", { r: 16.5, cx: -0.5, cy: -0.5, fill: S.shirt, stroke: "#E9D9BE", "stroke-width": 3.4 }, headG);
    const face = mk("circle", { r: 11.5, fill: SK }, headG); if (S.hat !== "hood") mk("path", { d: "M-11.5 -2 Q-10 -13 0 -12.5 Q10 -13 11.5 -2 Q5 -7 -3 -6.5 Q-8 -6 -11.5 -2 Z", fill: S.hair }, headG);
    const cheek = [-3, 9].map((x) => mk("circle", { cx: x, cy: 4.6, r: 2.6, fill: "#FF5A4A" }, headG)), eyes = [0.6, 7.4].map((x) => mk("ellipse", { cx: x, cy: 1, rx: 1.5, ry: 1.5, fill: "#1D1A24" }, headG)), mouth = mk("ellipse", { cx: 5.2, cy: 6.2, fill: "#7A2A1A" }, headG), smile = mk("path", { d: "M1.8 5.2 Q5.2 9.6 8.4 5.2", fill: "none", stroke: "#7A2A1A", "stroke-width": 1.6, "stroke-linecap": "round" }, headG), gear = mk("g", {}, headG);
    const sweat = [0, 1, 2, 3].map(() => mk("path", { d: "M0 -4 Q3.4 1 0 3.4 Q-3.4 1 0 -4 Z", fill: "#8FD6FF" }, m)), hat = mk("g", {}, m); if (S.hat === "nonla") { mk("path", { d: "M-24 4 L0 -15 L24 4 Q0 10 -24 4 Z", fill: "#F0DCA6", stroke: "#C9A968", "stroke-width": 1.4, "stroke-linejoin": "round" }, hat); mk("path", { d: "M-16 -2 Q0 3 16 -2 M-8.5 -8 Q0 -5 8.5 -8", fill: "none", stroke: "#C9A968", "stroke-width": 1.2 }, hat); }
    if (S.hat === "helmet") { mk("circle", { r: 18.5, cy: 13, fill: "rgba(190,230,255,.22)", stroke: "#F4F6FA", "stroke-width": 3.6 }, hat); mk("path", { d: "M-11 5 Q-8 -1 -2 -2.5", fill: "none", stroke: "#fff", "stroke-width": 2.4, "stroke-linecap": "round", opacity: 0.85 }, hat); }
    const limb = (el, x0, y0, x2, y2, l, side) => { const dx = x2 - x0, dy = y2 - y0, d = Math.min(Math.hypot(dx, dy), 2 * l - 0.01), a = Math.atan2(dy, dx), h = Math.sqrt(l * l - (d * d) / 4), mx = x0 + (Math.cos(a) * d) / 2 - Math.sin(a) * h * side, my = y0 + (Math.sin(a) * d) / 2 + Math.cos(a) * h * side, ex = x0 + Math.cos(a) * d, ey = y0 + Math.sin(a) * d; set(el, { d: `M${x0.toFixed(2)} ${y0.toFixed(2)} L${mx.toFixed(2)} ${my.toFixed(2)} L${ex.toFixed(2)} ${ey.toFixed(2)}` }); return [ex, ey]; };
    /** p: x,y = feet (or cx,cy = body middle), size, rot°, flip, lean, low, A/B hands, fa/fb feet, hot, blue, drunk, panic, happy, sleepy, sweat, hat:[dx,dy,r], a = alpha */
    const draw = (p) => { const a = p.a ?? 1; op(m, a); if (a <= 0.001) return; const s = p.size || 300, k = s / 100, lean = p.lean || 0, low = p.low || 0, hx = 0.1 * lean, hy = low, cx = p.cx ?? p.x, cy = p.cy ?? p.y - s * 0.5;
      set(m, { transform: `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) rotate(${(p.rot || 0).toFixed(2)}) scale(${((p.flip ? -1 : 1) * k).toFixed(4)} ${k.toFixed(4)})` }); const bt = { transform: `translate(${(hx * 0.6).toFixed(2)} ${hy.toFixed(2)}) rotate(${(lean * 0.7).toFixed(2)})` }; set(body, bt); set(front, bt); set(back, bt);
      const fa = p.fa || [-9, 47], fb = p.fb || [10, 47], f1 = limb(legB, -4, 12 + hy, fa[0], fa[1], 18.4, -1), f2 = limb(legF, 4 + hx * 0.4, 12 + hy, fb[0], fb[1], 18.4, -1), A = p.A || [-15, 8], B = p.B || [16, 6], h1 = limb(armB, -9 + hx * 1.6, -17 + hy, A[0], A[1], 16, 1), h2 = limb(armF, 9 + hx * 1.6, -16 + hy, B[0], B[1], 16, 1);
      [h1, h2].forEach((h, i) => set(hand[i], { cx: h[0], cy: h[1] })); [f1, f2].forEach((h, i) => set(foot[i], { cx: h[0] + 3, cy: h[1] + 1 }));
      const hr = p.head ?? 0; set(headG, { transform: `translate(${(1 + hx * 2.2).toFixed(2)} ${(-35 + hy * 1.1).toFixed(2)}) rotate(${(lean * 0.8 + hr).toFixed(2)})` }); set(face, { fill: mixC(mixC(SK, "#F0604A", (p.hot || 0) * 0.8), "#9DB4DC", (p.blue || 0) * 0.8) });
      const w = Math.max(p.panic || 0, p.blue || 0), pn = p.panic || 0, sl = p.sleepy || 0, hp = p.happy || 0; eyes.forEach((e) => set(e, { rx: 1.5 + 1.1 * pn, ry: Math.max(0.35, (1.5 + 1.1 * pn) * (1 - 0.8 * sl)) })); set(mouth, { rx: 1.8 + 1.8 * w, ry: 0.9 + 3.2 * w }); op(mouth, hp > 0.5 ? 0 : 1); op(smile, hp > 0.5 ? 1 : 0); cheek.forEach((c) => op(c, Math.max(p.drunk || 0, 0.5 * hp)));
      const H = p.hat || [0, 0, 0]; set(hat, { transform: `translate(${(1 + hx * 2.6 + H[0]).toFixed(2)} ${(-44 + hy * 1.1 + H[1]).toFixed(2)}) rotate(${(lean * 0.8 + hr + H[2]).toFixed(2)})` });
      sweat.forEach((d, i) => { const t = p.t || 0, u = (t * 1.3 + i / 4) % 1; set(d, { transform: `translate(${(i % 2 ? 1 : -1) * (12 + 10 * u) + 2} ${-38 + 26 * u * u - 6 * u})` }); op(d, (p.sweat || 0) * (1 - u)); }); draw.hands = [h1, h2].map((h) => { const r = ((p.rot || 0) * Math.PI) / 180, x = h[0] * (p.flip ? -1 : 1) * k, y = h[1] * k; return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]; }); };
    Object.assign(draw, { node: m, back, front, gear, hat, headG }); return draw; };
  // ── readouts ──
  K.hud = (p = {}) => { const h = mk("g", {}, top), n = tx(76, 262, "", p.size || 158, "num o", {}, h), u = tx(82, 332, "", 50, "o", {}, h); return (a, v, unit, col) => { op(h, a); if (a > 0) { set(n, { text: v, style: `fill:${col || "#fff"}` }); set(u, { text: unit }); } }; };
  /** [[bad text, t, fix text, t fix, end]] → one ✗ pill that turns into one ✓ pill */
  const sized = []; const pill = (s, col, sym) => { const p = mk("g", {}, top), r = mk("rect", { x: 0, y: -52, height: 76, rx: 38, fill: col, stroke: "rgba(8,6,14,.35)", "stroke-width": 4 }, p), t0 = tx(28, 6, sym + "  " + s, 50, "b", {}, p); sized.push([r, t0, 58]); return p; };
  K.pills = (FIX, y = 440) => { const P = FIX.map(([b, tb, k, tk, end]) => ({ b: b ? pill(b, "#D93A2B", "✗") : null, k: k ? pill(k, "#2E9E4F", "✓") : null, tb, tk, end })); return (t) => P.forEach((p) => { const show = (q, a, b) => { if (!q) return; op(q, win(t, a, b, 0.12, 0.2)); set(q, { transform: `translate(76 ${y}) scale(${(0.7 + 0.3 * ramp(t, a, a + 0.3, ease.outBack)).toFixed(3)})` }); }; show(p.b, p.tb, p.k ? p.tk + 0.02 : p.end); show(p.k, p.tk, p.end); }); };
  /** small paper sign: K.sign(x, y, big, small, from, to) */
  const signs = []; K.sign = (x, y, a, b, t0, t1) => { const q = mk("g", {}, top), r = mk("rect", { x: 0, y: -70, height: b ? 132 : 84, rx: 18, fill: "#FFF1CF", stroke: "#6B4A24", "stroke-width": 6 }, q), t1_ = tx(28, -14, a, 50, "b", { fill: "#3A2412" }, q), t2 = b ? tx(28, 40, b, 38, "", { fill: "#7A5A36" }, q) : null; sized.push([r, t1_, 56, t2]); signs.push({ q, x, y, t0, t1 }); return q; };
  K.signs = (t) => signs.forEach((s) => { op(s.q, win(t, s.t0, s.t1, 0.2, 0.25)); set(s.q, { transform: `translate(${s.x} ${s.y}) rotate(-1.5) scale(${(0.85 + 0.15 * ramp(t, s.t0, s.t0 + 0.35, ease.outBack)).toFixed(3)})` }); });
  const noteT = tx(76, 1396, "", 34, "o", { fill: "#FFE7C2" }); K.note = (s, a) => { set(noteT, { text: s }); op(noteT, a); };
  const head = (o.head || []).map((s, i) => tx(76, 196 + i * 106, s, (o.headSize || [94, 92])[i])); K.head = (a) => head.forEach((h) => op(h, a)); if (o.dark) head.forEach((h) => set(h, { class: "b o" }));
  // ── captions: one calm phrase at a time, words light up as they are spoken ──
  const PH = []; { let cur = []; E.T.words.forEach((w, i) => { cur.push(w); const n = E.T.words[i + 1]; if (!n || n.beat !== w.beat || /[.,!?…:]$/.test(w.w)) { PH.push({ w: cur, beat: w.beat }); cur = []; } }); }
  for (let i = 0; i < PH.length - 1; i++) if (PH[i].w.length <= 4 && PH[i + 1].beat === PH[i].beat && PH[i].w.length + PH[i + 1].w.length <= 10 && !/[.?!…]$/.test(PH[i].w[PH[i].w.length - 1].w)) { PH[i].w.push(...PH[i + 1].w); PH.splice(i + 1, 1); i--; }
  PH.forEach((p) => { p.g = mk("g", { opacity: 0 }, top); p.a = p.w[0].start; p.b = p.w[p.w.length - 1].end; });
  const layout = () => { const probe = mk("text", { "font-size": 62, class: "b" }, top), wd = (s) => { probe.textContent = s; return probe.getComputedTextLength(); };
    PH.forEach((p, i) => { p.b = Math.min(p.b + 0.45, PH[i + 1] ? PH[i + 1].a - 0.02 : 1e9); p.el = []; let x = 76, y = 0; const total = wd(p.w.map((w) => w.w).join(" ")), n = Math.ceil(total / 880), ws = p.w.map((w) => wd(w.w) + 17), lines = (m) => { let c = 1, q = 0; for (const l of ws) { if (q > 0 && q + l - 17 > m) { c++; q = 0; } q += l; } return c; }; let max = n > 1 ? total / n + 20 : 920; while (max < 920 && lines(max) > n) max += 15;
      p.w.forEach((w) => { const l = wd(w.w); if (x > 76 && x + l > 76 + Math.min(max, 920)) { x = 76; y += 80; } p.el.push([tx(x, 1492 + y, w.w, 62, "b o", {}, p.g), w.start]); x += l + 17; }); }); probe.remove();
    sized.forEach(([r, a, pad, b]) => set(r, { width: Math.max(a.getComputedTextLength(), b ? b.getComputedTextLength() : 0) + pad })); };
  K.captions = (t) => PH.forEach((p) => { const v = win(t, p.a - 0.06, p.b, 0.14, 0.16); op(p.g, v); if (v > 0 && p.el) p.el.forEach(([el, s]) => set(el, { opacity: 0.45 + 0.55 * ramp(t, s - 0.04, s + 0.12) })); });
  K.sfx = (L) => { window.SFX = L.map(([t, kind, gain]) => ({ t: +t.toFixed(3), kind, gain })); };
  K.go = () => Promise.all([document.fonts.load('700 60px "BVP"', "ắ"), document.fonts.load('500 60px "BVP"', "ắ")]).then(() => { layout(); E.start(); });
  return K;
};
