/* Background music for the looks: calm chords that breathe slowly, a soft bass and a few quiet bell notes. No drums, no hiss, no hum.
   It is composed and played by this file; no recording is used. Loaded only when somebody switches it on. */
(function () {
  'use strict';
  const BEAT = 60 / 50, BAR = BEAT * 4, hz = n => 440 * 2 ** ((n - 69) / 12);
  /* four warm chords of two bars each, in D major: low note, then the pad; NOTES are the bell notes that fit each chord */
  const CH = [[38, 57, 62, 66, 69], [43, 59, 62, 66, 69], [47, 57, 62, 66, 69], [45, 57, 61, 64, 71]], NOTES = [[74, 78, 81, 76], [74, 79, 78, 71], [74, 78, 73, 81], [76, 73, 81, 71]];
  function engine(ac, out) {
    const N = (t, o) => Object.assign(ac['create' + t](), o), par = (n, k, v) => { n[k].value = v; return n; }, chain = (...n) => { n.reduce((a, b) => (a.connect(b), b)); return n[0]; }, rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(9001);
    const master = par(N('Gain'), 'gain', 0), soft = par(N('BiquadFilter'), 'frequency', 2600); soft.Q.value = .4; master.connect(soft); soft.connect(out);
    /* a large, dark hall made of many decaying tones, so that its tail stays smooth */
    const len = Math.floor(ac.sampleRate * 6), ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0, m = 0; for (let i = 0; i < len; i++) { const k = .22 - .17 * i / len; l += ((rnd() * 2 - 1) - l) * k; m += (l - m) * k; d[i] = m * Math.min(1, i / (ac.sampleRate * .04)) * Math.exp(-5 * i / len); } }
    const hall = N('Convolver', { buffer: ir }), wet = par(N('Gain'), 'gain', .5), dry = par(N('Gain'), 'gain', .6), bus = N('Gain'); bus.connect(dry).connect(master); bus.connect(hall); hall.connect(wet).connect(master);
    const swell = (g, t, a, end, v) => { g.setValueAtTime(0, t); g.setTargetAtTime(v, t, a / 3); g.setTargetAtTime(0, end, a / 2.4); };
    const pad = (n, t, end, v, pan, det) => { const o = N('Oscillator', { type: 'sine' }), u = N('Oscillator', { type: 'triangle' }), ug = par(N('Gain'), 'gain', .22), g = par(N('Gain'), 'gain', 0), p = par(N('StereoPanner'), 'pan', pan); o.frequency.value = u.frequency.value = hz(n); o.detune.value = det; u.detune.value = -det; swell(g.gain, t, 3.2, end, v); o.connect(g); u.connect(ug).connect(g); chain(g, p, bus); [o, u].forEach(x => { x.start(t); x.stop(end + 9); }); };
    const bell = (n, t, v, pan) => { const p = par(N('StereoPanner'), 'pan', pan); [[1, 1, 3.4], [2, .16, 1.6], [3, .04, .8]].forEach(([k, a, d]) => { const o = par(N('Oscillator'), 'frequency', hz(n) * k), g = par(N('Gain'), 'gain', 0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .05); g.gain.setTargetAtTime(0, t + .05, d / 3); chain(o, g, p); o.start(t); o.stop(t + d * 3); }); p.connect(bus); };
    function bar(i, t) {
      const c = (i >> 1) % 4, [low, ...up] = CH[c], part = Math.floor(i / 8) % 4;
      if (i % 2 === 0) { const end = t + 2 * BAR - .6; up.forEach((n, k) => pad(n, t + k * .22, end, .036, (k - 1.5) * .35, 2 + k * .4)); pad(low, t, end, .046, 0, 0); pad(low + 12, t, end, .026, 0, 1); }
      /* a bell note now and then, never on every beat; the first and the third part are almost empty */
      const Q = part % 2 ? [0, 2, 3] : i % 2 ? [2] : [1]; Q.forEach((q, k) => { if (k && rnd() < .4) return; bell(NOTES[c][(k + i + (rnd() < .3 ? 1 : 0)) % 4], t + q * BEAT + .03 * rnd(), .07 + .02 * rnd(), rnd() * 1.1 - .55); });
    }
    return { master, bar };
  }
  let ac, E, timer, next = 0, n = 0, vol = .5, on = false;
  const feed = () => { while (next < ac.currentTime + 1.2) { E.bar(n++, next); next += BAR; } }, fade = (v, s) => { const g = E.master.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); };
  function play() { on = true; if (!ac) { ac = new AudioContext(); E = engine(ac, ac.destination); } ac.resume().then(() => { if (!on) return; next = Math.max(next, ac.currentTime + .15); feed(); clearInterval(timer); timer = setInterval(feed, 400); fade(vol, 3); }); }
  function pause() { on = false; if (!ac) return; fade(0, .8); clearInterval(timer); setTimeout(() => { if (!on) ac.suspend(); }, 900); }
  document.addEventListener('visibilitychange', () => { if (!ac || !on) return; if (document.hidden) { clearInterval(timer); ac.suspend(); } else play(); });
  window.Music = { play, pause, engine, BAR, volume(v) { vol = v; if (ac && on) fade(v, .2); }, get on() { return on; }, get state() { return ac ? ac.state : 'none'; } };
})();
