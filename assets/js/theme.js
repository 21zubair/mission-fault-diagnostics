/* Themes, hover sounds and the credit line. Loaded first on every page, so the right colours are there from the start. */
(function () {
  'use strict';
  const T = [['auto', 'Bright', 'light or dark, like your device', '#fff', '#1b6ac9'], ['gh-light', 'GitHub light', 'plain and calm', '#f6f8fa', '#0969da'], ['gh-dark', 'GitHub dark', 'easy at night', '#0d1117', '#4493f8'], ['stealth', 'Stealth grey', 'matte grey and sand', '#1b2024', '#e3b860'], ['stealth-teal', 'Stealth turquoise', 'deep sea, bright lines', '#071a1e', '#35d8cf'], ['stealth-night', 'Stealth midnight', 'dark blue', '#0a1020', '#8db8ff'], ['stealth-radar', 'Stealth radar', 'green like an old screen', '#0a130c', '#7ee08a'], ['stealth-red', 'Stealth night red', 'like a dimmed cockpit', '#170c0c', '#ff8a78']];
  const root = document.documentElement, base = document.currentScript.src.replace(/theme\.js.*/, ''), get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  let now = get('mfd-theme') || 'auto', sound = get('mfd-sound') === 'on', music = get('mfd-music') === 'on', vol = +(get('mfd-volume') || 50);
  const wanted = new URLSearchParams(location.search).get('theme'); if (T.some(t => t[0] === wanted)) now = wanted;
  function set(id) { now = id; const [t, tone] = id.startsWith('stealth') ? id.split('-') : [id]; tone ? root.dataset.tone = tone : delete root.dataset.tone; id === 'auto' ? delete root.dataset.theme : root.dataset.theme = t; document.querySelectorAll('.themes button').forEach(b => b.setAttribute('aria-checked', b.dataset.id === id)); }
  set(now);
  /* one short, quiet tick; the browser allows it only after a first click */
  let ac; function tick(f) { if (!sound) return; try { ac = ac || new AudioContext(); if (ac.state === 'suspended') { ac.resume(); return; } const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .6, t + .05); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0005, t + .06); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .07); } catch (e) { } }
  const HOT = 'h1,h2,h3,a,button,summary,[data-hot]'; let last = null;
  document.addEventListener('pointerover', e => { const h = e.pointerType === 'mouse' && e.target.closest?.(HOT); if (h && h !== last) tick(h.matches('a,button') ? 1500 : 900); last = h; });
  document.addEventListener('click', e => { if (e.target.closest?.('a,button')) tick(2100); });
  /* background music: loaded and started only when it is switched on; a browser lets sound begin after a first click */
  const load = () => window.Music ? Promise.resolve() : load.p ||= new Promise((ok, no) => { const x = document.createElement('script'); x.src = base + 'music.js'; x.onload = ok; x.onerror = no; document.head.append(x); });
  function sing(v) { music = v; put('mfd-music', v ? 'on' : 'off'); if (v) load().then(() => { if (!music) return; Music.volume(vol / 100); Music.play(); }).catch(() => { }); else window.Music?.pause(); }
  if (music) document.addEventListener('pointerdown', () => { if (music && !window.Music?.on) sing(true); }, { once: true });
  function mount() {
    document.querySelectorAll('[data-themes]').forEach(host => {
      const b = document.createElement('button'), m = document.createElement('div'); b.type = 'button'; b.className = 'tbtn'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Choose a look'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.6 0 2-1 1.6-2.1-.6-1.5.3-2.9 1.9-2.9H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z"/><circle cx="7.5" cy="11.5" r="1.3"/><circle cx="11" cy="7.5" r="1.3"/><circle cx="16" cy="9" r="1.3"/></svg><span>Look</span>'; m.className = 'themes'; m.hidden = true; m.setAttribute('role', 'radiogroup'); m.setAttribute('aria-label', 'Look of the site');
      T.forEach(([id, n, d, bg, ac]) => { const x = document.createElement('button'); x.type = 'button'; x.dataset.id = id; x.setAttribute('role', 'radio'); x.setAttribute('aria-checked', id === now); x.innerHTML = `<i style="background:linear-gradient(135deg,${bg} 55%,${ac} 55%)"></i><span><b>${n}</b>${d}</span>`; x.onclick = () => { set(id); put('mfd-theme', id); }; m.append(x); });
      const s = document.createElement('label'); s.innerHTML = '<input type="checkbox"> Sound when I point at things'; s.firstChild.checked = sound; s.firstChild.onchange = e => { sound = e.target.checked; put('mfd-sound', sound ? 'on' : 'off'); tick(1500); }; m.append(s);
      const u = document.createElement('label'); u.innerHTML = '<input type="checkbox"> Background music <input type="range" min="5" max="100" aria-label="Volume of the music">'; const [on, vo] = u.children; on.checked = music; vo.value = vol; vo.hidden = !music; on.onchange = () => { vo.hidden = !on.checked; sing(on.checked); }; vo.oninput = () => { vol = +vo.value; put('mfd-volume', vol); window.Music?.volume(vol / 100); }; m.append(u);
      const show = v => { m.hidden = !v; b.setAttribute('aria-expanded', v); }; b.onclick = () => show(m.hidden); document.addEventListener('pointerdown', e => { if (!host.contains(e.target)) show(false); }); host.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); b.focus(); } }); host.append(b, m);
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
  window.Look = { set, get now() { return now; } };
})();
