/* The feature library: every feature has a name, a formula, a plain meaning and the code that computes it.
   ctx: {x, fs, fr, bpfo, bpfi, band}. Used by the feature labs and by tools/make_real_data.js, so the site and its data files agree. */
(function (root) {
  'use strict';
  const D = root.DSP || require('./dsp.js'), mean = a => { let s = 0; for (const v of a) s += v; return s / a.length; };
  function context(x, fs, o = {}) {
    const c = Object.assign({ x, fs, fr: 25, band: [2000, 6000] }, o), memo = {}, get = (k, f) => Object.defineProperty(c, k, { get: () => memo[k] ??= f() });
    get('st', () => D.stats(x)); get('sp', () => D.spectrum(x, fs)); get('pw', () => { const p = c.sp.a.map(v => v * v); let s = 0; for (const v of p) s += v; return p.map(v => v / s); }); get('env', () => D.envelope(D.bandpass(x, fs, ...c.band))); get('es', () => D.spectrum(c.env, fs)); get('envMean', () => mean(c.env));
    get('cent', () => { let s = 0; c.pw.forEach((p, i) => s += p * c.sp.f[i]); return s; }); get('spread', () => { let s = 0; c.pw.forEach((p, i) => s += p * (c.sp.f[i] - c.cent) ** 2); return Math.sqrt(s); });
    c.line = (f, w) => { let m = 0; const e = c.es, tol = w || Math.max(2.5, fs / x.length); for (let i = 0; i < e.f.length && e.f[i] < f + tol; i++) if (Math.abs(e.f[i] - f) <= tol && e.a[i] > m) m = e.a[i]; return m / c.envMean; };
    c.share = (a, b) => { let s = 0; c.pw.forEach((p, i) => { if (c.sp.f[i] >= a && c.sp.f[i] < b) s += p; }); return s; };
    return c;
  }
  const sum2 = a => { let s = 0; for (const v of a) s += v * v; return s; }, diff = x => { const d = new Float64Array(x.length - 1); for (let i = 0; i < d.length; i++) d[i] = x[i + 1] - x[i]; return d; }, vr = a => { const m = mean(a); let s = 0; for (const v of a) s += (v - m) ** 2; return s / a.length; };
  /* number of new words in the binary signal, Lempel and Ziv 1976, counted as in Kaspar and Schuster 1987 */
  function lz76(x) {
    const q = Float64Array.from(x).sort(), n = x.length, md = n % 2 ? q[n >> 1] : (q[n / 2 - 1] + q[n / 2]) / 2, s = Uint8Array.from(x, v => v > md ? 1 : 0); let c = 1, l = 1, i = 0, k = 1, m = 1;
    for (;;) { if (s[i + k - 1] === s[l + k - 1]) { k++; if (l + k > n) { c++; break; } } else { if (k > m) m = k; i++; if (i === l) { c++; l += m; if (l + 1 > n) break; i = 0; k = 1; m = 1; } else k = 1; } }
    return c * Math.log2(n) / n;
  }
  const T = 'time', F = 'freq', E = 'entropy', V = 'env';
  const LIST = [
    ['mav', 'Mean absolute value', T, '\\frac1N\\sum|x_i|', 'Average size of the vibration.', c => { let s = 0; for (const v of c.x) s += Math.abs(v); return s / c.x.length; }],
    ['rms', 'Root mean square', T, 'x_{rms}=\\sqrt{\\frac1N\\sum x_i^2}', 'Energy. Grows late, when damage is spread out.', c => c.st.rms],
    ['peak', 'Peak', T, 'x_p=\\max|x_i|', 'The hardest single hit. Very sensitive to one disturbance.', c => c.st.peak],
    ['p2p', 'Peak to peak', T, '\\max x_i-\\min x_i', 'Full swing. Used for shaft displacement.', c => { let a = Infinity, b = -Infinity; for (const v of c.x) { if (v < a) a = v; if (v > b) b = v; } return b - a; }],
    ['sra', 'Square root amplitude', T, 'x_r=\\left(\\frac1N\\sum\\sqrt{|x_i|}\\right)^2', 'A mean that listens mostly to the quiet parts.', c => { let s = 0; for (const v of c.x) s += Math.sqrt(Math.abs(v)); return (s / c.x.length) ** 2; }],
    ['skew', 'Skewness', T, '\\frac{\\frac1N\\sum(x_i-\\bar x)^3}{\\sigma^3}', 'Is one side heavier? Changes with rubs and clipped motion.', c => c.st.skewness],
    ['kurt', 'Kurtosis', T, '\\frac{\\frac1N\\sum(x_i-\\bar x)^4}{\\sigma^4}', 'How spiky the signal is. 3 for pure noise, higher with impacts, back towards 3 when damage is everywhere.', c => c.st.kurtosis],
    ['crest', 'Crest factor', T, 'x_p/x_{rms}', 'Peak against energy. An early sign of impacts.', c => c.st.crest],
    ['shape', 'Shape factor', T, 'x_{rms}/\\overline{|x|}', 'Form of the waveform, free of scale.', c => c.st.shape],
    ['impulse', 'Impulse factor', T, 'x_p/\\overline{|x|}', 'Like the crest factor, a little more sensitive.', c => c.st.impulse],
    ['clear', 'Clearance factor', T, 'x_p/x_r', 'The most sensitive of the peak ratios to early spalls.', c => c.st.clearance],
    ['zcr', 'Zero crossing rate', T, '\\frac{f_s}{N-1}\\sum[x_ix_{i+1}<0]', 'A quick measure of the dominant frequency, in crossings per second.', c => { let k = 0; for (let i = 1; i < c.x.length; i++) if (c.x[i] * c.x[i - 1] < 0) k++; return k * c.fs / (c.x.length - 1); }],
    ['mob', 'Hjorth mobility', T, 'M=\\sqrt{\\operatorname{var}(\\dot x)/\\operatorname{var}(x)}', 'Average speed of change.', c => Math.sqrt(vr(diff(c.x)) / vr(c.x))],
    ['comp', 'Hjorth complexity', T, 'M(\\dot x)/M(x)', 'How far the signal is from a pure sine, for which it is 1.', c => { const a = diff(c.x), b = diff(a); return Math.sqrt(vr(b) / vr(a)) / Math.sqrt(vr(a) / vr(c.x)); }],
    ['fc', 'Frequency centre', F, 'f_c=\\sum p_kf_k', 'Centre of mass of the power spectrum. p is power scaled to sum to 1.', c => c.cent],
    ['rmsf', 'RMS frequency', F, '\\sqrt{\\sum p_kf_k^2}', 'Moves up when high frequencies wake up.', c => Math.hypot(c.cent, c.spread)],
    ['stdf', 'Frequency spread', F, '\\sqrt{\\sum p_k(f_k-f_c)^2}', 'Width of the spectrum around its centre.', c => c.spread],
    ['sk4', 'Spectral kurtosis (shape)', F, '\\frac{\\sum p_k(f_k-f_c)^4}{\\sigma_f^4}', 'Is the energy in a few lines or everywhere? Not the same as the kurtogram.', c => { let s = 0; c.pw.forEach((p, i) => s += p * (c.sp.f[i] - c.cent) ** 4); return s / c.spread ** 4; }],
    ['flat', 'Spectral flatness', F, '\\frac{\\exp(\\frac1K\\sum\\ln P_k)}{\\frac1K\\sum P_k}', '1 for white noise, near 0 for a few pure tones.', c => { let l = 0, s = 0, n = 0; for (let i = 1; i < c.pw.length; i++) { l += Math.log(c.pw[i] + 1e-300); s += c.pw[i]; n++; } return Math.exp(l / n) / (s / n); }],
    ['low', 'Share below 1 kHz', F, '\\sum_{f_k<1\\,kHz}p_k', 'Shaft, gears and structure.', c => c.share(0, 1000)],
    ['high', 'Share above 5 kHz', F, '\\sum_{f_k>5\\,kHz}p_k', 'Impacts, friction and noise.', c => c.share(5000, 1e9)],
    ['se', 'Spectral entropy', E, '-\\frac{\\sum p_k\\ln p_k}{\\ln K}', 'Order or disorder in the spectrum.', c => { let h = 0; for (const p of c.pw) if (p > 0) h -= p * Math.log(p); return h / Math.log(c.pw.length); }],
    ['pe', 'Permutation entropy', E, '-\\frac{\\sum p_\\pi\\ln p_\\pi}{\\ln m!}', 'Disorder of the up and down patterns, here m = 4.', c => D.permutation(c.x, 4, 1).norm],
    ['de', 'Dispersion entropy', E, '-\\frac{\\sum p_v\\ln p_v}{\\ln c^m}', 'Disorder of amplitude patterns, here m = 3 and c = 4.', c => D.dispersion(c.x, 3, 4, 1).norm],
    ['lzc', 'Lempel–Ziv complexity', E, '\\frac{c(N)\\,\\log_2N}{N}', 'How many new patterns appear when the signal is read as 0 and 1 (below or above its median).', c => lz76(c.x)],
    ['ek', 'Envelope kurtosis', V, '\\operatorname{kurt}(|x_b+j\\hat x_b|)', 'Spikiness after filtering to the resonance band.', c => D.stats(c.env).kurtosis],
    ['bpfo', 'Envelope line at BPFO', V, '|E(f_{BPFO})|/\\bar e', 'Direct evidence of an outer race fault.', c => c.line(c.bpfo)],
    ['bpfi', 'Envelope line at BPFI', V, '|E(f_{BPFI})|/\\bar e', 'Direct evidence of an inner race fault.', c => c.line(c.bpfi)],
    ['hio', 'Envelope harmonics of BPFO', V, '\\sum_{h=1}^{3}|E(hf_{BPFO})|/\\bar e', 'Three harmonics together, harder to fool.', c => [1, 2, 3].reduce((s, h) => s + c.line(h * c.bpfo), 0)]
  ].map(([id, name, group, tex, what, fn]) => ({ id, name, group, tex, what, fn }));
  const all = c => LIST.map(f => f.fn(c));
  root.Feat = { lz76, LIST, context, all, index: Object.fromEntries(LIST.map((f, i) => [f.id, i])) }; if (typeof module !== 'undefined') module.exports = root.Feat;
})(typeof window !== 'undefined' ? window : globalThis);
