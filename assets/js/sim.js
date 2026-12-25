/* Simulated vibration of a machine part, in shaft turns. A recipe is plain data (see data/anatomy.json):
   tones [[order, size, phase]], am [[order, depth]], burst {order, width, depth}, imp {rate, size, decay, res, load, jitter}, hiss {res, size, load}, noise. */
(function (root) {
  'use strict';
  const D = root.DSP || require('./dsp.js'), TAU = Math.PI * 2;
  function signal(base, f, k) {
    const spr = base.spr || 256, N = base.N || 16384, x = new Float64Array(N), r = D.rng(11), q = f || {}, tones = (base.tones || []).map(t => [t[0], t[1], t[2] || 0]).concat((q.tones || []).map(t => [t[0], t[1] * k, t[2] || 0])), am = q.am || [], b = q.burst, p = q.imp, h = q.hiss, noise = (base.noise ?? .1) + (q.noise || 0) * k, cut = q.cut ? q.cut * k : 0; let last = -1, amp = 1, off = 0, h1 = 0, h2 = 0;
    const res = h ? h.res : 60, c = 2 * .96 * Math.cos(TAU * res / spr), d = -.96 * .96;
    for (let i = 0; i < N; i++) {
      const u = i / spr; let v = 0; for (const t of tones) v += t[1] * Math.sin(TAU * t[0] * u + t[2]); let g = 1; for (const a of am) g *= 1 + a[1] * k * Math.sin(TAU * a[0] * u); v *= g;
      if (b) { const z = u * b.order, w = (z - Math.round(z)) / b.width, e = Math.exp(-w * w); v = v * (1 + b.depth * k * e) + (b.kick || 0) * k * e * Math.sin(TAU * (b.res || 40) * u); }
      if (cut) v = Math.max(-1.6 + cut, v);
      if (p) { const n = Math.floor(u * p.rate + 1e-9); if (n !== last) { last = n; amp = .8 + .4 * r(); off = (p.jitter || .01) * r(); } const t = u - (n + off) / p.rate; if (t >= 0) v += p.size * k * amp * (p.load ? .55 + .45 * Math.cos(TAU * p.load * u) : 1) * Math.exp(-t * (p.decay || 24)) * Math.sin(TAU * (p.res || 60) * t); }
      if (h) { const w = r.n() + c * h1 + d * h2; h2 = h1; h1 = w; v += w * .12 * h.size * k * (h.load ? .5 + .5 * Math.cos(TAU * h.load * u) : 1); }
      x[i] = v + noise * r.n();
    }
    return { x, spr };
  }
  function spectrum(s, env, res) { return D.spectrum(env ? D.envelope(D.bandpass(s.x, s.spr, res - 18, res + 18)) : s.x, s.spr); }
  root.Sim = { signal, spectrum };
  if (typeof module !== 'undefined') module.exports = root.Sim;
})(typeof window !== 'undefined' ? window : globalThis);
