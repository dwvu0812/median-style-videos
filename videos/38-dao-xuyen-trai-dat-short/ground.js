/* The ground, cut open: painted rock layers, the shaft and everything put into it.
 * World units = screen px at zoom 1. x: 0 = middle of the shaft, y: 0 = grass, down is +. Pure function of its inputs. */
function Ground() {
  const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const TW = 1080, TH = 900;
  // one seamless tile of rock: blotches, thin beds, stones with light from the upper left
  function tile(seed, base, dark, light, o = {}) {
    const c = document.createElement("canvas"); c.width = TW; c.height = TH; const g = c.getContext("2d"), r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, TW, TH);
    const wrap = (x, y, R, f) => { for (const dx of [-TW, 0, TW]) for (const dy of [-TH, 0, TH]) if (x + dx > -R && x + dx < TW + R && y + dy > -R && y + dy < TH + R) { g.save(); g.translate(x + dx, y + dy); f(); g.restore(); } };
    for (let i = 0; i < 90; i++) { const R = 60 + r() * 170, a = 0.05 + r() * 0.08, k = r() < 0.5 ? dark : light, sy = 0.25 + r() * 0.3; wrap(r() * TW, r() * TH, R, () => { g.scale(1, sy); const q = g.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, k); q.addColorStop(1, "rgba(0,0,0,0)"); g.globalAlpha = a * 2.2; g.fillStyle = q; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); }); }
    for (let i = 0; i < (o.beds ?? 9); i++) { const y = ((i + r() * 0.6) / (o.beds ?? 9)) * TH, a1 = 6 + r() * 12, p = r() * 7; g.globalAlpha = 0.16 + r() * 0.16; g.strokeStyle = r() < 0.6 ? dark : light; g.lineWidth = 2 + r() * 5; for (const dy of [-TH, 0, TH]) { g.beginPath(); for (let x = 0; x <= TW; x += 20) { const yy = y + dy + a1 * Math.sin((x / TW) * 2 * Math.PI + p) + a1 * 0.4 * Math.sin((x / TW) * 6 * Math.PI + p * 3); x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } }
    for (let i = 0; i < (o.stones ?? 60); i++) { const R = 5 + Math.pow(r(), 2.4) * (o.big ?? 34), sq = 0.55 + r() * 0.35, rot = r() * 3, n = 7, js = Array.from({ length: n }, () => 0.8 + r() * 0.35); wrap(r() * TW, r() * TH, R + 8, () => { g.rotate(rot); g.scale(1, sq); const path = (k, dx, dy) => { g.beginPath(); for (let j = 0; j <= n; j++) { const a = (j / n) * 2 * Math.PI, q = R * k * js[j % n]; g[j ? "lineTo" : "moveTo"](dx + q * Math.cos(a), dy + q * Math.sin(a)); } g.closePath(); }; g.globalAlpha = 0.5; g.fillStyle = dark; path(1.12, 2, 3); g.fill(); g.globalAlpha = 0.75; g.fillStyle = o.stone || light; path(1, 0, 0); g.fill(); g.globalAlpha = 0.25; g.fillStyle = "#fff"; path(0.55, -R * 0.22, -R * 0.25); g.fill(); }); }
    for (let i = 0; i < (o.cracks ?? 0); i++) { let x = r() * TW, y = r() * TH, a = r() * 6.3; const pts = [[0, 0]]; let px = 0, py = 0; for (let j = 0; j < 7; j++) { a += (r() - 0.5) * 1.3; px += Math.cos(a) * 34; py += Math.sin(a) * 34; pts.push([px, py]); } wrap(x, y, 260, () => { g.globalAlpha = o.glow ? 0.9 : 0.5; g.strokeStyle = o.glow || dark; g.lineWidth = o.glow ? 5 : 3; g.lineJoin = "round"; if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 22; } g.beginPath(); pts.forEach((p, k) => g[k ? "lineTo" : "moveTo"](p[0], p[1])); g.stroke(); }); }
    return c;
  }
  // [top y, tile, wave height]
  const L = [
    [0, tile(1, "#7A4E2C", "#3E2413", "#A9713F", { stones: 40, big: 26, beds: 6 }), 0],
    [330, tile(2, "#B8743A", "#6E3B19", "#E0A05C", { stones: 60, big: 40 }), 16],
    [760, tile(3, "#C2A46C", "#7B6237", "#EAD49E", { stones: 130, big: 22, beds: 14 }), 20],
    [1330, tile(4, "#8F9A8E", "#4B564F", "#C9D2C2", { stones: 50, big: 46, cracks: 12 }), 26],
    [2250, tile(5, "#6F7C92", "#353E52", "#A9B6CC", { stones: 34, big: 70, cracks: 16, beds: 5 }), 30],
    [3200, tile(6, "#5D4A58", "#2A1E2C", "#94788A", { stones: 30, big: 80, cracks: 20, beds: 4 }), 34],
    [4350, tile(7, "#7A3A34", "#36141A", "#B9604A", { stones: 30, big: 80, cracks: 16, glow: "#FF7A2E", beds: 4 }), 36],
    [5900, tile(8, "#A8431F", "#4C1512", "#F08A3A", { stones: 26, big: 80, cracks: 26, glow: "#FFB03A", beds: 4 }), 40]];
  const pats = new Map();
  const pat = (g, c) => { let m = pats.get(g); if (!m) pats.set(g, (m = new Map())); if (!m.has(c)) m.set(c, g.createPattern(c, "repeat")); return m.get(c); };
  const wave = (x, h, i) => h * Math.sin(x / 170 + i * 2.1) + h * 0.5 * Math.sin(x / 67 + i);
  function layers(g, x0, x1, yA, yB) { L.forEach(([top, c, h], i) => { const next = L[i + 1] ? L[i + 1][0] + 60 : 1e6; if (top - 60 > yB || next < yA) return; g.fillStyle = pat(g, c); g.beginPath(); const st = Math.max(12, (x1 - x0) / 90); g.moveTo(x0, Math.min(yB, next) + 5); for (let x = x0; x <= x1 + st; x += st) g.lineTo(x, top + wave(x, h, i)); g.lineTo(x1 + st, Math.min(yB, next) + 5); g.closePath(); g.fill();
      if (h) { g.strokeStyle = "rgba(20,8,10,.35)"; g.lineWidth = 7; g.beginPath(); for (let x = x0; x <= x1 + st; x += st) g[x === x0 ? "moveTo" : "lineTo"](x, top + wave(x, h, i)); g.stroke(); } }); }
  return { layers, rng, pat, wave };
}
