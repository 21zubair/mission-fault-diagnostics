// Motion and signals of the 3D models. Pure functions, no drawing, so tests can check them.
// Angles in radians, counter-clockwise, time in seconds. A "hit" happens when phase(t) passes a whole number.
export const TAU = Math.PI * 2;
const lin = (rate, at0) => ({ rate, phase: t => rate * t + at0 });

/* ---------- ball bearing, outer ring fixed ---------- */
export const BEARING = { n: 9, ratio: 0.2, fr: 29.95 };
export function bearing({ n, ratio, fr } = BEARING) {
  const ftf = fr / 2 * (1 - ratio), bpfo = n * ftf, bpfi = n * (fr - ftf), bsf = fr / (2 * ratio) * (1 - ratio * ratio);
  const outerAt = -Math.PI / 2, innerAt = 0;                       // where the pits sit: bottom of the outer race, shaft angle 0
  return { fr, ftf, bpfo, bpfi, bsf, n, outerAt, innerAt,
    shaft: t => TAU * fr * t, cage: t => TAU * ftf * t, ball: t => -TAU * bsf * t,          // ball turn is seen from the cage
    hits: { outer: lin(bpfo, -n * outerAt / TAU), inner: lin(bpfi, n * innerAt / TAU), ball: lin(2 * bsf, 0), cage: lin(ftf, 0.25) },
    load: { outer: () => 1, inner: t => Math.max(.05, Math.cos(TAU * fr * t + innerAt + Math.PI / 2)) ** 1.2, ball: t => .55 + .45 * Math.cos(TAU * ftf * t + Math.PI / 2), cage: () => .9 } };
}

/* ---------- gears: angle of the driven gear so that its teeth fit the gaps ---------- */
export const mate = (a, zA, zB, dir) => dir + Math.PI - Math.PI / zB + (dir - a) * zA / zB;   // a: tooth 0 of gear A, dir: direction from A to B
export const GEAR = { z1: 20, z2: 41, fr: 20 };
export function gearPair({ z1, z2, fr } = GEAR) {
  const a = t => TAU * fr * t;
  return { z1, z2, fr, fm: z1 * fr, f2: z1 * fr / z2, pinion: a, wheel: t => mate(a(t), z1, z2, 0), hits: { crack: lin(fr, 0), broken: lin(fr, 0) }, load: { crack: () => 1, broken: () => 1 } };
}

/* ---------- planetary stage, ring fixed, sun drives ---------- */
export const PLANETARY = { zs: 18, zp: 24, zr: 66, np: 3, fs: 20 };
export function planetary({ zs, zp, zr, np, fs } = PLANETARY) {
  const fc = fs * zs / (zs + zr), fm = zr * fc, sun = t => TAU * fs * t, carrier = t => TAU * fc * t;
  const at = j => TAU * j / np, planet = (t, j) => mate(sun(t) - carrier(t), zs, zp, at(j));       // seen from the carrier
  const v = (at(0) - planet(0, 0)) * zp / TAU, ringAt = at(0) - (.5 + v) * TAU / zr;                 // tooth 0 of the ring
  const near = Math.round((Math.PI / 2 - ringAt) / TAU * zr), ringTooth = ringAt + near * TAU / zr;  // the ring tooth closest to the top, below the sensor
  const y0 = (planet(0, 0) - at(0)) / TAU;                                                           // planet tooth 0 against the outward direction
  return { zs, zp, zr, np, fs, fc, fm, fp: fm / zp, sun, carrier, planet, at, ringAt, near, ringTooth,
    hits: { sun: lin(np * (fs - fc), 0), planet: lin(fm / zp, -y0), ring: lin(np * fc, -np * ringTooth / TAU) },
    load: { sun: t => .55 + .45 * Math.cos(at(Math.round(np * (fs - fc) * t)) + carrier(t) - Math.PI / 2), planet: t => .55 + .45 * Math.cos(carrier(t) - Math.PI / 2), ring: () => 1 } };
}

/* ---------- wind turbine drivetrain ---------- */
export const TRAIN = { rotor: 0.25, zs: 18, zp: 24, zr: 66, z1: 69, z2: 15, z3: 69, z4: 15 };
export function train(k = TRAIN) {
  const low = k.rotor, sun = low * (1 + k.zr / k.zs), mid = sun * k.z1 / k.z2, high = mid * k.z3 / k.z4;
  return { ...k, low, sun, mid, high };
}

/* ---------- vibration ---------- */
const noise = i => { let h = Math.imul(i ^ 0x9E3779B9, 0x85EBCA6B); h ^= h >>> 13; h = Math.imul(h, 0xC2B2AE35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
export const gauss = i => Math.sqrt(-2 * Math.log(1 - noise(2 * i))) * Math.cos(TAU * noise(2 * i + 1));
/* Each hit rings the housing at `res` hertz and dies away. */
export function ringing(hit, load, t, res, damp) {
  if (!hit) return 0;
  let x = 0;
  for (let k = Math.floor(hit.phase(t)); ; k--) {
    const at = (k - hit.phase(0)) / hit.rate, d = t - at;
    if (d * damp > 7) return x;
    x += load(at) * Math.exp(-damp * d) * Math.sin(TAU * res * d);
  }
}
const cos = (f, t, p = 0) => Math.cos(TAU * f * t + p);
export const SIGNALS = {
  bearing: { fs: 12000, win: .1, band: [2200, 4200], top: 500, n: 16384,
    at: (k, fault, i) => { const t = i / 12000; return .12 * cos(k.fr, t) + .05 * cos(2 * k.fr, t, 1) + ringing(k.hits[fault], k.load[fault], t, 3200, 900) + .13 * gauss(i); },
    rate: (k, f) => ({ outer: [k.bpfo, 'BPFO'], inner: [k.bpfi, 'BPFI'], ball: [2 * k.bsf, '2 × BSF'], cage: [k.ftf, 'FTF'] })[f] },
  gears: { fs: 12800, win: .15, band: null, top: 1600, n: 16384,
    at: (k, fault, i) => { const t = i / 12800, r = (k.fr * t) % 1, d = Math.min(r, 1 - r) * k.z1, b = fault === 'crack' ? Math.exp(-d * d / .9) : 0, w = fault === 'pitting' ? 1 : 0, m = TAU * k.fm * t, p = .7 * b;
      return (1 + .06 * cos(k.fr, t) - .55 * b) * (.55 * Math.cos(m + p) + (.18 + .4 * w) * Math.cos(2 * m + 2 * p + .4) + (.08 + .28 * w) * Math.cos(3 * m + 3 * p + 1.1)) + (fault === 'broken' ? 1.3 * ringing(k.hits.broken, k.load.broken, t, 1150, 420) : 0) + (.1 + .12 * w) * gauss(i); },
    rate: (k, f) => f === 'pitting' ? [k.fm, 'mesh'] : k.hits[f] && [k.fr, 'pinion turn'] },
  planetary: { fs: 8192, win: .36, band: [1700, 3500], top: 160, n: 32768,
    at: (k, fault, i) => { const t = i / 8192; return (1 + .35 * cos(k.np * k.fc, t)) * (.3 * cos(k.fm, t) + .12 * cos(2 * k.fm, t, .6)) + ringing(k.hits[fault], k.load[fault], t, 2600, 700) + .1 * gauss(i); },
    rate: (k, f) => ({ sun: [3 * k.fm / k.zs, 'sun fault'], planet: [k.fm / k.zp, 'planet fault'], ring: [3 * k.fm / k.zr, 'ring fault'] })[f] } };
