// Turns 21 hand landmarks per hand into: point, pinch, open, fist or none.
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));

export function pose(l, wasPinch) {
  const size = d(l[0], l[9]) || 1e-6;
  const up = [8, 12, 16, 20].map(t => d(l[t], l[0]) > 1.12 * d(l[t - 2], l[0]));     // tip further out than the middle joint
  const gap = d(l[4], l[8]) / size, reach = d(l[8], l[0]) / size, n = up.filter(Boolean).length;
  if (gap < (wasPinch ? 0.5 : 0.3) && reach > 1.05) return 'pinch';
  if (up[0] && !up[1] && !up[2] && !up[3]) return 'point';
  if (n === 4 && gap > 0.6) return 'open';
  if (n === 0) return 'fist';
  return 'none';
}

// One-euro filter: steady when the hand is still, quick when it moves.
export class Smooth {
  constructor(min = 1.4, beta = 6) { this.min = min; this.beta = beta; this.v = null; }
  next(x, t) {
    if (this.v === null || t - this.t > 0.4) { this.v = x; this.dv = 0; this.t = t; return x; }
    const dt = Math.max(t - this.t, 1e-3), a = f => 1 / (1 + 1 / (2 * Math.PI * f * dt));
    this.dv += a(1) * ((x - this.v) / dt - this.dv);
    this.v += a(this.min + this.beta * Math.abs(this.dv)) * (x - this.v);
    this.t = t;
    return this.v;
  }
}

/* Calls back with: rotate(dx,dy), zoom(factor), roll(angle), aim(x,y) or aim(null), open(true|false), mode(text) */
export class Control {
  constructor(on) { this.on = on; this.h = {}; this.held = null; }
  update(hands, t) {                       // hands: [{id, l: mirrored landmarks from 0 to 1, shape: the same in square units}]
    const seen = {};
    for (const { id, l, shape } of hands) {
      const s = this.h[id] || (this.h[id] = { f: [0, 1, 2, 3].map(() => new Smooth()), p: 'none', want: 'none', since: t });
      const raw = pose(shape || l, s.p === 'pinch');
      if (raw !== s.want) { s.want = raw; s.since = t; }
      if (s.want !== s.p && t - s.since > 0.07) { s.p = s.want; s.last = null; }      // ignore one-frame flickers
      s.x = s.f[0].next((l[4].x + l[8].x) / 2, t); s.y = s.f[1].next((l[4].y + l[8].y) / 2, t);
      s.ax = s.f[2].next(l[8].x, t); s.ay = s.f[3].next(l[8].y, t);
      seen[id] = s;
    }
    for (const id in this.h) if (!seen[id]) delete this.h[id];
    const all = Object.values(seen), pin = all.filter(s => s.p === 'pinch'), point = all.find(s => s.p === 'point');
    if (pin.length === 2) {
      const [a, b] = pin[0].x < pin[1].x ? pin : [pin[1], pin[0]];
      const now = { g: Math.hypot(b.x - a.x, b.y - a.y), r: Math.atan2(b.y - a.y, b.x - a.x) };
      if (this.two) { this.on.zoom(now.g / Math.max(this.two.g, 0.02)); this.on.roll(now.r - this.two.r); }
      this.two = now;
      pin.forEach(s => s.last = null);
      this.on.mode('Zooming');
    } else {
      this.two = null;
      if (pin.length === 1) {
        const s = pin[0];
        if (s.last) this.on.rotate(s.x - s.last[0], s.y - s.last[1]);
        s.last = [s.x, s.y];
        this.on.mode('Turning');
      } else this.on.mode(point ? 'Pointing' : all.length ? 'Hand found' : 'No hand in view');
    }
    if (point && !pin.length) this.on.aim(point.ax, point.ay); else this.on.aim(null);
    const still = all.length && !pin.length && all.every(s => s.p === all[0].p) ? all[0].p : null;   // hold to open or close
    if (still === 'open' || still === 'fist') {
      if (this.held?.p !== still) this.held = { p: still, t };
      else if (!this.held.done && t - this.held.t > 0.45) { this.held.done = true; this.on.open(still === 'open'); }
    } else this.held = null;
  }
}
