/* Two helpers that every page gets by itself:
   1. under each graph a box "How to read this graph" from data/howto.json (axes, what to look for, what it means, usual mistake)
   2. highlighted notes for the page from data/notes.json, placed under the introduction */
(() => {
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h !== undefined) n.innerHTML = h; return n; }, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const memo = {}, get = f => memo[f] ??= fetch(f, { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => { delete memo[f]; return {}; });
  const KEY = 'mfd-howto', shut = () => { try { return localStorage.getItem(KEY) === 'shut'; } catch (e) { return false; } }, keep = v => { try { v ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, 'shut'); } catch (e) { /* private window */ } };
  const ROWS = ['The axes', 'Look for', 'It means', 'Take care'];
  function box(t) {
    const d = el('details', 'howto'); d.open = !shut(); d.innerHTML = `<summary>How to read this graph</summary><dl>${t.map((s, i) => s ? `<div><dt>${ROWS[i]}</dt><dd>${esc(s)}</dd></div>` : '').join('')}</dl>`;
    /* one choice for all boxes: who closes one wants them closed */
    d.querySelector('summary').addEventListener('click', () => setTimeout(() => { keep(d.open); document.querySelectorAll('.howto').forEach(x => { if (x !== d) x.open = d.open; }); }));
    return d;
  }
  async function mount(view, id) {
    const labs = [...view.querySelectorAll('[data-lab]')], H = labs.length ? await get('data/howto.json') : {};
    labs.forEach(h => { const t = H[h.dataset.lab + ':' + (h.dataset.kind || '')] || H[h.dataset.lab]; if (t && h.isConnected && !h.nextElementSibling?.classList.contains('howto')) h.after(box(t)); });
    if (!id) return;
    const N = await get('data/notes.json'), L = N[id], doc = view.querySelector('.doc'); if (!L?.length || !doc || !doc.isConnected || doc.querySelector('.keynotes')) return;
    const n = el('aside', 'keynotes', `<h2>Keep in mind</h2><ul>${L.map(s => `<li>${esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</li>`).join('')}</ul>`), at = doc.querySelector('.head') || doc.querySelector('h1'); at.after(n);
  }
  window.Guides = { mount, get };
})();
