/* 1.000 real double pendulums (RK4, float64). Neighbours differ by 1e-9 degree in the lower arm, nothing else.
 * No random numbers anywhere. Output: angles at 120 Hz + each tip's offset from the middle one, normalised by the spread. */
window.Sim = function (N, seconds, devSeconds) {
  const g = 9.81, HZ = 120, SUB = 4, h = 1 / (HZ * SUB), D = Math.PI / 180;
  const a = new Float64Array(N), b = new Float64Array(N), w = new Float64Array(N), v = new Float64Array(N);
  for (let i = 0; i < N; i++) { a[i] = 140 * D; b[i] = (220 + (i - (N - 1) / 2) * 1e-9) * D; }
  const rows = Math.round(seconds * HZ) + 1, dr = Math.round(devSeconds * HZ) + 1;
  const ang = new Float32Array(rows * N * 2), dev = new Float32Array(dr * N * 2), spread = new Float64Array(rows);
  const acc = (a, b, w, v) => { const d = a - b, s = Math.sin(d), c = Math.cos(d), Q = 3 - Math.cos(2 * d);
    A1 = (-3 * g * Math.sin(a) - g * Math.sin(a - 2 * b) - 2 * s * (v * v + w * w * c)) / Q;
    A2 = (2 * s * (2 * w * w + 2 * g * Math.cos(a) + v * v * c)) / Q; };
  let A1 = 0, A2 = 0; const tx = new Float64Array(N), ty = new Float64Array(N);
  for (let r = 0; r < rows; r++) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < N; i++) {
      ang[(r * N + i) * 2] = a[i]; ang[(r * N + i) * 2 + 1] = b[i];
      const x = Math.sin(a[i]) + Math.sin(b[i]), y = Math.cos(a[i]) + Math.cos(b[i]);
      tx[i] = x; ty[i] = y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    const half = Math.hypot(x1 - x0, y1 - y0) / 2; spread[r] = half;
    if (r < dr) for (let i = 0; i < N; i++) { dev[(r * N + i) * 2] = (tx[i] - (x0 + x1) / 2) / half; dev[(r * N + i) * 2 + 1] = (ty[i] - (y0 + y1) / 2) / half; }
    for (let k = 0; k < SUB; k++) for (let i = 0; i < N; i++) {
      const a0 = a[i], b0 = b[i], w0 = w[i], v0 = v[i];
      acc(a0, b0, w0, v0); const p1 = A1, q1 = A2;
      const w2 = w0 + h / 2 * p1, v2 = v0 + h / 2 * q1; acc(a0 + h / 2 * w0, b0 + h / 2 * v0, w2, v2); const p2 = A1, q2 = A2;
      const w3 = w0 + h / 2 * p2, v3 = v0 + h / 2 * q2; acc(a0 + h / 2 * w2, b0 + h / 2 * v2, w3, v3); const p3 = A1, q3 = A2;
      const w4 = w0 + h * p3, v4 = v0 + h * q3; acc(a0 + h * w3, b0 + h * v3, w4, v4);
      a[i] = a0 + h / 6 * (w0 + 2 * w2 + 2 * w3 + w4); b[i] = b0 + h / 6 * (v0 + 2 * v2 + 2 * v3 + v4);
      w[i] = w0 + h / 6 * (p1 + 2 * p2 + 2 * p3 + A1); v[i] = v0 + h / 6 * (q1 + 2 * q2 + 2 * q3 + A2);
    }
  }
  const env = new Float64Array(rows); let m = 0; for (let r = 0; r < rows; r++) env[r] = m = Math.max(m, spread[r]);
  return { N, HZ, rows, dr, ang, dev, env };
};
/* Lorenz 1963: the simplest model of moving air (convection). Same idea: 1.000 starts, almost identical. */
window.Lorenz = function (N, units, eps) {
  const HZ = 120, SUB = 2, h = 1 / (HZ * SUB), rows = Math.round(units * HZ) + 1, out = new Float32Array(rows * N * 4), d = [0, 0, 0];
  const f = (x, y, z) => { d[0] = 10 * (y - x); d[1] = x * (28 - z) - y; d[2] = x * y - 8 / 3 * z; };
  let X = 1, Y = 1, Z = 20; const st = (x, y, z) => { f(x, y, z); const [a, b, c] = d; f(x + h / 2 * a, y + h / 2 * b, z + h / 2 * c); const [a2, b2, c2] = d; f(x + h / 2 * a2, y + h / 2 * b2, z + h / 2 * c2); const [a3, b3, c3] = d; f(x + h * a3, y + h * b3, z + h * c3);
    return [x + h / 6 * (a + 2 * a2 + 2 * a3 + d[0]), y + h / 6 * (b + 2 * b2 + 2 * b3 + d[1]), z + h / 6 * (c + 2 * c2 + 2 * c3 + d[2])]; };
  for (let i = 0; i < 4800; i++) [X, Y, Z] = st(X, Y, Z);
  for (let i = 0; i < N; i++) { let p = [X + (i / (N - 1) - 0.5) * eps, Y, Z];
    for (let r = 0; r < rows; r++) { const o = (r * N + i) * 4; out[o] = p[0]; out[o + 1] = p[1]; out[o + 2] = p[2]; for (let k = 0; k < SUB; k++) p = st(p[0], p[1], p[2]); } }
  return { rows, HZ, out };
};
