/* kit-gapnan.js — shared pieces for the series "anh nón lá gặp nạn" (Shorts 61+). Sits on top of kit-world.js.
 * const G = GAPNAN({ head:[line1,line2], headSize, label:"TRONG PHIM", film0, tail, pills:[...], shakes:[[t,amp,dur]], sfx:[...] });
 * G.run((t) => { ...draw the scene with G.g (behind the man), G.act({...}) (the man), G.f (in front)... });
 * The loop is free: for the last `tail` seconds the page draws t - DUR (small negative times), so the scene must look right for t <= 0:
 * keep every cue-driven value clamped (G.key, ramp, win do this by themselves) and frame 0 follows the last frame exactly. */
window.GAPNAN = function (o) {
  const { mk, set, op, ramp, win, clamp, lerp, ease, C, B } = E, TAIL = o.tail || 0.9, DUR = (E.duration = B[B.length - 1].end + 1.0 + TAIL), RW = DUR - TAIL;
  const K = KIT({ head: o.head, headSize: o.headSize || [92, 92], dark: true }), { g, f, mid, top, key, hash, io, mixC } = K, rad = Math.PI / 180;
  const G = { K, g, f, mid, top, key, hash, io, mixC, DUR, RW, rad };
  const lab = (G.lab = (x, y, s, size = 50, fill = "#fff", anchor = "middle") => { const e = K.tx(x, y, s, size, "b o", { fill, "text-anchor": anchor }); e._x = x; e._y = y; return e; });
  /** show a label with a small pop: a = 0..1, optional new place */
  G.show = (e, a, x = e._x, y = e._y) => { op(e, a); if (a > 0) set(e, { transform: `translate(${x} ${y}) scale(${(0.75 + 0.25 * ease.outBack(clamp(a))).toFixed(3)}) translate(${-e._x} ${-e._y})` }); };
  // ── the man. Hands and feet can be given in his own frame (A,B,fa,fb) or in world directions around his middle (wA,wB,wfa,wfb), both in body units (100 = his height) ──
  const men = {}; const P = (G.P = {
    stand: () => [[-15, 8], [16, 6]], up: (t) => [[-20 + 3 * Math.sin(t * 19), -40], [22 + 3 * Math.cos(t * 19), -42]], cheer: (t) => [[-22, -44 + 3 * Math.sin(t * 9)], [24, -46 + 3 * Math.cos(t * 9)]],
    run: (ph) => [[-15 - 11 * Math.sin(ph), 2], [16 + 11 * Math.sin(ph), 0]], guard: () => [[-10, -39], [12, -39]], swim: (t) => [[-24 + 5 * Math.sin(t * 5), -6 + 4 * Math.cos(t * 5)], [24 + 5 * Math.sin(t * 5 + 2), -8 + 4 * Math.cos(t * 5 + 2)]],
    lie: () => [[-12, 9], [-11, -3]], flail: (t) => [[-24 + 8 * Math.sin(t * 15), -20 + 20 * Math.sin(t * 11)], [25 + 8 * Math.cos(t * 13), -18 + 20 * Math.cos(t * 12)]] });
  /** blend poses: [[weight, [A, B]], ...]; the first positive weights win smoothly */
  G.mix = (L) => { let s = 0.001; const R = [[-15, 8], [16, 6]].map((p) => p.map((v) => v * 0.001)); for (const [w, q] of L) { if (w <= 0) continue; s += w; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) R[i][j] += w * q[i][j]; } return R.map((p) => p.map((v) => v / s)); };
  G.legs = (ph, a) => ({ fa: [-9 * (1 - a) - 17 * a * Math.sin(ph), 47 - 9 * a * Math.max(0, -Math.cos(ph))], fb: [10 * (1 - a) + 17 * a * Math.sin(ph), 47 - 9 * a * Math.max(0, Math.cos(ph))] });
  /** p: x,y = feet (or cx,cy), k = px per unit, rot, flip, hands: [A,B] ..., the rest goes to K.person. Returns toW(local) */
  G.act = (p) => { const id = p.id || "man", m = (men[id] = men[id] || K.person(p.layer || mid, p.style || {})), k = p.k || 6, r = (p.rot || 0) * rad, s = p.flip ? -1 : 1, cx = p.cx ?? p.x, cy = p.cy ?? p.y - 50 * k, loc = (w) => [s * (w[0] * Math.cos(r) + w[1] * Math.sin(r)), -w[0] * Math.sin(r) + w[1] * Math.cos(r)], q = Object.assign({}, p, { cx, cy, size: 100 * k });
    if (p.hands) [q.A, q.B] = p.hands; for (const n of ["A", "B", "fa", "fb"]) if (p["w" + n]) q[n] = loc(p["w" + n]); m(q); return (l) => [cx + k * (s * l[0] * Math.cos(r) - l[1] * Math.sin(r)), cy + k * (s * l[0] * Math.sin(r) + l[1] * Math.cos(r))]; };
  G.hide = (id = "man") => men[id] && men[id]({ cx: 0, cy: 0, a: 0 });
  /** crawling on hands and knees along the ground y, dir = +1 right / -1 left */
  G.crawl = (x, y, k, dir, ph, p = {}) => G.act(Object.assign({ cx: x, cy: y - 25 * k, k, flip: dir < 0, rot: 70 * dir, head: -58, wA: [dir * (24 + 7 * Math.sin(ph)), 24 - 3 * Math.max(0, Math.cos(ph))], wB: [dir * (26 - 7 * Math.sin(ph)), 24 - 3 * Math.max(0, -Math.cos(ph))], wfa: [dir * (-32 - 5 * Math.sin(ph)), 21], wfb: [dir * (-28 + 5 * Math.sin(ph)), 22] }, p));
  // ── small drawings ──
  G.star = (q, x, y, r, col, n = 8) => { if (r <= 0) return; q.fillStyle = col; q.beginPath(); for (let i = 0; i < 2 * n; i++) { const a = (i * Math.PI) / n, R = i % 2 ? r * 0.5 : r; q[i ? "lineTo" : "moveTo"](x + R * Math.cos(a), y + R * Math.sin(a)); } q.closePath(); q.fill(); };
  G.bang = (q, x, y, t, t0, r = 110, d = 0.4) => { const b = E.bump(t, t0, d); if (t > t0 && b > 0) { G.star(q, x, y, r * b, "#fff"); G.star(q, x, y, r * 0.62 * b, "#FFE066"); } };
  G.arrow = (q, x, y, ang, s, col, a = 1) => { if (a <= 0) return; q.save(); q.globalAlpha *= clamp(a); q.translate(x, y); q.rotate(ang); q.scale(s, s); K.poly(q, [[-40, -11], [4, -11], [4, -30], [44, 0], [4, 30], [4, 11], [-40, 11]], col, "rgba(20,16,30,.75)", 5); q.restore(); };
  G.cross = (q, x, y, r, a) => { if (a <= 0) return; q.save(); q.globalAlpha = clamp(a); q.lineCap = "round"; for (const [w, c] of [[r * 0.42, "#fff"], [r * 0.28, "#E5432D"]]) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(x - r, y - r); q.lineTo(x + r, y + r); q.moveTo(x + r, y - r); q.lineTo(x - r, y + r); q.stroke(); } q.restore(); };
  G.sky = (a, b, y1 = 1000) => { const z = g.createLinearGradient(0, 0, 0, y1); z.addColorStop(0, a); z.addColorStop(1, b); g.fillStyle = z; g.fillRect(-60, -60, 1200, 2040); };
  G.box = (q, x, y, w, h, r, fill, stroke, lw = 6) => { K.rr(q, x, y, w, h, r); if (fill) { q.fillStyle = fill; q.fill(); } if (stroke) { q.strokeStyle = stroke; q.lineWidth = lw; q.stroke(); } };
  G.fade = (q, a, fn) => { if (a <= 0.002) return; q.save(); q.globalAlpha = clamp(a); fn(q); q.restore(); };
  /** round window that shows a close-up; line from (lx,ly) */
  G.lens = (q, x, y, R, a, lx, ly, fn) => G.fade(q, a, () => { q.strokeStyle = "#fff"; q.lineWidth = 6; q.setLineDash([14, 12]); q.beginPath(); q.moveTo(lx, ly); const d = Math.hypot(x - lx, y - ly) || 1; q.lineTo(x - ((x - lx) / d) * R, y - ((y - ly) / d) * R); q.stroke(); q.setLineDash([]); q.save(); q.beginPath(); q.arc(x, y, R, 0, 7); q.clip(); q.translate(x, y); fn(q); q.restore(); q.strokeStyle = "#fff"; q.lineWidth = 10; q.beginPath(); q.arc(x, y, R, 0, 7); q.stroke(); });
  G.clock = (q, x, y, R, a, turn, col = "#E5432D") => G.fade(q, a, () => { q.translate(x, y); q.fillStyle = "#FDFBF4"; q.beginPath(); q.arc(0, 0, R, 0, 7); q.fill(); q.fillStyle = col; q.globalAlpha *= 0.35; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, R * 0.9, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * clamp(turn)); q.fill(); q.globalAlpha /= 0.35; q.strokeStyle = col; q.lineWidth = R * 0.12; q.beginPath(); q.arc(0, 0, R, 0, 7); q.stroke(); q.strokeStyle = "#1D1A24"; q.lineCap = "round"; q.lineWidth = R * 0.08; q.beginPath(); q.moveTo(0, 0); q.lineTo(R * 0.7 * Math.sin(2 * Math.PI * turn), -R * 0.7 * Math.cos(2 * Math.PI * turn)); q.stroke(); });
  G.phone = (q, x, y, t, a) => G.fade(q, a, () => { G.box(q, x - 16, y - 30, 32, 60, 7, "#1D1A24", "#fff", 3); q.fillStyle = "#7BE08A"; q.fillRect(x - 11, y - 22, 22, 38); q.strokeStyle = "#FFE066"; q.lineWidth = 6; for (let i = 0; i < 3; i++) { q.globalAlpha = a * (0.3 + 0.7 * Math.abs(Math.sin(t * 6 - i))); q.beginPath(); q.arc(x + 14, y - 26, 26 + i * 20, -1.2, 0.1); q.stroke(); } });
  // ── the frame around every episode ──
  const kb = B.find((b) => C.kill >= b.start - 0.05 && C.kill <= b.end), F0 = o.film0 ?? C.myth - 0.9, F1 = B[1].start - 0.12, banner = lab(540, 128, o.label || "TRONG PHIM", 70, "#FFE066"), qm = lab(870, 640, "?", 280, "#FFE066"), again = lab(540, 330, "xem lại", 52, "#fff"), redo = lab(540, 330, o.redoText || "làm lại cho đúng", 52, "#fff"), pills = K.pills(o.pills || [], o.pillY || 440);
  G.F0 = F0; G.F1 = F1; G.inFilm = (t) => win(t, F0, F1, 0.2, 0.1); G.ask = (t) => (o.ask === false || !kb ? 0 : win(t, kb.start - 0.02, kb.end + 0.2, 0.2, 0.2));
  const back = (q, a, fwd) => { for (const dx of [-70, 30]) G.fade(q, a, () => K.poly(q, [[(fwd ? 520 : 600) + dx, 360], [(fwd ? 600 : 520) + dx, 420], [(fwd ? 520 : 600) + dx, 480]], "#fff", "#1D1A24", 6)); };
  /** redo: times where the scene jumps back to the start of the accident (white flash + ◀◀) */
  G.run = (draw) => { E.on((T) => { const t = T >= RW ? T - DUR : T; K.clear(); let ox = 0, oy = 0; (o.shakes || []).forEach(([a, m, d], i) => { const s = E.shake(t, a, m, d || 0.5, i + 1); ox += s[0]; oy += s[1]; }); g.translate(ox, oy); f.translate(ox, oy); G.t = t; draw(t); f.setTransform(1, 0, 0, 1, 0, 0);
      const a = G.inFilm(t); if (a > 0) { f.fillStyle = `rgba(70,45,10,${0.28 * a})`; f.fillRect(0, 0, 1080, 1920); f.fillStyle = "#0B0A10"; f.fillRect(0, 0, 1080, 190 * a); f.fillRect(0, 1920 - 170 * a, 1080, 220); f.fillStyle = "#F4EFE6"; for (let i = 0; i < 13; i++) { K.rr(f, 26 + i * 90 - ((t * 60) % 90), 190 * a - 46, 44, 28, 6); f.fill(); } } op(banner, a);
      const q = G.ask(t); if (q > 0) { const v = f.createRadialGradient(540, 940, 300, 540, 940, 1150); v.addColorStop(0, "rgba(8,6,20,0)"); v.addColorStop(1, `rgba(8,6,20,${0.75 * q})`); f.fillStyle = v; f.fillRect(0, 0, 1080, 1920); } op(qm, q); set(qm, { transform: `translate(870 640) rotate(${(8 * Math.sin(t * 3)).toFixed(2)}) translate(-870 -640)` });
      let rd = 0; for (const c of [...(o.redo || []), RW]) { const fl = T >= c ? 1 - ramp(T, c, c + 0.28) : 0; if (fl > 0) { f.fillStyle = `rgba(255,255,255,${0.9 * fl})`; f.fillRect(0, 0, 1080, 1920); } } for (const c of o.redo || []) rd = Math.max(rd, win(T, c, c + 0.85, 0.05, 0.25)); const ra = win(T, RW, RW + 0.55, 0.05, 0.25); back(f, Math.max(rd, ra), rd > ra && o.redoFwd); op(again, ra); op(redo, rd);
      pills(t); K.head(Math.max(1 - ramp(T, 1.0, 1.4, io), ramp(T, RW + 0.35, DUR - 0.08, io))); K.note(o.note || "hình minh hoạ, không theo tỉ lệ", 0.95 * win(T, F1 + 0.3, F1 + 3, 0.3, 0.3)); K.captions(T); });
    K.sfx([...(o.sfx || []), [RW, "rewind", 0.6]]); K.go(); };
  return G;
};
