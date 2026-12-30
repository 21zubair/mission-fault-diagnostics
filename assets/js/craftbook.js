/* Facts and sums for the section "How parts are made" (assets/js/labs/craft.js). The history stands in data/craft.json. Tested in tests/craft.test.js. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.CraftBook = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  /* the axis of time: old centuries are squeezed, the last ones get most of the room */
  const AXIS = [[-3500, 0], [1500, .13], [1800, .29], [1900, .52], [2000, .84], [2030, 1]];
  const at = y => { for (let i = 1; i < AXIS.length; i++) { const [a, p] = AXIS[i - 1], [b, q] = AXIS[i]; if (y <= b) return p + (y - a) / (b - a) * (q - p); } return 1; };
  const year = x => { for (let i = 1; i < AXIS.length; i++) { const [a, p] = AXIS[i - 1], [b, q] = AXIS[i]; if (x <= q) return Math.round(a + (x - p) / (q - p) * (b - a)); } return 2030; };
  const says = y => y < 0 ? -y + ' BC' : String(y);
  const PAGE = ['bearings', 'gears', 'shafts', 'drives', 'blades', 'motors'];

  /* what an error of the workshop looks like later. fr = speed of the shaft in Hz, s = size of the error from 0 to 1. Lines: [frequency, height, name, belongs to the error?] */
  const SIGN = {
    pitch: ['Gear: teeth not evenly spaced', 40, (f, s) => [[40 * f, 1, 'tooth frequency 40×', 0], [80 * f, .45, '', 0], ...[-3, -2, -1, 1, 2, 3].map(k => [(40 + k) * f, .75 * s / Math.abs(k), k === 1 ? 'side lines, 1× apart' : '', 1]), ...[-2, -1, 1, 2].map(k => [(80 + k) * f, .35 * s / Math.abs(k), '', 1])], 90, 'Hobbing or grinding with the wheel not in the middle. The tooth force then swells once per turn: lines at 40×, plus and minus 1×, 2×.'],
    ghost: ['Gear: ghost line of the cutting machine', 40, (f, s) => [[40 * f, 1, 'tooth frequency 40×', 0], [80 * f, .4, '', 0], [120 * f, .2 + .02, '', 0], [111 * f, .85 * s, 'ghost line 111×', 1]], 130, 'The table of the cutting machine was driven by a worn wheel with 111 teeth. It left 111 tiny waves on the gear. They sing at 111×, a number that fits no tooth of your gearbox. A ghost line hardly grows with load and gets weaker as the teeth wear.'],
    wave: ['Bearing: waves on the outer ring', 9, (f, s) => [[f, .35, '1×', 0], ...[1, 2, 3].map(k => [k * 9 * .4 * f, s * [.35, .9, .3][k - 1], ['', 'waves 7.2×', ''][k - 1], 1])], 16, 'Grinding chatter left 17 waves on the raceway. Nine balls feel them together: line at 2 · 9 · 0.4 = 7.2×. It hums from the first day, but nothing is broken.'],
    hollow: ['Casting: a shrink hole on one side', 1, (f, s) => [[f, .06 + .94 * s, 'unbalance 1×', 1], [2 * f, .08, '', 0]], 6, 'One side is lighter. The force grows with the square of the speed: twice as fast, four times the force. Only one line, at 1×.'],
    bent: ['Shaft: bent by hardening', 1, (f, s) => [[f, .1 + .9 * s, '1×', 1], [2 * f, .05 + .55 * s, '2×', 1], [3 * f, .05 + .1 * s, '', 0]], 6, 'Quenched faster on one side, not made straight again. Lines at 1× and 2×, strong along the shaft. The two ends move against each other.'],
    blade: ['Fan: one of seven blades set wrong', 7, (f, s) => [[7 * f, 1, 'blade frequency 7×', 0], [14 * f, .4, '', 0], [f, .1 + .6 * s, '1×', 1], [6 * f, .4 * s, '', 1], [8 * f, .4 * s, 'side lines', 1], [13 * f, .15 * s, '', 1], [15 * f, .15 * s, '', 1]], 18, 'The balance is perfect and still it shakes at 1×, because one blade pulls more air than the others. Weights do not help. The blade must be turned to the right angle.'],
    burn: ['Bearing: grinding burn on the inner ring', 5.4, (f, s) => { const g = Math.max(0, (s - .45) / .55); return [[f, .3, '1×', 0], ...[1, 2, 3].map(k => [k * 5.4 * f, g * [.9, .55, .3][k - 1], k === 1 && g > .1 ? 'inner ring 5.4×' : '', 1]), ...[1, 2].flatMap(k => [-1, 1].map(q => [(k * 5.4 + q) * f, g * .35 / k, '', 1]))]; }, 20, 'Here the slider is the time in service. The soft spot is silent for a long time. Then it breaks out, far too early, and the lines of the inner ring appear.']
  };
  const spectrum = (k, rpm, s, n = 1400) => { const f = rpm / 60, [, , lines, top] = SIGN[k], fmax = top * f, L = lines(f, s).filter(l => l[0] < fmax), w = fmax / 420, xs = Array.from({ length: n }, (_, i) => i / (n - 1) * fmax); let q = 7; const rnd = () => (q = q * 16807 % 2147483647) / 2147483647; const ys = xs.map(x => .012 + .02 * rnd() + L.reduce((a, l) => a + l[1] * Math.exp(-(((x - l[0]) / w) ** 2)), 0)); return { f, fmax, L, xs, ys }; };

  /* sums used on the pages */
  const sums = {
    hobMinutes: (z, way, feed, rpm, starts = 1) => z * way / (feed * rpm * starts),
    balance: (G, rpm, kg, mm) => { const e = G / (rpm * 2 * Math.PI / 60) * 1000, U = e * kg; return { e, U, grams: U / mm }; }, // e in µm, U in g·mm
    crystal: (mm, rate) => mm / rate,
    infusion: (porosity, visc, L, K, dp) => porosity * visc * L * L / (2 * K * dp),
    earth: (error, diameter) => error / diameter * 12742000,
    sheet: (a, b) => (b / a) ** 2
  };
  return { AXIS, at, year, says, PAGE, SIGN, spectrum, sums };
});
