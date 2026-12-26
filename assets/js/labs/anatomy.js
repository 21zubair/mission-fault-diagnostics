/* Loads the 3D viewer only when a page needs it. */
Lab.define('anatomy', async (host, data) => {
  host.classList.add('lab', 'ana'); host.innerHTML = '<p class="wait">Loading the 3D model…</p>';
  try { const [v, d] = await Promise.all([import(new URL('assets/js/anatomy/viewer.js', document.baseURI).href), App.anatomy ??= fetch('data/anatomy.json', { cache: 'no-cache' }).then(r => r.json())]); if (host.isConnected) await v.mount(host, d.components.find(c => c.id === data.kind), d); }
  catch (e) { console.error(e); host.innerHTML = '<p class="wait">The 3D model could not start. It needs a browser with WebGL. The fault descriptions below still work.</p>'; }
});
Lab.define('gallery', async (host, data) => {
  host.classList.add('lab', 'ana'); host.innerHTML = '<p class="wait">Loading the 3D models…</p>';
  try { const [v, d] = await Promise.all([import(new URL('assets/js/anatomy/gallery.js', document.baseURI).href), App.types ??= fetch('data/types.json', { cache: 'no-cache' }).then(r => r.json())]); if (host.isConnected) await v.mount(host, data.kind, d[data.kind]); }
  catch (e) { console.error(e); host.innerHTML = '<p class="wait">The 3D models could not start. They need a browser with WebGL. The tables below still work.</p>'; }
});
