/* Concept drawings from small pictures: chains, circles, comparisons and maps. The content stands in data/figs.json, the pictures in pictos.js. */
(function () {
  'use strict';
  const { define, el } = Lab, pic = (n, t, d, a = {}, tag = 'li') => { const e = el(tag, a); e.innerHTML = Picto.svg(n); e.append(el('div', {}, el('b', { text: t }), d ? el('span', { text: d }) : null)); return e; };
  const KIND = { flow: 'Read it from left to right.', loop: 'Read it in a circle: the last step leads back to the first.', vs: 'Compare the pictures.', map: '' };
  const story = (f, tag) => el('ol', { class: 'fg ' + f.k + (f.p.length > 6 ? ' four' : ''), style: f.p.length > 5 ? '--w:112px' : '' }, ...f.p.map(p => pic(p[0], p[1], p[2])));
  define('fig', host => {
    const id = host.dataset.kind; host.classList.add('figb'); Guides.get('data/figs.json').then(F => { const f = F[id]; if (!f) throw 0; host.textContent = ''; host.append(el('h3', { text: f.t }));
      if (f.k === 'map') host.append(el('div', { class: 'fgm' }, el('div', { class: 'fgp' }, ...f.p.map(p => pic(p[0], p[1], p[2], { style: `--x:${p[3]};--y:${p[4]}` }, 'div'))), el('p', { class: 'fgx', text: f.ax[0] + ' →' }), el('p', { class: 'fgy', text: '↓ ' + f.ax[1] })));
      else host.append(story(f)); if (f.k === 'loop') host.append(el('p', { class: 'fgl', text: '↻ and again from the beginning' })); if (f.n) host.append(el('p', { class: 'fgn', text: f.n })); }).catch(() => { host.textContent = 'The drawing could not be loaded.'; });
  });
})();
