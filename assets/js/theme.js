/* Themes, hover sounds and the credit line. Loaded first on every page, so the right colours are there from the start. */
(function () {
  'use strict';
  const T = [['auto', 'Bright', 'light or dark, like your device', '#fff', '#1b6ac9'], ['gh-light', 'GitHub light', 'plain and calm', '#f6f8fa', '#0969da'], ['gh-dark', 'GitHub dark', 'easy at night', '#0d1117', '#4493f8'], ['stealth', 'Stealth', 'matte grey, narrow type', '#1b2024', '#e3b860']];
  const root = document.documentElement, get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  let now = get('mfd-theme') || 'auto', sound = get('mfd-sound') === 'on';
  const wanted = new URLSearchParams(location.search).get('theme'); if (T.some(t => t[0] === wanted)) now = wanted;
  function set(id) { now = id; id === 'auto' ? delete root.dataset.theme : root.dataset.theme = id; document.querySelectorAll('.themes button').forEach(b => b.setAttribute('aria-checked', b.dataset.id === id)); }
  set(now);
  /* one short, quiet tick; the browser allows it only after a first click */
  let ac; function tick(f) { if (!sound) return; try { ac = ac || new AudioContext(); if (ac.state === 'suspended') { ac.resume(); return; } const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .6, t + .05); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0005, t + .06); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .07); } catch (e) { } }
  const HOT = 'h1,h2,h3,a,button,summary,[data-hot]'; let last = null;
  document.addEventListener('pointerover', e => { const h = e.pointerType === 'mouse' && e.target.closest?.(HOT); if (h && h !== last) tick(h.matches('a,button') ? 1500 : 900); last = h; });
  document.addEventListener('click', e => { if (e.target.closest?.('a,button')) tick(2100); });
  function mount() {
    document.querySelectorAll('[data-themes]').forEach(host => {
      const b = document.createElement('button'), m = document.createElement('div'); b.type = 'button'; b.className = 'tbtn'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Choose a look'); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.6 0 2-1 1.6-2.1-.6-1.5.3-2.9 1.9-2.9H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z"/><circle cx="7.5" cy="11.5" r="1.3"/><circle cx="11" cy="7.5" r="1.3"/><circle cx="16" cy="9" r="1.3"/></svg><span>Look</span>'; m.className = 'themes'; m.hidden = true; m.setAttribute('role', 'radiogroup'); m.setAttribute('aria-label', 'Look of the site');
      T.forEach(([id, n, d, bg, ac]) => { const x = document.createElement('button'); x.type = 'button'; x.dataset.id = id; x.setAttribute('role', 'radio'); x.setAttribute('aria-checked', id === now); x.innerHTML = `<i style="background:linear-gradient(135deg,${bg} 55%,${ac} 55%)"></i><span><b>${n}</b>${d}</span>`; x.onclick = () => { set(id); put('mfd-theme', id); }; m.append(x); });
      const s = document.createElement('label'); s.innerHTML = '<input type="checkbox"> Sound when I point at things'; s.firstChild.checked = sound; s.firstChild.onchange = e => { sound = e.target.checked; put('mfd-sound', sound ? 'on' : 'off'); tick(1500); }; m.append(s);
      const show = v => { m.hidden = !v; b.setAttribute('aria-expanded', v); }; b.onclick = () => show(m.hidden); document.addEventListener('pointerdown', e => { if (!host.contains(e.target)) show(false); }); host.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); b.focus(); } }); host.append(b, m);
    });
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
  window.Look = { set, get now() { return now; } };
})();
