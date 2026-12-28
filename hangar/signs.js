// Hand signs, distance and eye signs. Only numbers in, actions out; nothing here touches the camera or the page.
import { pose, Smooth } from '../3d/gestures.js';
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0)), mean = l => l.reduce((a, b) => a + b, 0) / l.length;
const LENS = .785;   // picture widths per metre at one metre, for a usual laptop camera that sees 65 degrees
/* metres between hand and camera: a palm is about 9.5 cm from wrist to middle knuckle and 6.8 cm wide, so its size in the picture gives the distance */
export const distance = l => LENS / Math.max(gap(l[0], l[9]) / .095, gap(l[5], l[17]) / .068, 1e-3);

/* pinch, point, two, three, thumb, open, fist or none */
export function sign(l, was) {
  const p = pose(l, was === 'pinch'), up = [8, 12, 16, 20].map(t => gap(l[t], l[0]) > 1.12 * gap(l[t - 2], l[0])), size = gap(l[0], l[9]) || 1e-6;
  if (p === 'pinch' && !up[1]) return p; if (p === 'pinch' && gap(l[4], l[8]) / size < .3) return p;
  if (up[0] && up[1] && !up[2] && !up[3]) return 'two'; if (up[0] && up[1] && up[2] && !up[3]) return 'three';
  if (p === 'fist' && l[5].y - l[4].y > .42 * size && gap(l[4], l[5]) > .45 * size) return 'thumb';
  return p;
}
/* a sign as 63 numbers that do not depend on place, distance or which hand; for signs that you record yourself */
export function shape(l, left) { const s = gap(l[0], l[9]) || 1e-6, f = left ? -1 : 1; return l.flatMap(p => [(p.x - l[0].x) / s * f, (p.y - l[0].y) / s, ((p.z || 0) - (l[0].z || 0)) / s * .5]); }
export const unlike = (a, b) => { let d = 0; for (let i = 0; i < 63; i += 3) d += Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]); return d / 21; };
export const match = (v, own, limit = .2) => { let best = null, m = limit; for (const o of own) { const d = unlike(v, o.v); if (d < m) { m = d; best = o; } } return best; };

export const SIGNS = { open: 'Open hand, held', fist: 'Fist, held', two: 'Two fingers up, held', three: 'Three fingers up, held', thumb: 'Thumb up, held', left: 'Open hand waves left', right: 'Open hand waves right' };
export const HANDS = { open: 'open', fist: 'close', two: 'engine', three: 'holo', thumb: 'fly', left: 'last', right: 'next' };
export const EYES = { shut: 'split', winkL: 'none', winkR: 'none', look: 'turn' };

/* on: rotate(dx,dy), zoom(f), roll(a), aim(x,y)|aim(null), act(name, sign), mode(text), far(metres|null), hold(0…1) */
export class Signs {
  constructor(on, set) { this.on = on; this.set = set; this.h = {}; }     // set: { map, zoom: strength, own: [{id, v}] }
  update(hands, t) {
    const seen = {}, on = this.on, { map, zoom, own } = this.set;
    for (const { id, l, shape: q } of hands) {
      const s = this.h[id] ||= { f: Array.from({ length: 6 }, () => new Smooth()), d: new Smooth(1, .6), p: 'none', want: 'none', since: t, born: t, path: [] }, S = q || l;
      const mine = own?.length && match(shape(S, /^L/.test(id)), own), raw = mine ? 'own:' + mine.id : sign(S, s.p);
      if (raw !== s.want) { s.want = raw; s.since = t; } if (s.want !== s.p && t - s.since > .08) { s.p = s.want; s.last = null; }
      s.x = s.f[0].next((l[4].x + l[8].x) / 2, t); s.y = s.f[1].next((l[4].y + l[8].y) / 2, t); s.ax = s.f[2].next(l[8].x, t); s.ay = s.f[3].next(l[8].y, t); s.cx = s.f[4].next(l[9].x, t); s.cy = s.f[5].next(l[9].y, t); s.ld = s.d.next(Math.log(distance(S)), t); s.path.push([t, l[9].x, s.ld]); while (t - s.path[0][0] > .35) s.path.shift(); seen[id] = s;
    }
    for (const id in this.h) if (!seen[id]) delete this.h[id];
    const all = Object.values(seen), pin = all.filter(s => s.p === 'pinch'), point = all.find(s => s.p === 'point'), one = all.length === 1 ? all[0] : null; let mode = all.length ? 'Hand found' : 'No hand in view';
    on.far?.(all.length ? Math.exp(Math.min(...all.map(s => s.ld))) : null);
    if (pin.length === 2) {
      const [a, b] = pin[0].x < pin[1].x ? pin : [pin[1], pin[0]], now = { g: Math.hypot(b.x - a.x, b.y - a.y), r: Math.atan2(b.y - a.y, b.x - a.x) };
      if (this.two) { on.zoom(now.g / Math.max(this.two.g, .02)); on.roll(now.r - this.two.r); } this.two = now; pin.forEach(s => { s.last = null; s.at = null; }); mode = 'Zooming';
    } else {
      this.two = null; if (pin.length === 1) { const s = pin[0]; if (s.last) on.rotate(s.x - s.last[0], s.y - s.last[1]); s.last = [s.x, s.y]; mode = 'Turning'; } else if (point) mode = 'Pointing';
      /* nearer to the camera: closer view. A fist lets go, so that you can move back and pull again. */
      if (one && zoom && /pinch|open|none/.test(one.p) && t - one.born > .35) { if (one.at == null) one.at = one.ld; const d = one.at - one.ld; if (Math.abs(d) > .025) { on.zoom(Math.exp(d * zoom)); one.at = one.ld; if (Math.abs(d) > .04) mode = d > 0 ? 'Closer' : 'Farther'; } } else if (one) one.at = null;
    }
    if (point && !pin.length) on.aim(point.ax, point.ay); else on.aim(null);
    /* a quick wave of the open hand */
    if (one && one.p === 'open' && t - (this.waved || -9) > 1.1) { const a = one.path[0], b = one.path[one.path.length - 1], dx = b[1] - a[1]; if (Math.abs(dx) > .3 && Math.abs(b[2] - a[2]) < .25) { this.waved = t; this.held = null; const k = dx > 0 ? 'right' : 'left'; if (map[k] && map[k] !== 'none') on.act(map[k], k); } }
    /* a sign held still */
    const p = all.length && !pin.length && all.every(s => s.p === all[0].p) ? all[0].p : null, act = p && (p.startsWith('own:') ? own.find(o => 'own:' + o.id === p)?.act : map[p]);
    if (act && act !== 'none' && t - (this.waved || -9) > .8) {
      const s = all[0]; if (this.held?.p !== p) this.held = { p, t, x: s.cx, y: s.cy, d: s.ld };
      else if (!this.held.done) { const h = this.held; if (Math.hypot(s.cx - h.x, s.cy - h.y) > .07 || Math.abs(s.ld - h.d) > .09) Object.assign(h, { t, x: s.cx, y: s.cy, d: s.ld }); const k = (t - h.t) / .55; on.hold?.(Math.min(1, k)); if (k >= 1) { h.done = true; on.hold?.(0); on.act(act, p); } }
    } else { if (this.held && !this.held.done) on.hold?.(0); this.held = null; }
    on.mode(mode);
  }
}

/* Eye signs from 478 face points in the camera's own picture (not mirrored). on: act(name, sign), look(-1|0|1), head(x, y, metres), eyes(text) */
export class Eyes {
  constructor(on, set) { this.on = on; this.set = set; this.g = new Smooth(1.2, 3); this.hx = new Smooth(.8, 2); this.hy = new Smooth(.8, 2); this.reset(); }
  reset() { this.n = 0; this.base = [0, 0]; this.mid = null; this.side = 0; this.on.look?.(0); }
  update(f, t, ratio = 4 / 3) {
    if (!f) { this.gone ??= t; if (t - this.gone > .8 && this.n !== 0) { this.reset(); this.on.eyes?.('No face in view'); } return; } this.gone = null;
    const P = i => ({ x: f[i].x, y: f[i].y / ratio }), d = (a, b) => Math.hypot(P(a).x - P(b).x, P(a).y - P(b).y), tall = d(10, 152) || 1e-6, wide = [(d(159, 145) + d(158, 153)) / 2 / tall, (d(386, 374) + d(385, 380)) / 2 / tall];   // how open the person's right and left eye are; measured against the face, because the eyes look narrower when the head turns
    const across = (iris, a, b) => (f[iris].x - f[a].x) / (f[b].x - f[a].x), gaze = .5 - mean([across(468, 33, 133), across(473, 362, 263)]), face = Math.abs(f[454].x - f[234].x) || 1e-6, yaw = ((f[454].x + f[234].x) / 2 - f[1].x) / face, w = gaze * 1.1 + yaw * .9;     // plus: towards the right of the screen
    this.n++; const dt = Math.min(.2, t - (this.t || t)); this.t = t; if (this.n <= 20) { this.base = this.base.map((b, i) => Math.max(b, wide[i])); this.mid = this.mid === null ? w : this.mid + (w - this.mid) / this.n; this.on.eyes?.('Look straight ahead'); return; }
    this.base = this.base.map((b, i) => Math.max(wide[i], b - b * .02 * dt)); const o = wide.map((e, i) => e / this.base[i]), shut = o.map((v, i) => v < (this.was?.[i] ? .5 : .36)), calm = Math.abs(yaw - (this.yaw ?? yaw)) < .012 && Math.abs(yaw) < .16; this.yaw = yaw; this.was = shut;
    const iris = d(469, 471); this.on.head?.(this.hx.next(1 - (f[234].x + f[454].x) / 2, t), this.hy.next(f[1].y, t), LENS * .0117 / Math.max(iris, 1e-4));
    const k = shut[0] && shut[1] ? 'shut' : calm && shut[0] && o[1] > .72 ? 'winkR' : calm && shut[1] && o[0] > .72 ? 'winkL' : null, need = k === 'shut' ? .65 : .5;
    if (k !== this.k) { this.k = k; this.kt = t; this.kd = false; } else if (k && !this.kd && t - this.kt > need) { this.kd = true; const a = this.set.map[k]; if (a && a !== 'none') this.on.act(a, k); }
    if (!shut[0] && !shut[1]) { const s = this.g.next(w - this.mid, t); if (Math.abs(s) < .07) this.mid += (w - this.mid) * .15 * dt; const side = Math.abs(s) > (this.side ? .07 : .1) ? Math.sign(s) : 0; if (side !== this.side) { if (side !== this.sw) { this.sw = side; this.st = t; } if (t - this.st > (side ? .3 : .08)) { this.side = side; this.sw = null; } } else this.sw = null; } else this.side = 0;
    this.on.look?.(this.set.map.look === 'turn' ? this.side : 0); this.on.eyes?.(k === 'shut' ? 'Both eyes closed' : k ? 'One eye closed' : this.side ? (this.side > 0 ? 'Looking right' : 'Looking left') : 'Eyes found');
  }
}
