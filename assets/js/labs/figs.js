/* Concept drawings from isometric pictures: chains, circles, comparisons and maps. The content stands in data/figs.json, the pictures in iso.js and pictos.js. */
(function () {
  'use strict';
  const { define, el } = Lab, pic = (n, t, d, a = {}, tag = 'li') => { const e = el(tag, a); e.innerHTML = Picto.svg(n); e.append(el('div', {}, el('b', { text: t }), d ? el('span', { text: d }) : null)); return e; };
  const story = f => el('ol', { class: 'fg ' + f.k + (f.p.length > 6 ? ' four' : ''), style: f.p.length > 5 ? '--w:118px' : '' }, ...f.p.map(p => pic(p[0], p[1], p[2])));
  /* the ground of a map: a from left to the bottom corner, b from left to the top corner, both 0 to 1 */
  const W = 1000, H = 640, L = 40, R = 960, M = 330, h2 = 265, S = (a, b) => [L + (a + b) / 2 * (R - L), M + (a - b) * h2], q = P => 'M' + P.map(p => S(...p).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z', kg = v => v < 1 ? v * 1000 + ' g' : v < 1000 ? v + ' kg' : (v / 1000).toLocaleString('en') + ' t';
  const map = f => {
    const la = v => (Math.log10(v) + 1.7) / 10.4, lb = v => (Math.log10(v) - .3) / 5.5, at = p => f.log ? [la(p[3]), lb(p[4])] : [p[3] / 100, 1 - p[4] / 100], line = (a, b, c, d, k = 'gl') => { const [x, y] = S(a, b), [u, v] = S(c, d); return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${v.toFixed(1)}" class="${k}"/>`; }, side = (a, b, c, d, k) => { const [x, y] = S(a, b), [u, v] = S(c, d); return `<path d="M${x} ${y}L${u} ${v}v18L${x} ${y + 18}Z" class="${k}"/>`; };
    let g = side(0, 0, 1, 0, 's1') + side(1, 0, 1, 1, 's2') + `<path d="${q([[0, 0], [1, 0], [1, 1], [0, 1]])}" class="gd"/>`;
    if (f.log) { for (let k = -1; k < 9; k++) g += line(la(10 ** k), 0, la(10 ** k), 1); for (let k = 1; k < 6; k++) g += line(0, lb(10 ** k), 1, lb(10 ** k)); [.1, 10, 1e3, 1e5, 1e7].forEach(v => { const [x, y] = S(la(v), 0); g += `<text x="${x - 6}" y="${y + 38}" class="tk">${kg(v)}</text>`; }); [10, 100, 1e3, 1e4, 1e5].forEach(v => { const [x, y] = S(1, lb(v)); g += `<text x="${x + 6}" y="${y + 38}" class="tk s">${v.toLocaleString('en')} rpm</text>`; }); }
    else g += `<path d="${q([[.5, .5], [1, .5], [1, 1], [.5, 1]])}" class="g2"/>` + line(.5, 0, .5, 1) + line(0, .5, 1, .5);
    const [x, y] = S(.5, 0), [u, v] = S(1, .5), k = Math.atan2(h2, (R - L) / 2) * 180 / Math.PI, o = f.log ? 74 : 46; g += `<text transform="translate(${x - o * .42} ${y + o}) rotate(${k})" class="ax">${f.ax[0]} →</text><text transform="translate(${u + o * .42} ${v + o}) rotate(${-k})" class="ax">${f.ax[1]} →</text>`;
    if (f.e) { const [x, y] = S(f.e[0], f.e[1]); g += `<text x="${x - 74}" y="${y - 2}" class="em">${f.e[2]}</text><text x="${x - 74}" y="${y + 18}" class="em">${f.e[3]}</text>`; }
    const P = f.p.map(p => { const [a, b] = S(...at(p)); g += `<ellipse cx="${a}" cy="${b}" rx="46" ry="26" class="sh"/>`; return [p, a / W * 100, b / H * 100]; }).sort((a, b) => a[2] - b[2]);
    const box = el('div', { class: 'fgp' + (f.log ? ' lg' : '') }); box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`; box.append(...P.map(([p, a, b]) => pic(p[0], p[1], p[2], { style: `left:${a.toFixed(2)}%;top:${b.toFixed(2)}%`, class: p[6] ? 'at' + p[6] : null, ...(p[5] ? { href: '#' + p[5] } : {}) }, p[5] ? 'a' : 'div'))); return el('div', { class: 'fgm' }, box); };
  define('fig', host => {
    const id = host.dataset.kind; host.classList.add('figb'); Guides.get('data/figs.json').then(F => { const f = F[id]; if (!f) throw 0; host.textContent = ''; host.append(el('h3', { text: f.t }), f.k === 'map' ? map(f) : story(f)); if (f.k === 'loop') host.append(el('p', { class: 'fgl', text: '↻ and again from the beginning' })); if (f.n) host.append(el('p', { class: 'fgn', text: f.n })); }).catch(() => { host.textContent = 'The drawing could not be loaded.'; });
  });
})();
