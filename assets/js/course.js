/* Course calculations and exercises with fresh numbers. Works in the browser (window.Course) and in Node, so it can be tested. */
(function (root) {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, G = 9.80665;
  const calc = {
    alias: (f, fs) => Math.abs(f - fs * Math.round(f / fs)),
    fftRate: (fmax, k = 2.56) => k * fmax,
    hannTime: df => 2 / df,
    velocity: (d, f) => TAU * f * d, // m, Hz -> m/s
    accel: (d, f) => (TAU * f) ** 2 * d, // m, Hz -> m/s2
    lsb: (range, bits) => 2 * range / 2 ** bits, // range is +-V
    snr: bits => 20 * Math.log10(2 ** bits) + 10 * Math.log10(1.5), // full-scale sine
    resonance: (k, m) => Math.sqrt(k / m) / TAU, // N/m, kg
    gain: (f, fr, z = 0) => 1 / Math.hypot(1 - (f / fr) ** 2, 2 * z * f / fr),
    encoder: (rpm, n) => rpm / 60 * n,
    doppler: (v, nm) => 2 * v / (nm * 1e-9),
    shaftStress: (T, d) => 16 * T / (PI * d ** 3),
    bridge: (vex, gf, strain, arms = 1) => vex * gf * strain * arms / 4,
    spl: p => 20 * Math.log10(p / 20e-6)
  };
  const pick = (r, a) => a[Math.floor(r() * a.length) % a.length], f = (v, n = 3) => { const s = Math.abs(v) >= 1e6 || (v && Math.abs(v) < 1e-3) ? v.toExponential(n - 1) : (+v.toPrecision(n)).toLocaleString('en', { maximumFractionDigits: 8 }); return s.replace(/e([+-]\d+)/, ' × 10^$1').replace('^+', '^').replace(/\^(-?\d+)/, '<sup>$1</sup>'); };
  /* each problem: title, make(r) -> { q, a, unit, steps, link } */
  const SETS = {
    measure: [
      ['Choose the sampling rate', r => { const x = pick(r, [2000, 4000, 5000, 8000, 10000, 20000]); return { q: `You want to analyse vibration up to ${f(x)} Hz. Analysers use 2.56 samples per period of the highest frequency, because real filters are not perfect. Which sampling rate do you need?`, a: calc.fftRate(x), unit: 'Hz', steps: [`Theory asks for more than 2 × ${f(x)} = ${f(2 * x)} Hz.`, `With a real filter: f<sub>s</sub> = 2.56 × ${f(x)} = <b>${f(2.56 * x, 5)} Hz</b>.`], link: 'measure-acquisition' }; }],
      ['Find the false line', r => { const fs = pick(r, [1000, 2000, 5000]), x = fs * pick(r, [.62, .7, .85, 1.1, 1.24, 1.3]); return { q: `A tone of ${f(x, 4)} Hz is sampled at ${f(fs)} Hz without a filter. At which frequency does it appear in the spectrum?`, a: calc.alias(x, fs), unit: 'Hz', steps: [`The nearest multiple of f<sub>s</sub> is ${Math.round(x / fs)} × ${f(fs)} = ${f(Math.round(x / fs) * fs, 5)} Hz.`, `The distance to it is |${f(x, 5)} − ${f(Math.round(x / fs) * fs, 5)}| = <b>${f(calc.alias(x, fs), 5)} Hz</b>.`], link: 'measure-acquisition' }; }],
      ['How long must you record?', r => { const d = pick(r, [.5, 1, 2, 4, 5]), fs = pick(r, [5120, 12800, 25600]); return { q: `Two lines in a spectrum lie ${d} Hz apart. You use a Hann window, which makes each line about two steps wide, and sample at ${f(fs, 5)} Hz. How many samples do you need at least?`, a: calc.hannTime(d) * fs, unit: 'samples', steps: [`Time needed: T = 2 / ${d} = ${f(2 / d)} s.`, `Samples: N = T × f<sub>s</sub> = ${f(2 / d)} × ${f(fs, 5)} = <b>${f(2 / d * fs, 6)}</b>.`], link: 'measure-acquisition' }; }],
      ['From movement to acceleration', r => { const d = pick(r, [1, 2, 5, 10, 20]), x = pick(r, [10, 25, 50, 100, 500, 1000]); return { q: `A housing moves ${d} µm to each side at ${f(x)} Hz. What is the peak acceleration?`, a: calc.accel(d * 1e-6, x), unit: 'm/s²', steps: [`ω = 2π × ${f(x)} = ${f(TAU * x, 4)} rad/s.`, `a = ω² × d = ${f((TAU * x) ** 2, 4)} × ${d} × 10<sup>-6</sup> m = <b>${f(calc.accel(d * 1e-6, x))} m/s²</b>.`, 'Twice the frequency gives four times the acceleration. This is why accelerometers hear bearings and gears so well.'], link: 'measure-contact' }; }],
      ['Voltage of an accelerometer', r => { const s = pick(r, [10, 50, 100, 500]), g = pick(r, [.02, .05, .2, .5, 1.5]); return { q: `An accelerometer has a sensitivity of ${s} mV/g. The vibration has a peak of ${f(g * G)} m/s². Which peak voltage does it give?`, a: g * s, unit: 'mV', steps: [`In units of g: ${f(g * G)} / 9.807 = ${f(g)} g.`, `Voltage: ${f(g)} × ${s} = <b>${f(g * s)} mV</b>.`], link: 'measure-contact' }; }],
      ['The smallest step of a converter', r => { const b = pick(r, [8, 12, 16]), v = pick(r, [1, 5, 10]); return { q: `A converter has ${b} bits and a range of ±${v} V. How large is one step?`, a: calc.lsb(v, b) * 1000, unit: 'mV', steps: [`Number of steps: 2<sup>${b}</sup> = ${f(2 ** b, 6)}.`, `One step: ${2 * v} V / ${f(2 ** b, 6)} = <b>${f(calc.lsb(v, b) * 1000)} mV</b>. Smaller vibration disappears.`], link: 'measure-acquisition' }; }],
      ['Resonance of a mounted sensor', r => { const m = pick(r, [10, 25, 50, 90]), k = pick(r, [2e6, 1e7, 5e7, 2e8]); return { q: `A sensor of ${m} g sits on a mount with a stiffness of ${f(k)} N/m. At which frequency does it resonate?`, a: calc.resonance(k, m / 1000), unit: 'Hz', steps: [`k / m = ${f(k)} / ${m / 1000} = ${f(k / (m / 1000))} 1/s².`, `f<sub>r</sub> = √(k / m) / 2π = <b>${f(calc.resonance(k, m / 1000))} Hz</b>. Use the sensor up to about a third of this.`], link: 'measure-mounting' }; }],
      ['How wrong is the reading?', r => { const fr = pick(r, [3000, 6000, 12000, 25000]), q = pick(r, [.1, .2, .3, .4, .5]); return { q: `A mounted sensor resonates at ${f(fr)} Hz. By how many percent does it read too high at ${f(fr * q)} Hz? Neglect damping.`, a: (calc.gain(q, 1) - 1) * 100, unit: '%', steps: [`f / f<sub>r</sub> = ${q}.`, `Amplification: 1 / (1 − ${q}²) = ${f(calc.gain(q, 1), 4)}.`, `Error: <b>${f((calc.gain(q, 1) - 1) * 100)} %</b>.`], link: 'measure-mounting' }; }],
      ['Read a proximity probe', r => { const s = 7.87, v = pick(r, [40, 80, 160, 240, 400]); return { q: `An eddy current probe gives ${s} V per mm. The voltage swings by ${v} mV from peak to peak. How far does the shaft move from peak to peak?`, a: v / s, unit: 'µm', steps: [`${s} V/mm is the same as ${s} mV/µm.`, `Movement: ${v} / ${s} = <b>${f(v / s)} µm</b>.`], link: 'measure-contact' }; }],
      ['Pulses of an encoder', r => { const n = pick(r, [60, 360, 1024, 2048]), w = pick(r, [300, 900, 1500, 3000]); return { q: `An encoder gives ${f(n, 4)} pulses per turn. The shaft turns at ${f(w, 4)} rpm. Which pulse frequency must the counter handle?`, a: calc.encoder(w, n), unit: 'Hz', steps: [`Turns per second: ${f(w, 4)} / 60 = ${f(w / 60)}.`, `Pulses per second: ${f(w / 60)} × ${f(n, 4)} = <b>${f(calc.encoder(w, n), 5)} Hz</b>.`], link: 'measure-contact' }; }],
      ['Laser and moving surface', r => { const v = pick(r, [.5, 1, 2, 5, 10]); return { q: `A laser vibrometer uses red light of 632.8 nm. The surface moves towards it at ${v} mm/s. By how much does the frequency of the light change?`, a: calc.doppler(v / 1000, 632.8) / 1000, unit: 'kHz', steps: [`Light travels to the surface and back, so Δf = 2v / λ.`, `Δf = 2 × ${v / 1000} / (632.8 × 10<sup>-9</sup>) = ${f(calc.doppler(v / 1000, 632.8), 4)} Hz = <b>${f(calc.doppler(v / 1000, 632.8) / 1000)} kHz</b>.`], link: 'measure-contact' }; }],
      ['Torque and shear stress', r => { const T = pick(r, [50, 100, 500, 1000]), d = pick(r, [30, 40, 50, 80]); return { q: `A solid shaft of ${d} mm diameter carries a torque of ${f(T)} N·m. How large is the shear stress at its surface, where a strain gauge would sit?`, a: calc.shaftStress(T, d / 1000) / 1e6, unit: 'MPa', steps: [`τ = 16 T / (π d³), with d = ${d / 1000} m.`, `τ = 16 × ${f(T)} / (π × ${f((d / 1000) ** 3)}) = <b>${f(calc.shaftStress(T, d / 1000) / 1e6)} MPa</b>.`], link: 'measure-contact' }; }]
    ]
  };
  const check = (text, a) => { const v = parseFloat(String(text).trim().replace(/\s/g, '').replace(/^(-?\d{1,3}(,\d{3})+)(?=\.|$|e)/i, m => m.replace(/,/g, '')).replace(',', '.')); return Number.isFinite(v) ? { v, ok: Math.abs(v - a) <= Math.abs(a) * .02 + 1e-12, power: v && a && Math.abs(Math.log10(Math.abs(v / a)) - Math.round(Math.log10(Math.abs(v / a)))) < .009 ? Math.round(Math.log10(Math.abs(v / a))) : 0 } : null; };
  root.Course = { calc, SETS, check, fmt: f };
  if (typeof module !== 'undefined') module.exports = root.Course;
})(typeof window !== 'undefined' ? window : globalThis);
