// What can be said, and what it does. Also the small sound tools: finding a word in the microphone signal, and comparing it with words that you taught it.
export const SAY = {
  open: ['open', 'open it', 'take apart'], close: ['close', 'close it', 'put together'], start: ['start engine', 'start the engine'], stop: ['stop', 'stop engine'],
  faster: ['faster'], slower: ['slower'], fly: ['fly', 'land'], spin: ['turn around'], nearer: ['zoom in', 'closer'], farther: ['zoom out', 'go back'],
  next: ['next machine'], last: ['last machine'], holo: ['hologram'], blue: ['blueprint'], loud: ['sound on'], quiet: ['sound off'], names: ['show the names'], nonames: ['hide the names'], reset: ['reset'] };
export const TALK = 'the a and is it to of in i we you he she they that this what how are was not on for with have at be your my please after time now will would can could about there here very good well nice today again book call brother hello weather table three yes no okay so then see look one two people thing know think because when where from by her him his our if but all some more day going come say said make has had work months evening morning fails bearing engine'.split(' ');
const flat = Object.entries(SAY).flatMap(([a, l]) => l.map(w => [w, a]));
export const actionOf = w => flat.find(([t]) => t === w)?.[1] || null;
export const PHRASES = flat.map(([w]) => w);
/* two grammars as steps from state to state: one phrase out of the list, and ordinary talk. The sound is heard with both, and the better one wins. */
export const NETS = (() => { const T = []; let n = 2; for (const p of PHRASES) { const w = p.split(' '); w.forEach((x, i) => { const from = i ? n - 1 : 0, last = i === w.length - 1; T.push({ from, to: last ? 1 : n, word: x, logp: 0 }); if (!last) n++; }); } const L = [...new Set(TALK)].flatMap(w => [[0, 1], [1, 1]].map(([from, to]) => ({ from, to, word: w, logp: 0 }))); return [{ start: 0, end: 1, numStates: n, transitions: T }, { start: 0, end: 1, numStates: 2, transitions: L }]; })();
export const WORDS = [...new Set([...PHRASES.flatMap(p => p.split(' ')), ...TALK])].sort();

export const FS = 16000, HOP = 160, WIN = 400;
/* cuts single utterances out of a running signal; push() takes 10 ms pieces (Float32, 16 kHz) and calls back with one utterance */
export class Cutter {
  constructor(on, { quiet = .35, least = .16, most = 3.2 } = {}) { Object.assign(this, { on, quiet, least, most }); this.pre = []; this.floor = .004; this.level = 0; this.buf = null; }
  push(x) {
    let e = 0; for (const v of x) e += v * v; e = Math.sqrt(e / x.length); this.level = Math.max(e, this.level * .9);
    const loud = e > Math.max(.006, this.floor * 3.2); this.floor += (e < this.floor ? .1 : loud ? .0004 : .02) * (e - this.floor);
    if (!this.buf) { this.pre.push(x); if (this.pre.length > 25) this.pre.shift(); this.run = loud ? (this.run || 0) + 1 : 0; if (this.run >= 3) { this.buf = this.pre; this.pre = []; this.said = 3; this.still = 0; } return; }
    this.buf.push(x); if (loud) { this.said++; this.still = 0; } else this.still++;
    if (this.still * HOP / FS >= this.quiet || this.buf.length * HOP / FS > this.most) { const b = this.buf, said = this.said * HOP / FS; this.buf = null; this.run = 0; if (said >= this.least && b.length * HOP / FS <= this.most) this.on(join(b), said); }
  }
}
export const join = l => { const o = new Float32Array(l.reduce((n, a) => n + a.length, 0)); let i = 0; for (const a of l) { o.set(a, i); i += a.length; } return o; };

/* mel cepstrum, 12 numbers for every 10 ms, mean taken away */
const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1), N = 512, BANDS = 24; let BANK;
function bank() { if (BANK) return BANK; const a = mel(120), b = mel(6800), p = Array.from({ length: BANDS + 2 }, (_, i) => hz(a + (b - a) * i / (BANDS + 1)) / FS * N); return BANK = Array.from({ length: BANDS }, (_, k) => { const w = []; for (let i = Math.ceil(p[k]); i < p[k + 2]; i++) w.push([i, i < p[k + 1] ? (i - p[k]) / (p[k + 1] - p[k]) : (p[k + 2] - i) / (p[k + 2] - p[k + 1])]); return w; }); }
function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; } } for (let l = 2; l <= n; l <<= 1) { const a = -2 * Math.PI / l; for (let i = 0; i < n; i += l) for (let k = 0; k < l / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k, q = p + l / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } } }
export function cepstrum(x) {
  let mx = 0; for (let i = 0; i + HOP <= x.length; i += HOP) { let e = 0; for (let k = 0; k < HOP; k++) e += x[i + k] ** 2; mx = Math.max(mx, e); } let a = 0, b = x.length; const e = i => { let s = 0; for (let k = 0; k < HOP; k++) s += (x[i + k] || 0) ** 2; return s; };   // trim the silence, so that words line up
  while (a + HOP < b && e(a) < mx * .004) a += HOP; while (b - HOP > a && e(b - HOP) < mx * .004) b -= HOP;
  const F = [], B = bank(); for (let i = a; i + WIN <= b; i += HOP) { const re = new Float64Array(N), im = new Float64Array(N); for (let k = 0; k < WIN; k++) re[k] = (x[i + k] - .97 * (x[i + k - 1] || 0)) * (.54 - .46 * Math.cos(2 * Math.PI * k / (WIN - 1))); fft(re, im); const m = B.map(w => Math.log(1e-9 + w.reduce((s, [j, g]) => s + g * (re[j] ** 2 + im[j] ** 2), 0))), c = new Float32Array(12); for (let q = 1; q <= 12; q++) { let s = 0; for (let k = 0; k < BANDS; k++) s += m[k] * Math.cos(Math.PI * q * (k + .5) / BANDS); c[q - 1] = s * (1 + 11 * Math.sin(Math.PI * q / 22)) / 40; } F.push(c); }
  const mean = new Float32Array(12); for (const c of F) c.forEach((v, i) => mean[i] += v / F.length); for (const c of F) for (let i = 0; i < 12; i++) c[i] -= mean[i]; return F;
}
/* how different two words are: the smallest mean distance over all ways of stretching time */
export function warp(A, B) { const n = A.length, m = B.length; if (n < 8 || m < 8 || n > 2.2 * m || m > 2.2 * n) return 99; let P = new Float64Array(m + 1).fill(1e9), Q = new Float64Array(m + 1); P[0] = 0; for (let i = 1; i <= n; i++) { Q.fill(1e9); const c = i * m / n, w = Math.max(8, .28 * m); for (let j = Math.max(1, Math.floor(c - w)); j <= Math.min(m, Math.ceil(c + w)); j++) { let d = 0; const a = A[i - 1], b = B[j - 1]; for (let k = 0; k < 12; k++) d += (a[k] - b[k]) ** 2; d = Math.sqrt(d); Q[j] = Math.min(P[j - 1] + 2 * d, P[j] + d, Q[j - 1] + d); } [P, Q] = [Q, P]; } return P[m] / (n + m); }
/* taught: [{ act, F: [cepstrum, …] }]; the nearest taught word wins when it is near enough and clearly nearer than the next one */
export function nearest(F, taught, limit = 1) { const L = taught.map(t => ({ t, d: Math.min(...t.F.map(f => warp(F, f))) })).sort((a, b) => a.d - b.d); if (!L.length || L[0].d > limit * (L[0].t.r || 1)) return null; const o = L.find(q => q.t.act !== L[0].t.act); return o && o.d < L[0].d * 1.08 ? null : { act: L[0].t.act, d: L[0].d }; }
