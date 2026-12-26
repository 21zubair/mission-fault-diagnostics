/* Background music for the looks: slow chords, cabin air, a far sonar and a quiet pulse. It is composed and played by this file; no recording is used.
   Loaded only when somebody switches it on. */
(function () {
  'use strict';
  const BEAT = 60 / 66, BAR = BEAT * 4, hz = n => 440 * 2 ** ((n - 69) / 12);
  /* four chords of two bars each, in D minor: low note, then the pad */
  const CH = [[38, 57, 62, 65, 69, 76], [34, 58, 62, 65, 69, 74], [31, 55, 58, 62, 67, 74], [33, 57, 62, 64, 69, 76]], RUN = [74, 69, 76, 72, 81, 77, 76, 69];
  function engine(ac, out) {
    const N = (t, o) => Object.assign(ac['create' + t](), o), par = (n, k, v) => { n[k].value = v; return n; }, chain = (...n) => { n.reduce((a, b) => (a.connect(b), b)); return n[0]; }, rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(9001);
    const master = par(N('Gain'), 'gain', 0), comp = N('DynamicsCompressor'); comp.threshold.value = -20; comp.ratio.value = 3; master.connect(comp); comp.connect(out);
    const len = Math.floor(ac.sampleRate * 4.5), ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < len; i++) { l += ((rnd() * 2 - 1) - l) * (.55 - .45 * i / len); d[i] = l * Math.exp(-4.2 * i / len); } }
    const hall = N('Convolver', { buffer: ir }), wet = par(N('Gain'), 'gain', .55), dry = par(N('Gain'), 'gain', .7), bus = N('Gain'); bus.connect(dry).connect(master); bus.connect(hall); hall.connect(wet).connect(master);
    const echo = N('Delay', {}), fb = par(N('Gain'), 'gain', .42), dark = par(N('BiquadFilter'), 'frequency', 1700); echo.delayTime.value = BEAT * .75; echo.connect(dark).connect(fb).connect(echo); echo.connect(bus);
    const always = [], keep = n => { n.start(0); always.push(n); return n; };
    /* cabin air */
    const nb = ac.createBuffer(1, ac.sampleRate * 5, ac.sampleRate), nd = nb.getChannelData(0); let b = 0; for (let i = 0; i < nd.length; i++) { b += ((rnd() * 2 - 1) - b) * .06; nd[i] = b * 3; } const m = 4000; for (let i = 0; i < m; i++) nd[i] = nd[i] * i / m + nd[nd.length - m + i] * (1 - i / m);
    const air = keep(N('BufferSource', { buffer: nb, loop: true, loopEnd: (nd.length - m) / ac.sampleRate })), af = par(N('BiquadFilter', { type: 'bandpass' }), 'frequency', 240); af.Q.value = .5; chain(air, af, par(N('Gain'), 'gain', .13), master); const lf = keep(par(N('Oscillator'), 'frequency', .043)); chain(lf, par(N('Gain'), 'gain', 90), af.frequency);
    /* low hum that never stops */
    const hum = par(N('Gain'), 'gain', .032), hf = par(N('BiquadFilter'), 'frequency', 330); [[38, -5], [38, 5], [45, 3]].forEach(([n, c]) => { const o = keep(N('Oscillator', { type: 'sawtooth' })); o.frequency.value = hz(n); o.detune.value = c; o.connect(hf); }); hf.connect(hum).connect(master); const l2 = keep(par(N('Oscillator'), 'frequency', .031)); chain(l2, par(N('Gain'), 'gain', 70), hf.frequency);
    const env = (t, a, h, r, v) => { const g = N('Gain'); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + a + h); g.gain.exponentialRampToValueAtTime(.0001, t + a + h + r); return g; };
    const tone = (type, f, t, a, h, r, v, to, det = 0, pan = 0) => { const o = N('Oscillator', { type }), g = env(t, a, h, r, v), p = par(N('StereoPanner'), 'pan', pan); o.frequency.value = f; o.detune.value = det; chain(o, g, p, to); o.start(t); o.stop(t + a + h + r + .05); return o; };
    function bar(i, t) {
      const [low, ...pad] = CH[(i >> 1) % 4], first = i % 2 === 0, part = Math.floor(i / 8) % 4;
      if (first) { const f = N('BiquadFilter'); f.frequency.setValueAtTime(620, t); f.frequency.linearRampToValueAtTime(1500 + 450 * (part % 3), t + BAR); f.frequency.linearRampToValueAtTime(620, t + 2 * BAR + 2); f.Q.value = .8; f.connect(bus); pad.forEach((n, k) => [-7, 6].forEach(d => tone('sawtooth', hz(n), t, 2.4, 2 * BAR - 2.6, 2.6, .042, f, d, (k - 2) * .3))); tone('sine', hz(low), t, 1.2, 2 * BAR - 2, 1.6, .07, master); tone('triangle', hz(low + 12), t, 1.2, 2 * BAR - 2, 1.6, .06, master); }
      if (part > 0) [0, 1.5, 2, 3.5].forEach((q, k) => { const u = t + q * BEAT, o = tone('sine', 58, u, .006, .02, .26, k % 2 ? .07 : .12, master); o.frequency.setValueAtTime(92, u); o.frequency.exponentialRampToValueAtTime(44, u + .1); });
      if (part > 1) for (let q = 0; q < 8; q++) if (rnd() < .62) tone('triangle', hz(RUN[(q + i * 3) % 8] - (rnd() < .3 ? 12 : 0)), t + q * BEAT / 2, .01, .04, .42, .055, echo, 0, rnd() * 1.4 - .7);
      if (i % 4 === 1) { const u = t + BEAT * 1.5, o = tone('sine', 1174.7, u, .012, .05, 1.7, .06, echo, 0, .45); o.frequency.setValueAtTime(1190, u); o.frequency.exponentialRampToValueAtTime(1165, u + .5); }
    }
    return { master, bar, stop: () => always.forEach(o => { try { o.stop(); } catch (e) { } }) };
  }
  let ac, E, timer, next = 0, n = 0, vol = .5, on = false;
  const feed = () => { while (next < ac.currentTime + 1.2) { E.bar(n++, next); next += BAR; } }, fade = (v, s) => { const g = E.master.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); };
  function play() { on = true; if (!ac) { ac = new AudioContext(); E = engine(ac, ac.destination); } ac.resume().then(() => { if (!on) return; next = Math.max(next, ac.currentTime + .15); feed(); clearInterval(timer); timer = setInterval(feed, 400); fade(vol, 3); }); }
  function pause() { on = false; if (!ac) return; fade(0, .8); clearInterval(timer); setTimeout(() => { if (!on) ac.suspend(); }, 900); }
  document.addEventListener('visibilitychange', () => { if (!ac || !on) return; if (document.hidden) { clearInterval(timer); ac.suspend(); } else play(); });
  window.Music = { play, pause, engine, BAR, volume(v) { vol = v; if (ac && on) fade(v, .2); }, get on() { return on; }, get state() { return ac ? ac.state : 'none'; } };
})();
