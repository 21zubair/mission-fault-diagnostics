// The sound of a running machine, built live from its turning parts: blades passing, teeth meeting, cylinders firing, magnets pulling, air rushing.
// Everything is computed, nothing is a recording. voices() is plain numbers, so that it can be tested; Engine plays them.
const JET = new Set(['airliner', 'fighter', 'wing', 'cargo', 'bizjet', 'sst', 'missile', 'rocket', 'openfan']), SPACE = new Set(['satellite', 'station', 'rover', 'spacearm']), G = .22;
export const inSpace = id => SPACE.has(id);
/* the most audible frequency of a part at full speed, and what makes it */
export function tone(p) { if (p.pace) return [p.hz, p.does || 'no sound']; const r = p.rpm / 60; return { blade: [r * p.n, 'blades pass'], impeller: [r * p.n, p.icon === 'piston' ? 'pistons push' : 'vanes pass'], gear: [r * p.n, 'teeth meet'], piston: [r * p.n / 2, 'cylinders fire'], motor: [r * p.n, 'magnet poles pass'], bearing: [r * p.n / 2 * (1 - G), 'balls roll over one spot'], journal: [r, 'the shaft turns'], couple: [r, 'the shaft turns'], rotor: [r, 'it turns'] }[p.type]; }
/* a list of { part, k, f, g, … }: k 'hum' (pure tones), 'beat' (rushing air that swells f times a second), 'rush' (steady air), 'fire' (explosions) */
export function voices(parts, id) {
  const V = [], quiet = f => f < 5000 ? 1 : f < 15000 ? (5000 / f) ** 2 : 0, add = (p, k, f, g, o = {}) => { if (g > 0 && f > .4) V.push({ part: p.id, k, f, g, ...o }); }, jet = JET.has(id);
  for (const p of parts) {
    const [f] = tone(p), r = p.rpm / 60;
    switch (p.type) {
      case 'blade': if (f < 45) { add(p, 'beat', f, .55, { lo: 90, hi: 420 }); if (f > 6) add(p, 'hum', f, .3, { h: [1, .8, .55, .4, .28, .2, .12, .08] }); } else if (f < 700) { add(p, 'hum', f, p.id === 'rotor' || /prop|push|front|rear|tail/.test(p.id) ? .34 : .12, { h: [1, .62, .42, .3, .2, .14, .1, .07, .05], wide: id === 'quad' ? 14 : id === 'evtol' ? 9 : 5 }); add(p, 'beat', f, .1, { lo: 300, hi: 1500 }); } else if (quiet(f)) add(p, 'hum', f, (jet && p.id === 'fan' ? .1 : .035) * quiet(f), { h: [1, .3], wide: 3 }); if (jet && p.id === 'fan') add(p, 'hum', r, .1, { h: [.2, .3, .5, .6, .7, .8, .9, 1, .9, .8, .7, .6, .5, .4, .3, .2], hard: 2 }); break;
      case 'impeller': add(p, 'hum', f, quiet(f) * .1, { h: [1, .4, .15] }); add(p, 'rush', 900, .1); break;
      case 'gear': add(p, 'hum', f, quiet(f) * (f < 20 ? 0 : .07), { h: [1, .35, .12], side: r }); break;
      case 'piston': add(p, 'fire', f, .6, { n: p.n, turn: r / 2 }); break;
      case 'motor': add(p, 'hum', Math.min(f, 2 * f), quiet(f) * (f > 30 ? .1 : 0), { h: [1, .45, .2, .1] }); if (/^(motor|pump|blower|conveyor|compressor|steam|gas|nuclear|wind|floating|tidal|hydro|directdrive)$/.test(id)) add(p, 'hum', 100, .1, { h: [1, .5, .3, .12], still: true }); break;
      /* machines that do not live from turning: a hum that does not follow the load, flowing liquid, single clicks */
      case 'hum': add(p, 'hum', f, .12 * quiet(f), { h: [1, .5, .28, .12], still: true }); break;
      case 'flow': add(p, f > 1 ? 'beat' : 'rush', f > 1 ? f : 620, .1, { lo: 180, hi: 900 }); break;
      case 'click': if (f > .5) add(p, 'beat', f, .12, { lo: 700, hi: 2600 }); break;
      case 'quiet': break;
      case 'bearing': add(p, 'rush', 3200, .012); break;
      case 'journal': case 'couple': case 'rotor': if (r > 18) add(p, 'hum', r, r > 400 ? .03 : .09, { h: [1, .4, .18, .08] }); else if (r > .8) add(p, 'beat', r, .05, { lo: 150, hi: 700 }); break;
    }
  }
  if (jet) V.push({ part: 'jet', k: 'rush', f: id === 'rocket' ? 180 : 420, g: id === 'rocket' ? 1.1 : .75, hard: 3 });
  if (!V.length) V.push({ part: parts[0].id, k: 'rush', f: 500, g: .08 });
  return V;
}
/* what a damaged part adds */
export function fault(p) { const [f] = tone(p), r = p.rpm / 60; return { hum: { k: 'swell', f: 3, g: .8 }, flow: { k: 'crackle', f: 1900, g: .4 }, click: { k: 'click', f: 2.2, tone: 900, g: .5 }, quiet: { k: 'crackle', f: 5200, g: .22 }, bearing: { k: 'click', f, tone: 2900, g: .5 }, gear: { k: 'click', f: r, tone: Math.min(4000, Math.max(300, f)), g: .55 }, piston: { k: 'limp', f: r / 2, g: .8 }, motor: { k: 'swell', f: 1.4, g: .75 }, blade: { k: 'swell', f: Math.min(r, 9), g: .7 }, impeller: { k: 'crackle', f: 2400, g: .4 }, journal: { k: 'growl', f: r * .45, g: .5 }, couple: { k: 'growl', f: r * 2, g: .45 }, rotor: { k: 'swell', f: Math.min(r, 11), g: .7 } }[p.type]; }

export class Engine {
  constructor(ctx) { this.ctx = ctx; this.s = 0; this.out = ctx.createGain(); this.out.gain.value = 0; this.swell = ctx.createGain(); const c = ctx.createDynamicsCompressor(); c.threshold.value = -20; c.ratio.value = 5; this.view = ctx.createAnalyser(); this.view.fftSize = 8192; this.view.smoothingTimeConstant = .7; this.vol = ctx.createGain(); this.vol.gain.value = .35; this.swell.connect(this.out).connect(c).connect(this.view); c.connect(this.vol).connect(ctx.destination); this.parts = []; this.live = []; }
  noise() { if (!this.ctx._hiss) { const n = this.ctx.sampleRate * 3, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0); let a = 0, x = 7; for (let i = 0; i < n; i++) { x = (x * 16807) % 2147483647; a += .18 * ((x / 1073741824 - 1) - a); d[i] = a * 2.6; } for (let i = 0; i < 2000; i++) d[i] = d[i] * i / 2000 + d[n - 2000 + i] * (1 - i / 2000); this.ctx._hiss = b; } const s = this.ctx.createBufferSource(); s.buffer = this.ctx._hiss; s.loop = true; s.loopEnd = 3 - 2000 / this.ctx.sampleRate; s.start(0, Math.random() * 2); return s; }
  filter(type, f, q = .7) { const b = this.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
  gain(v = 0) { const g = this.ctx.createGain(); g.gain.value = v; return g; }
  wave(h) { const n = h.length + 1, re = new Float32Array(n), im = new Float32Array(n); h.forEach((a, i) => { im[i + 1] = a; }); return this.ctx.createPeriodicWave(re, im); }
  /* a train of short bumps, 0 to 1, for swelling air and clicks */
  bumps(sharp) { const N = 24, re = new Float32Array(N), im = new Float32Array(N); for (let k = 1; k < N; k++) re[k] = Math.exp(-((k / sharp) ** 2)); return this.ctx.createPeriodicWave(re, im); }
  osc(f, w) { const o = this.ctx.createOscillator(); w ? o.setPeriodicWave(w) : 0; o.frequency.value = Math.max(.01, f); o.start(); return o; }
  build(v) {
    const g = this.gain(), L = { g, o: [], stop: [], v }, reg = (o, f) => { L.o.push([o, f]); L.stop.push(o); return o; };
    if (v.k === 'hum') { const w = this.wave(v.h || [1]), n = v.wide ? 3 : 1; for (let i = 0; i < n; i++) { const o = reg(this.osc(v.f, w), v.f); o.detune.value = n > 1 ? (i - 1) * v.wide + (i - 1) * 1.7 : 0; o.connect(g); } if (v.side) { const m = reg(this.osc(v.side), v.side), d = this.gain(.25); const a = this.gain(1); m.connect(d).connect(a.gain); g.connect(a); L.last = a; } }
    else if (v.k === 'beat') { const s = this.noise(), a = this.gain(.25), lo = this.filter('highpass', v.lo), hi = this.filter('lowpass', v.hi); s.connect(lo).connect(hi).connect(a).connect(g); L.stop.push(s); const m = reg(this.osc(v.f, this.bumps(5)), v.f), d = this.gain(.75); m.connect(d).connect(a.gain); L.hi = [hi, v.hi]; }
    else if (v.k === 'rush') { const s = this.noise(), b = this.filter('lowpass', v.f, .3), c = this.filter('highpass', v.f * .12); s.connect(b).connect(c).connect(g); L.stop.push(s); L.hi = [b, v.f * 2.2]; }
    else if (v.k === 'fire') { const h = []; for (let k = 1; k <= 48; k++) { const on = k % v.n === 0; h.push((on ? 1 : .11 * Math.abs(Math.sin(k * 2.3))) / (1 + (k / v.n / 4) ** 2)); } const o = reg(this.osc(v.turn, this.wave(h)), v.turn), b = this.filter('lowpass', 900); o.connect(b).connect(g); L.hi = [b, 1400]; const s = this.noise(), a = this.gain(0), q = this.filter('bandpass', 700, .5); s.connect(q).connect(a).connect(g); L.stop.push(s); const m = reg(this.osc(v.f, this.bumps(8)), v.f), d = this.gain(.3); m.connect(d).connect(a.gain); }
    else if (v.k === 'click') { const o = this.osc(v.tone), s = this.noise(), a = this.gain(0), b = this.filter('bandpass', v.tone, 2.5), m = reg(this.osc(v.f, this.bumps(18)), v.f), d = this.gain(1); m.connect(d).connect(a.gain); s.connect(b); const q = this.gain(.18); o.connect(q).connect(a); b.connect(a); a.connect(g); L.stop.push(o, s); }
    else if (v.k === 'growl') { reg(this.osc(v.f, this.wave([1, .7, .5, .35, .25, .15])), v.f).connect(g); }
    else if (v.k === 'crackle') { const s = this.noise(), b = this.filter('bandpass', v.f, 1.5), a = this.gain(.1), m = this.noise(), lp = this.filter('lowpass', 30), d = this.gain(9); m.connect(lp).connect(d).connect(a.gain); s.connect(b).connect(a).connect(g); L.stop.push(s, m); }
    else if (v.k === 'limp' || v.k === 'swell') { const m = reg(this.osc(v.f), v.f), d = this.gain(0); m.connect(d).connect(this.swell.gain); L.d = [d, v.g * .55]; return L; }
    (L.last || g).connect(this.swell); return L;
  }
  load(parts, id) { this.clear(); this.parts = parts; this.id = id; const V = voices(parts, id); this.lift = Math.min(6, Math.max(.8, .42 / Math.sqrt(V.reduce((a, v) => a + (v.g * (v.k === 'rush' ? .45 : 1)) ** 2, 0)))); this.live = V.map(v => this.build(v)); this.set(this.s, true); }
  hurt(part) { if (this.bad) { this.drop(this.bad); this.bad = null; } if (part) { this.bad = this.build(fault(part)); this.live.push(this.bad); } this.set(this.s, true); }
  drop(L) { this.live = this.live.filter(q => q !== L); L.stop.forEach(o => { try { o.stop(); } catch (e) { } o.disconnect(); }); L.g.disconnect(); L.d?.[0].disconnect(); L.last?.disconnect(); }
  clear() { this.bad = null; [...this.live].forEach(L => this.drop(L)); }
  /* s: speed from 0 (still) to 1 (full) */
  set(s, now) { this.s = s; const t = this.ctx.currentTime, to = (p, v) => now ? p.setValueAtTime(v, t) : p.setTargetAtTime(v, t, .06), q = Math.max(.02, s); for (const L of this.live) { const v = L.v, k = L === this.bad ? s ** .5 : s ** (v.hard || (v.still ? .5 : 1.4)); for (const [o, f] of L.o) to(o.frequency, Math.min(15500, Math.max(.01, f * (v.still ? 1 : v.k === 'swell' ? Math.min(1, .4 + s) : q)))); to(L.g.gain, L.d ? 0 : v.g * k); if (L.d) to(L.d[0].gain, L.d[1]); if (L.hi) to(L.hi[0].frequency, Math.min(9000, L.hi[1] * (.35 + .65 * s))); } to(this.out.gain, s > .01 ? .9 * (this.lift || 1) : 0); }
  volume(v) { this.vol.gain.setTargetAtTime(v, this.ctx.currentTime, .05); }
}
