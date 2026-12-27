/* A small flow solver: lattice Boltzmann, D2Q9, one relaxation time with a Smagorinsky term. Air enters on the left and leaves on the right.
   Works in the browser (window.Flow) and in Node, so it can be tested. Forces come from the momentum that the fluid hands to the wall. */
(function (root) {
  'use strict';
  const EX = [0, 1, 0, -1, 0, 1, -1, -1, 1], EY = [0, 0, 1, 0, -1, 1, 1, -1, -1], WT = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36], OP = [0, 3, 4, 1, 2, 7, 8, 5, 6];
  function create(nx, ny, u0, nu, smag = .1) {
    const n = nx * ny, f = WT.map(w => new Float32Array(n)), g = WT.map(() => new Float32Array(n)), wall = new Uint8Array(n), rho = new Float32Array(n).fill(1), ux = new Float32Array(n), uy = new Float32Array(n), tau0 = 3 * nu + .5, S = { nx, ny, u0, wall, rho, ux, uy, fx: 0, fy: 0, t: 0 };
    const feq = (i, r, u, v) => { const c = 3 * (EX[i] * u + EY[i] * v); return WT[i] * r * (1 + c + .5 * c * c - 1.5 * (u * u + v * v)); };
    S.reset = () => { S.t = 0; for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const k = y * nx + x, v = 0.02 * u0 * Math.sin(y / ny * 9 + x / nx * 5); ux[k] = wall[k] ? 0 : u0; uy[k] = wall[k] ? 0 : v; rho[k] = 1; for (let i = 0; i < 9; i++) f[i][k] = feq(i, 1, ux[k], uy[k]); } };
    /* tag: 1 = the body whose force is measured, 2 = another obstacle */
    S.solid = fn => { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const k = y * nx + x, w = fn(x, y); if (wall[k] && !w) for (let i = 0; i < 9; i++) f[i][k] = feq(i, 1, u0, 0); wall[k] = w; } };
    S.step = () => {
      let Fx = 0, Fy = 0;
      for (let k = 0; k < n; k++) {
        if (wall[k]) continue; const a0 = f[0][k], a1 = f[1][k], a2 = f[2][k], a3 = f[3][k], a4 = f[4][k], a5 = f[5][k], a6 = f[6][k], a7 = f[7][k], a8 = f[8][k], r = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8, u = (a1 + a5 + a8 - a3 - a6 - a7) / r, v = (a2 + a5 + a6 - a4 - a7 - a8) / r, q = 1 - 1.5 * (u * u + v * v); rho[k] = r; ux[k] = u; uy[k] = v;
        const r9 = r / 9, r36 = r / 36, p = u + v, m = u - v, e1 = r9 * (q + 3 * u + 4.5 * u * u), e3 = e1 - 6 * r9 * u, e2 = r9 * (q + 3 * v + 4.5 * v * v), e4 = e2 - 6 * r9 * v, e5 = r36 * (q + 3 * p + 4.5 * p * p), e7 = e5 - 6 * r36 * p, e8 = r36 * (q + 3 * m + 4.5 * m * m), e6 = e8 - 6 * r36 * m;
        const n1 = a1 - e1, n2 = a2 - e2, n3 = a3 - e3, n4 = a4 - e4, n5 = a5 - e5, n6 = a6 - e6, n7 = a7 - e7, n8 = a8 - e8, pxx = n1 + n3 + n5 + n6 + n7 + n8, pyy = n2 + n4 + n5 + n6 + n7 + n8, pxy = n5 - n6 + n7 - n8, Q = Math.sqrt(2 * (pxx * pxx + pyy * pyy + 2 * pxy * pxy)), tau = smag ? .5 * (tau0 + Math.sqrt(tau0 * tau0 + 18 * smag * smag * Q / r)) : tau0, w = 1 / tau;
        f[0][k] = a0 + w * (4 * r9 * q - a0); f[1][k] = a1 - w * n1; f[2][k] = a2 - w * n2; f[3][k] = a3 - w * n3; f[4][k] = a4 - w * n4; f[5][k] = a5 - w * n5; f[6][k] = a6 - w * n6; f[7][k] = a7 - w * n7; f[8][k] = a8 - w * n8;
      }
      for (let i = 0; i < 9; i++) { const fi = f[i], gi = g[i], ex = EX[i], ey = EY[i], fo = f[OP[i]]; for (let y = 0; y < ny; y++) { const ys = (y - ey + ny) % ny; for (let x = 0; x < nx; x++) { const k = y * nx + x; if (wall[k]) continue; const xs = x - ex; if (xs < 0 || xs >= nx) { gi[k] = fi[k]; continue; } const s = ys * nx + xs; if (wall[s]) { gi[k] = fo[k]; if (wall[s] === 1) { Fx -= 2 * ex * fo[k]; Fy -= 2 * ey * fo[k]; } } else gi[k] = fi[s]; } } }
      for (let i = 0; i < 9; i++) { const q = f[i]; f[i] = g[i]; g[i] = q; }
      for (let y = 0; y < ny; y++) { const a = y * nx, b = a + nx - 1; for (let i = 0; i < 9; i++) f[i][a] = feq(i, 1, u0, 0); for (const i of [3, 6, 7]) f[i][b] = f[i][b - 1]; }
      S.fx = Fx; S.fy = Fy; S.t++;
    };
    S.vort = (x, y) => { const k = y * nx + x; return (uy[k + 1] - uy[k - 1] - ux[k + nx] + ux[k - nx]) / 2; };
    S.reset(); return S;
  }
  /* shapes; chord c, nose at (x0, y0), angle a in degrees, nose up */
  const naca = t => 5 * .15 * (.2969 * Math.sqrt(t) - .126 * t - .3516 * t * t + .2843 * t ** 3 - .1036 * t ** 4), camber = t => t < .4 ? .04 / .16 * (.8 * t - t * t) : .04 / .36 * (.2 + .8 * t - t * t);
  function airfoil(x0, y0, c, a, state) {
    const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180), h = x0 + c * .35;
    return (x, y) => { const dx = x - h, dy = y - y0, u = (dx * ca + dy * sa) / c + .35, v = (dy * ca - dx * sa) / c; // y downwards on the screen: v > 0 is below
      const up = -v; if (state === 'ice') { const q = Math.hypot(u + .015, up - .05), p = Math.hypot(u + .01, up + .045); if (q < .055 || p < .05) return 1; } if (u < 0 || u > 1) return 0; if (state === 'broken' && u > .72) return 0; const m = camber(u), th = naca(u); if (state === 'worn' && u < .07) return Math.abs(up - m) < th * .55 + .006 * ((x + y) % 3) && u > .03 ? 1 : 0;
      if (state === 'dent' && u > .16 && u < .3 && up > m + th * .35) return 0; return Math.abs(up - m) <= Math.max(th, .55 / c) ? 1 : 0; };
  }
  const disc = (x0, y0, r) => (x, y) => (x - x0) ** 2 + (y - y0) ** 2 <= r * r ? 1 : 0;
  root.Flow = { create, airfoil, disc }; if (typeof module !== 'undefined') module.exports = root.Flow;
})(typeof window !== 'undefined' ? window : globalThis);
