/* The list of all background sounds by part of the world, with authors and licences. The sounds themselves stand in assets/js/music.js. */
(function () {
  'use strict';
  const { define, el } = Lab, LANDS = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];
  const WHAT = { rain: 'rain on leaves', sea: 'slow waves on a beach', brook: 'a small stream over stones', trees: 'gusts in the leaves', dawn: 'a few invented bird calls', polar: 'wind over the ice' };
  const time = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, link = (h, t) => el('a', { href: h, target: '_blank', rel: 'noopener', text: t });
  define('sounds', host => {
    if (!Look.tune.only) { host.textContent = 'This page has just been renewed, and your browser still holds an older part of it. Reload it in a few minutes.'; return; }
    host.classList.add('snd'); const line = el('p', { class: 'say', 'aria-live': 'polite', text: 'Loading the list …' }), list = el('div'), box = el('input', { type: 'checkbox', id: 'snd-pure' }), stop = el('button', { type: 'button', class: 'btn', text: 'Stop', onclick: () => Look.tune.stop() });
    host.append(el('div', { class: 'sndtop' }, el('label', { for: 'snd-pure' }, box, ' Only sounds without instruments'), stop), line, list); box.onchange = () => Look.tune.only(box.checked);
    Look.tune.load().then(() => {
      const M = window.Music, all = [...M.TAPES, ...M.TRACKS].filter(t => !['Military', 'Detective'].includes(t.group)), rows = new Map();
      const row = t => { const b = el('button', { type: 'button', class: 'btn', onclick: () => M.on && M.id === t.id && Look.tune.music ? Look.tune.stop() : Look.tune.choose(t.id) }), li = el('li', {}, b, el('div', {}, el('b', { text: t.name }), el('span', { text: t.src ? `${t.place}, ${time(t.sec)}` : t.pure ? WHAT[t.id] : t.land ? 'own melody, played by the computer' : 'calm chords and bells, played by the computer' }), el('span', {}, ...(t.src ? ['Recording: ', link(t.page, t.author), ', ', link(t.terms, t.licence)] : [t.pure ? 'Calculated on this site' : 'Made on this site']))), t.pure ? el('i', { text: 'no instruments' }) : null); rows.set(t.id, [t, b, li]); return li; };
      const part = (h, L) => { const s = el('section', {}, el('h3', { text: h }), el('ul', {}, ...L.map(row))); s.L = L; if (L.length) list.append(s); };
      LANDS.forEach(l => part(l, all.filter(t => t.land === l))); part('Everywhere', all.filter(t => !t.land));
      const show = () => { box.checked = Look.tune.pure; for (const [id, [t, b, li]] of rows) { const on = M.on && M.id === id; li.classList.toggle('on', on); b.textContent = on ? 'Stop' : 'Play'; b.setAttribute('aria-label', (on ? 'Stop ' : 'Play ') + t.name); li.hidden = Look.tune.pure && !t.pure; } list.querySelectorAll('section').forEach(s => s.hidden = ![...s.querySelectorAll('li')].some(x => !x.hidden)); stop.hidden = !M.on; };
      const tell = state => { show(); const t = M.by[M.id], c = Look.credit(); if (!M.on) line.textContent = 'Nothing is playing. Choose a sound; it goes on while you read other pages.'; else if (c.length) line.replaceChildren(state === 'loading' ? 'Loading from Wikimedia Commons … ' : M.lost ? '' : 'Now playing: ', ...c); else line.textContent = `Now playing: ${t.name}. Made on this site.`; };
      const on = e => host.isConnected ? tell(e.detail?.state) : ['mfd-music', 'mfd-tune'].forEach(n => document.removeEventListener(n, on)); ['mfd-music', 'mfd-tune'].forEach(n => document.addEventListener(n, on)); tell();
    }).catch(() => { line.textContent = 'The list could not be loaded. Reload the page.'; });
  });
})();
