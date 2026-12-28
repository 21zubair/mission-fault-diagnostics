/* Keeps the app usable without a connection. Raise VERSION when any listed file changes; tools/check_app.py verifies the list. */
const VERSION = 'trainer-22';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'lessons.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  '../assets/css/site.css', '../assets/css/art.css', '../assets/css/themes.css', '../assets/js/theme.js', '../assets/js/music.js', '../assets/js/dsp.js', '../assets/js/lab.js', '../assets/js/art.js',
  '../assets/js/labs/machines.js', '../assets/js/labs/signals.js', '../assets/js/labs/features.js', '../assets/js/labs/learning.js',
  '../assets/fonts/barlow-latin-400-normal.woff2', '../assets/fonts/barlow-latin-400-italic.woff2', '../assets/fonts/barlow-latin-500-normal.woff2', '../assets/fonts/barlow-latin-600-normal.woff2',
  '../assets/fonts/saira-extra-condensed-latin-600-normal.woff2', '../assets/fonts/saira-semi-condensed-latin-400-normal.woff2', '../assets/fonts/saira-semi-condensed-latin-600-normal.woff2', '../assets/fonts/jetbrains-mono-latin-400-normal.woff2',
  '../assets/vendor/katex/katex.min.js', '../assets/vendor/katex/katex.min.css',
  ...['Main-Regular', 'Main-Bold', 'Main-Italic', 'Math-Italic', 'AMS-Regular', 'Size1-Regular', 'Size2-Regular', 'Size3-Regular', 'Size4-Regular'].map(f => `../assets/vendor/katex/fonts/KaTeX_${f}.woff2`)];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('trainer-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
/* Saved copy first for speed, refreshed in the background for next time. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok && hit) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit; }
    return net;
  }));
});
