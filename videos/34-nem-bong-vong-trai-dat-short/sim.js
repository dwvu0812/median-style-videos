/* Throws from Hanoi on a round Earth with no air and no mountains (Newton's cannonball).
 * Real gravity GM/r^2, RK4. Positions are kept in metres from the thrower's feet (dx east, dy up)
 * so the close-up of a 5 m throw and the wide shot of a full orbit use the same numbers. */
function Throws() {
  const R = 6371e3, g0 = 9.82, GM = g0 * R * R, H0 = 1.5, VC = Math.sqrt(GM / (R + H0));
  const fly = (v, deg, orbit) => {
    const a = (deg * Math.PI) / 180; let s = [0, R + H0, v * Math.cos(a), v * Math.sin(a)];
    const f = (s) => { const r3 = Math.pow(s[0] * s[0] + s[1] * s[1], 1.5); return [s[2], s[3], (-GM * s[0]) / r3, (-GM * s[1]) / r3]; };
    const T = orbit ? (2 * Math.PI * (R + H0)) / v : 2 * v * Math.sin(a) / g0 + 2, dt = Math.max(T / 6000, 1e-3); const out = [[0, 0, H0, 0, H0]]; let t = 0, prev = 0, turn = 0;
    for (let k = 0; k < 200000; k++) {
      const k1 = f(s), k2 = f(s.map((x, i) => x + (dt / 2) * k1[i])), k3 = f(s.map((x, i) => x + (dt / 2) * k2[i])), k4 = f(s.map((x, i) => x + dt * k3[i]));
      s = s.map((x, i) => x + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); t += dt;
      const r = Math.hypot(s[0], s[1]), raw = Math.atan2(s[0], s[1]); if (raw < prev - Math.PI) turn += 2 * Math.PI; prev = raw; const ang = raw + turn;
      out.push([t, s[0], s[1] - R, ang, r - R]);
      if ((!orbit && r < R) || (orbit && ang >= 2 * Math.PI)) break;
    }
    const last = out[out.length - 1]; return { v, deg, pts: out, T: last[0], ang: last[3], km: last[3] * R / 1e3 };
  };
  return { R, VC, H0, fly };
}
if (typeof module !== "undefined") module.exports = Throws;
