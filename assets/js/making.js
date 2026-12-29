/* The sums of the chapters "From raw material to service". Pure functions, tested in tests/making.test.js. SI units inside. */
(function (root) {
  'use strict';
  const G0 = 9.80665, MU = 3.986004e14, RE = 6378137, PI = Math.PI, S = {};
  /* bearing */
  S.life = (C, P, rpm, p = 3) => { const L = (C / P) ** p; return { rev: L * 1e6, h: L * 1e6 / (60 * rpm) }; };
  /* gear pair: power W, speed rpm of the pinion, module and width m, teeth */
  S.tooth = (W, rpm, z1, z2, m, b, Y = 2.5) => { const T = W / (2 * PI * rpm / 60), d = m * z1, F = 2 * T / d; return { T, d, F, bend: F * Y / (b * m), a: m * (z1 + z2) / 2, u: z2 / z1, mesh: z1 * rpm / 60, v: PI * d * rpm / 60 }; };
  /* wind */
  S.wind = (R, v, cp = .45, rated = Infinity, rho = 1.225, eta = .93) => { const A = PI * R * R, P = Math.min(rated, .5 * rho * A * cp * v ** 3 * eta); return { A, P, wind: .5 * rho * A * v ** 3 }; };
  /* aircraft */
  S.air = h => { const T = h < 11000 ? 288.15 - .0065 * h : 216.65, p = h < 11000 ? 101325 * (T / 288.15) ** 5.25588 : 22632 * Math.exp(-(h - 11000) * G0 / (287.053 * 216.65)); return { T, p, rho: p / (287.053 * T), a: Math.sqrt(1.4 * 287.053 * T) }; };
  S.breguet = (v, tsfc, LD, m0, m1) => v / (G0 * tsfc) * LD * Math.log(m0 / m1);
  S.hoop = (dp, r, t) => dp * r / t;
  /* rocket */
  S.dv = (isp, m0, m1) => isp * G0 * Math.log(m0 / m1);
  S.stages = (L, pay) => { let m = pay, out = []; for (const s of [...L].reverse()) { const m0 = m + s.dry + s.prop, m1 = m + s.dry; out.unshift({ m0, m1, dv: S.dv(s.isp, m0, m1) }); m = m0; } return { m0: m, dv: out.reduce((a, s) => a + s.dv, 0), out }; };
  /* total mass 1, structure share eps of each stage, payload share, share q of the stage mass in the first stage */
  S.split = (q, pay, eps, isp1, isp2) => { const M = 1 - pay, a = M * q, b = M - a; return S.dv(isp1, 1, 1 - a * (1 - eps)) + S.dv(isp2, 1 - a, 1 - a - b * (1 - eps)); };
  S.single = (pay, eps, isp) => S.dv(isp, 1, pay + (1 - pay) * eps);
  /* orbits */
  S.vc = r => Math.sqrt(MU / r); S.period = a => 2 * PI * Math.sqrt(a ** 3 / MU); S.vis = (r, a) => Math.sqrt(MU * (2 / r - 1 / a));
  S.hohmann = (h1, h2, inc = 0) => { const r1 = RE + h1, r2 = RE + h2, a = (r1 + r2) / 2, i = inc * PI / 180, vp = S.vis(r1, a), va = S.vis(r2, a), v2 = S.vc(r2), d1 = Math.abs(vp - S.vc(r1)), d2 = Math.sqrt(va * va + v2 * v2 - 2 * va * v2 * Math.cos(i)); return { v1: S.vc(r1), vp, va, v2, d1, d2, dv: d1 + d2, t: S.period(a) / 2, T2: S.period(r2) }; };
  /* hull under pressure from outside: cylinder with radius r, wall t; ring frames every l (Windenburg and Trilling) */
  S.hull = (h, r, t, l, E = 206e9, nu = .3, rho = 1025) => { const p = rho * G0 * h, s = p * r / t, D = 2 * r, k = t / D, pc = 2.42 * E * k ** 2.5 / ((1 - nu * nu) ** .75 * (l / D - .45 * Math.sqrt(k))); return { p, s, pc, hc: pc / (rho * G0) }; };
  /* airship: volume m3, height m, extra temperature of the gas K, purity */
  S.lift = (V, h, dT = 0, pure = .98) => { const a = S.air(h), he = a.p / (2077.1 * (a.T + dT)), gas = pure * he + (1 - pure) * a.rho, k = a.rho - gas; return { air: a.rho, he, k, kg: V * k }; };

  /* A launch, calculated in a plane with a round, turning Earth. The rocket is invented; its size is that of a medium launcher. */
  const R1 = { prop: 395e3, dry: 27e3, thrust: 7.6e6, vac: 8.2e6, isp: 283, ispv: 311, d: 3.7 }, R2 = { prop: 107e3, dry: 4.5e3, vac: 9.5e5, ispv: 348 }, FAIR = 1.9e3, PAY = 4.6e3;
  S.ROCKET = { R1, R2, FAIR, PAY, m0: R1.prop + R1.dry + R2.prop + R2.dry + FAIR + PAY };
  S.launch = (o = {}) => {
    const kick = o.kick ?? S.KICK, pay = o.pay ?? PAY, H = 200e3, W = 7.292e-5 * Math.cos(28.5 * PI / 180), dt = .1; let t = 0, r = RE, th = 0, vr = 0, vt = W * RE, m = S.ROCKET.m0 - PAY + pay, p1 = R1.prop, p2 = R2.prop, st = 1, fair = true, sep = 0, E = [{ t: 0, k: 'off' }], T = [], qm = 0, tq = 0, sonic = false, throttle = 1, done = false;
    const rec = (q, a) => T.push({ t, h: r - RE, v: Math.hypot(vr, vt), vr, u: vt - W * r, x: th * RE - W * t * RE, q, a, m, st });
    for (let i = 0; i < 9000 && !done; i++) {
      const h = r - RE, at = h < 25e3 ? S.air(h) : { rho: S.air(25e3).rho * Math.exp(-(h - 25e3) / 6900), p: S.air(25e3).p * Math.exp(-(h - 25e3) / 6900), a: 300 }, u = vt - W * r, sp = Math.hypot(vr, u), q = .5 * at.rho * sp * sp, M = sp / at.a, cd = M < .8 ? .3 : M < 1.2 ? .3 + (M - .8) * .6 : .54 - Math.min(.26, (M - 1.2) * .08), D = q * cd * PI * (fair ? 2.6 : 1.85) ** 2;
      if (q > qm) { qm = q; tq = t; } if (!sonic && M > 1) { sonic = true; E.push({ t, k: 'sonic' }); }
      let F = 0, dir = PI / 2, md = 0;
      if (st === 1 && p1 > 0) {
        const pf = Math.min(1, at.p / 101325), full = R1.vac - (R1.vac - R1.thrust) * pf, isp = R1.ispv - (R1.ispv - R1.isp) * pf, wantA = 4.2 * G0; throttle = Math.min(q > 26e3 && t < 85 ? .75 : 1, wantA * m / full); F = full * throttle; md = F / (isp * G0); p1 -= md * dt;
        dir = t < 12 ? PI / 2 : t < 26 ? PI / 2 - kick * (t - 12) / 14 : Math.atan2(vr, u);
        if (p1 <= 0) { m -= 0; sep = t; E.push({ t, k: 'meco' }); }
      } else if (st === 1 && t > sep + 3) { st = 2; m -= R1.dry; E.push({ t, k: 'sep' }); }
      else if (st === 2 && t > sep + 11 && p2 > 0) {
        if (!E.some(e => e.k === 'ses')) E.push({ t, k: 'ses' }); F = R2.vac; md = F / (R2.ispv * G0); p2 -= md * dt;
        const need = S.vc(RE + H) - vt, ve = R2.ispv * G0, tg = Math.max(4, m / md * (1 - Math.exp(-need / ve))), aT = F / m, g = MU / r / r - vt * vt / r, ar = tg > 12 ? 6 * (H - h) / tg / tg - 4 * vr / tg + g : g - vr / 4; dir = Math.asin(Math.max(-.6, Math.min(.75, ar / aT)));
        if (need <= 0) { done = true; E.push({ t, k: 'seco' }); }
      }
      if (st === 2 && fair && h > 112e3) { fair = false; m -= FAIR; E.push({ t, k: 'fair' }); }
      const Dr = sp > 1 ? D * vr / sp : D, Dt = sp > 1 ? D * u / sp : 0, ar = (F * Math.sin(dir) - Dr) / m - MU / r / r + vt * vt / r, a2 = (F * Math.cos(dir) - Dt) / m - vr * vt / r;
      if (i % 5 === 0) rec(q, F / m / G0);
      vr += ar * dt; vt += a2 * dt; r += vr * dt; th += vt / r * dt; m -= md * dt; t += dt; if (r < RE) { r = RE; vr = Math.max(0, vr); }
    }
    rec(0, 0); E.push({ t: tq, k: 'maxq' }); E.sort((a, b) => a.t - b.t);
    /* coast to the equator, then the second burn of the upper stage */
    const h0 = r - RE, vq = Math.hypot(vr, vt), need = S.vis(RE + H, RE + (H + 35786e3) / 2) - vq, ve = R2.ispv * G0, use = m * (1 - Math.exp(-need / ve)), burn = use / (R2.vac / ve);
    return { T, E, qmax: qm, end: { t, h: h0, vr, v: vq, m, p2, ok: done }, gto: { dv: need, use, burn, left: p2 - use } };
  };
  S.KICK = .18;
  /* the satellite's own way from the transfer orbit to the ring orbit, in burns at the highest point */
  S.apogee = (inc = 28.5, m0 = PAY, isp = 320) => { const h = S.hohmann(200e3, 35786e3, inc); return { dv: h.d2, fuel: m0 * (1 - Math.exp(-h.d2 / (isp * G0))), t: h.t }; };
  S.MU = MU; S.RE = RE; S.G0 = G0; root.Making = S; if (typeof module !== 'undefined') module.exports = S;
})(typeof window !== 'undefined' ? window : globalThis);
