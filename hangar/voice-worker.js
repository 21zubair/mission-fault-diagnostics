// Speech recognition on this device: PocketSphinx with the general US English model. No sound leaves the browser.
/* global importScripts, Module */
var Module = { locateFile: f => self.SPEECH + f, print() { }, printErr() { } };
let R = null, buf = null, seg = null; const ids = [];
self.boot = async (base, nets, dict, read) => {
  self.SPEECH = base; const F = ['mdef', 'means', 'variances', 'transition_matrices', 'sendump', 'feat.params', 'noisedict'], D = await Promise.all(F.map(f => read(base + f)));
  await new Promise((ok, no) => { Module.onRuntimeInitialized = ok; Module.onAbort = no; try { importScripts(base + 'pocketsphinx.js'); } catch (e) { no(e); } });
  Module.FS_createPath('/', 'm', true, true); F.forEach((f, i) => Module.FS_createDataFile('/m', f, D[i], true, true, false)); const text = s => new TextEncoder().encode(s); Module.FS_createDataFile('/', 'w.dict', text(dict), true, true, false);
  const c = new Module.Config(); for (const p of [['-hmm', '/m'], ['-dict', '/w.dict'], ['-beam', '1e-22'], ['-pbeam', '1e-22'], ['-wbeam', '1e-12'], ['-maxhmmpf', '3000'], ['-bestpath', 'no']]) c.push_back(p); R = new Module.Recognizer(c); buf = new Module.AudioBuffer(); c.delete();
  for (const g of nets) { const v = new Module.VectorTransitions(), id = new Module.Integers(); g.transitions.forEach(t => v.push_back(t)); if (R.addGrammar(id, { ...g, transitions: v }) !== Module.ReturnType.SUCCESS) throw new Error('grammar'); ids.push(id.get(0)); v.delete(); id.delete(); } seg = new Module.Segmentation();
};
/* x: one utterance, 16 kHz. Heard twice: the first time only to learn the microphone's own colour. */
self.hear = x => {
  let p = 0; for (const v of x) p = Math.max(p, Math.abs(v)); const g = 11000 / (p || 1); buf.resize ? buf.resize(x.length, 0) : 0; while (buf.size() < x.length) buf.push_back(0); if (buf.size() > x.length) { buf.delete(); buf = new Module.AudioBuffer(); for (let i = 0; i < x.length; i++) buf.push_back(0); } for (let i = 0; i < x.length; i++) buf.set(i, Math.round(x[i] * g));
  const go = i => { R.switchSearch(ids[i]); R.start(); R.process(buf); R.stop(); R.getHypseg(seg); let a = 0, n = 0; for (let k = 0; k < seg.size(); k++) { const q = seg.get(k); a += q.ascr; n = q.end; } return [R.getHyp().trim(), a / (n + 1)]; };
  go(0); const [said, a] = go(0), [, b] = go(1); return { said, less: (b - a) / 1000 };   // less: how much better ordinary talk explains the sound
};
self.onmessage = async e => { const m = e.data; try { if (m.boot) { const read = async u => { const r = await fetch(u); if (!r.ok) throw new Error(u); return new Uint8Array(await r.arrayBuffer()); }; await self.boot(m.boot, m.nets, m.dict, read); self.postMessage({ ready: true }); } else if (m.x) self.postMessage({ n: m.n, ...self.hear(m.x) }); } catch (err) { self.postMessage({ error: String(err && err.message || err) }); } };
