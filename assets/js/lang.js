/* The language of the website. Menus, titles and buttons are translated here, from data/lang.json. The long texts are translated by Google Translate, only when the visitor asks for it:
   Google then fetches the public page and shows it in the chosen language. Without a choice this file does nothing, and nothing is sent to anybody. */
(function () {
  'use strict';
  const OWN = [['en', 'English', 'English'], ['zh', '中文', 'Chinese', 'zh-CN'], ['ur', 'اردو', 'Urdu'], ['sd', 'سنڌي', 'Sindhi'], ['ar', 'العربية', 'Arabic'], ['fa', 'فارسی', 'Persian'], ['bn', 'বাংলা', 'Bengali'], ['it', 'Italiano', 'Italian'], ['ru', 'Русский', 'Russian']];
  const MORE = [['es', 'Español', 'Spanish'], ['fr', 'Français', 'French'], ['de', 'Deutsch', 'German'], ['pt', 'Português', 'Portuguese'], ['hi', 'हिन्दी', 'Hindi'], ['tr', 'Türkçe', 'Turkish'], ['id', 'Bahasa Indonesia', 'Indonesian'], ['ja', '日本語', 'Japanese'], ['ko', '한국어', 'Korean']];
  const ALL = OWN.concat(MORE), RTL = /^(ur|sd|ar|fa)$/, HOME = 'https://21zubair.github.io/mission-fault-diagnostics/', GOOG = 'https://21zubair-github-io.translate.goog/mission-fault-diagnostics/';
  const by = c => ALL.find(l => l[0] === c), google = c => by(c)[3] || c;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const el = (t, a = {}, ...k) => { const n = document.createElement(t); for (const i in a) i === 'text' ? n.textContent = a[i] : i === 'onclick' ? n.onclick = a[i] : a[i] !== false && n.setAttribute(i, a[i]); n.append(...k.filter(Boolean)); return n; };
  /* a number in the text is kept: "99 machines" and "120 machines" are one entry */
  const norm = s => { const n = []; return [s.replace(/\s+/g, ' ').trim().replace(/\b\d[\d,]*\b/g, d => { n.push(d); return '#'; }), n]; };
  const words = (B, c) => { const M = new Map(); (B[c] || []).forEach((t, i) => M.set(B.en[i], t)); return s => { const [k, n] = norm(s), t = M.get(k); let i = 0; return t && t.replace(/#/g, () => n[i++]); }; };
  const address = (c, hash, theme) => `${GOOG}?_x_tr_sl=en&_x_tr_tl=${google(c)}&_x_tr_hl=${google(c)}${theme ? '&theme=' + theme : ''}${hash || ''}`;
  if (typeof module !== 'undefined') { module.exports = { OWN, MORE, norm, words, address }; return; }

  const proxied = /\.translate\.goog$/.test(location.hostname), atHome = /\.github\.io$/.test(location.hostname), query = new URLSearchParams(location.search);
  const asked = (query.get('_x_tr_tl') || '').split('-')[0]; let cur = proxied && by(asked) ? asked : by(get('mfd-lang')) ? get('mfd-lang') : 'en', whole = get('mfd-lang-whole') !== 'off', say = () => undefined, book = null, eye = null; const first = new WeakMap();
  const SKIP = 'script,style,code,pre,svg,textarea,option,.katex,[data-nolang]', BLOCK = /^(H[1-6]|P|LI|DT|DD|BLOCKQUOTE)$/;
  function one(n) { const p = n.parentElement; if (!p || p.closest(SKIP)) return; const src = first.has(n) && first.get(n)[1] === n.data ? first.get(n)[0] : n.data, t = /[A-Za-z]{2}/.test(src) && say(src); if (!t) return; const out = src.match(/^\s*/)[0] + t + src.match(/\s*$/)[0]; if (out === n.data) return; first.set(n, [src, out]); n.data = out; p.lang = google(cur); p.setAttribute('translate', 'no'); p.classList.add('notranslate'); if (BLOCK.test(p.tagName)) p.dir = RTL.test(cur) ? 'rtl' : 'ltr'; }
  function walk(r) { if (r.nodeType === 3) return one(r); if (r.nodeType !== 1 || r.matches(SKIP)) return; const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) L.push(w.currentNode); L.forEach(one); r.querySelectorAll('[placeholder]').forEach(i => { const k = i.dataset.ph ||= i.placeholder, t = say(k); if (t) i.placeholder = t; }); }
  async function paint() {
    bar(); eye?.disconnect(); if (cur === 'en' || !OWN.some(l => l[0] === cur)) return; const mine = cur;
    try { book ||= await fetch('data/lang.json').then(r => r.json()); } catch (e) { return; } if (mine !== cur) return; say = words(book, cur); walk(document.body); bar();
    eye = new MutationObserver(M => { for (const m of M) m.type === 'characterData' ? one(m.target) : m.addedNodes.forEach(walk); }); eye.observe(document.body, { childList: true, characterData: true, subtree: true });
  }
  const theme = () => { const t = window.Look && Look.now; return t && t !== 'auto' ? t : ''; };
  /* can Google Translate be reached from here? Asked only after the click. */
  const reach = () => { const c = new AbortController(), t = setTimeout(() => c.abort(), 6000); return fetch(GOOG + 'data/site.json?_x_tr_sl=en&_x_tr_tl=ur', { mode: 'no-cors', signal: c.signal }).finally(() => clearTimeout(t)); };
  let hint = '';
  function open(c) { const to = address(c, location.hash, theme()); if (proxied) { location.href = to; return; } if (!atHome) { window.open(to, '_blank', 'noopener'); return; } hint = 'wait'; bar(); reach().then(() => { location.href = to; }, () => { hint = 'off'; bar(); }); }
  function choose(c) {
    put('mfd-lang', c); if (c === 'en') { if (proxied) location.href = HOME + (theme() ? '?theme=' + theme() : '') + location.hash; else if (cur !== 'en') location.reload(); return; }
    cur = c; hint = ''; try { sessionStorage.removeItem('mfd-lbar'); } catch (e) { } if (!proxied) paint(); if (whole || proxied || MORE.some(l => l[0] === c)) open(c); sync();
  }
  /* one line above the page: what is translated and by whom */
  function bar() {
    const b = document.getElementById('lbar'); if (!b) return; let shut = false; try { shut = sessionStorage.getItem('mfd-lbar') === 'x'; } catch (e) { } if (cur === 'en' || shut) { b.hidden = true; return; } const l = by(cur), t = k => say('@' + k);
    b.hidden = false; b.lang = google(cur); b.dir = RTL.test(cur) ? 'rtl' : 'ltr'; const own = !!t('bar');
    const text = proxied ? t('by') || 'Translated automatically by Google. Words can be wrong; the English text counts.' : hint === 'off' ? t('off') || 'Google Translate cannot be reached from here. Your browser can also translate the page.' : own ? t('bar') : 'This website is written in English.';
    b.replaceChildren(el('span', { text }), proxied ? el('button', { type: 'button', class: 'lgo', lang: 'en', text: 'English', onclick: () => choose('en') }) : el('button', { type: 'button', class: 'lgo', text: hint === 'wait' ? '…' : own ? t('go') : `Whole page: ${l[1]}`, onclick: () => open(cur) }), el('button', { type: 'button', class: 'lx', 'aria-label': 'Close this line', text: '×', onclick: () => { try { sessionStorage.setItem('mfd-lbar', 'x'); } catch (e) { } b.hidden = true; } }));
  }
  let sync = () => { };
  function mount() {
    const host = document.querySelector('[data-lang]'); if (!host) return;
    const name = el('span', {}), b = el('button', { type: 'button', class: 'tbtn', 'aria-expanded': 'false', 'aria-label': 'Choose a language', title: 'Choose a language' }); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12H21M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z"/></svg>'; b.append(name);
    const m = el('div', { class: 'themes langs', role: 'radiogroup', 'aria-label': 'Language of the website', 'data-nolang': '', translate: 'no' }); m.hidden = true; const item = ([c, n, e]) => el('button', { type: 'button', role: 'radio', 'data-c': c, lang: google(c), onclick: () => { show(false); choose(c); } }, el('b', { text: n }), n !== e && el('small', { lang: 'en', text: e }));
    const tick = el('input', { type: 'checkbox' }); tick.checked = whole; tick.onchange = () => { whole = tick.checked; put('mfd-lang-whole', whole ? 'on' : 'off'); };
    m.append(el('h4', { text: 'Language' }), ...OWN.map(item), el('h4', { text: 'More, by Google only' }), ...MORE.map(item), el('label', {}, tick, ' Translate the long texts too'), el('p', { class: 'credit', text: 'Menus and titles: written by Claude, an AI. Long texts: Google Translate, which then sees the pages that you open. Please do not sign in there.' }));
    const show = v => { m.hidden = !v; b.setAttribute('aria-expanded', v); if (v) document.dispatchEvent(new CustomEvent('mfd-menu')); }; b.onclick = () => show(m.hidden); document.addEventListener('pointerdown', e => { if (!host.contains(e.target)) show(false); }); host.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); b.focus(); } });
    sync = () => { name.textContent = by(cur)[1]; name.lang = google(cur); m.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-checked', x.dataset.c === cur)); }; sync(); host.setAttribute('translate', 'no'); host.classList.add('notranslate'); host.append(b, m);
    if (proxied) { document.documentElement.classList.toggle('mfd-rtl', RTL.test(cur)); /* accounts belong to the real address, never to the translated copy */ document.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (a && /(^|\/)account\//.test(a.getAttribute('href'))) { e.preventDefault(); location.href = HOME + 'account/'; } }, true); }
    paint();
  }
  window.Lang = { choose, get now() { return cur; } };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mount) : mount();
})();
