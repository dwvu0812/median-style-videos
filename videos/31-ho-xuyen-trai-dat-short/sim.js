/* Free fall through the real Earth. Density = PREM (Dziewonski & Anderson 1981), no air, no spin.
 * Gives 38 min 11 s from rim to rim, like Klotz 2015. at(min) -> {y: -1..1 (1 = Hanoi), v: km/h, g: m/s2}. */
function Fall() {
  const G = 6.674e-11, R = 6371e3, N = 6371;
  const P = [[1221.5,13.0885,0,-8.8381,0],[3480,12.5815,-1.2638,-3.6426,-5.5281],[5701,7.9565,-6.4761,5.5283,-3.0807],[5771,5.3197,-1.4836,0,0],[5971,11.2494,-8.0298,0,0],[6151,7.1089,-3.8045,0,0],[6346.6,2.691,.6924,0,0],[6356,2.9,0,0,0],[6371,2.6,0,0,0]];
  const rho = (r) => { const x = r / R, c = P.find((p) => r / 1e3 <= p[0]) || P[8]; return 1e3 * (c[1] + x * (c[2] + x * (c[3] + x * c[4]))); };
  const M = [0]; for (let i = 0; i < N; i++) { const r = (i + .5) * 1e3; M.push(M[i] + 4 * Math.PI * r * r * rho(r) * 1e3); }
  const g = (r) => { if (r < 2e3) return 4 / 3 * Math.PI * G * 13088 * r; const i = Math.min(N - 1, Math.floor(r / 1e3)), f = r / 1e3 - i; return G * (M[i] + (M[i + 1] - M[i]) * f) / (r * r); };
  const dt = 0.25, ys = [R], vs = [0]; let r = R, v = 0;
  while (r > 0) { const a = g(r), vm = v + a * dt / 2; r -= vm * dt; v = vm + g(Math.max(r, 0)) * dt / 2; ys.push(r); vs.push(v); }
  const n = ys.length - 1, Q = (n - 1 + ys[n - 1] / (ys[n - 1] - ys[n])) * dt, HALF = 2 * Q / 60;
  const look = (a, s) => { const x = Math.min(n - 1e-6, s / dt), i = Math.floor(x); return a[i] + (a[i + 1] - a[i]) * (x - i); };
  return { HALF, at(min) { let s = ((min * 60) % (4 * Q) + 4 * Q) % (4 * Q), up = 1; if (s > 2 * Q) { s -= 2 * Q; up = -1; } let sg = 1; if (s > Q) { s = 2 * Q - s; sg = -1; }
    const y = Math.max(0, look(ys, s)); return { y: up * sg * y / R, v: look(vs, s) * 3.6, g: g(y) }; } };
}
if (typeof module !== "undefined") module.exports = Fall;
