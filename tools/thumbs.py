#!/usr/bin/env python3
"""Pictures of 3D models: hangar/thumbs/<id>.webp, and a large look at each model from three sides in /tmp/look-<id>.png for checking by eye.
   pip install playwright pillow; playwright install chromium
   python3 tools/thumbs.py sco2 chiller"""
import base64, http.server, io, sys, threading, functools
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
R = Path(__file__).resolve().parent.parent
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start()
MAKE = '''async () => { const { Viewer } = await import('./viewer.js'); const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;top:0;width:640px;height:400px;z-index:99;background:#fff'; document.body.append(d); window.V = new Viewer(d, { keep: true, labels: '', spin: false, mode: 'blue', pad: 1.0 }); }'''
THUMB = '''async i => { V.mode = 'blue'; V.load(i); V.spotList = []; V.zoomTo = V.zoomNow = 1.22; await new Promise(r => setTimeout(r, 300)); const c = document.createElement('canvas'); c.width = 640; c.height = 400; const x = c.getContext('2d'); x.drawImage(V.canvas, 0, 0, 640, 400); const D = x.getImageData(0, 0, 640, 400), a = D.data; for (let k = 0; k < a.length; k += 4) { const L = (a[k] * .3 + a[k + 1] * .59 + a[k + 2] * .11) / 255; a[k + 3] = Math.round(a[k + 3] * Math.min(1, (1 - L) * 1.75)); a[k] = a[k + 1] = a[k + 2] = 0; } x.putImageData(D, 0, 0); const o = document.createElement('canvas'); o.width = 320; o.height = 200; const y = o.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, 320, 200); return o.toDataURL('image/webp', .7); }'''
LOOK = '''async ([i, mode, a]) => { V.mode = mode; V.load(i); const s = Math.sin(a / 2), q = V.q.clone(); q.set(0, s, 0, Math.cos(a / 2)); V.q.multiply(q); V.kick(); await new Promise(r => setTimeout(r, 500)); const c = document.createElement('canvas'); c.width = 640; c.height = 400; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 400); x.drawImage(V.canvas, 0, 0, 640, 400); return c.toDataURL('image/png'); }'''
pic = lambda u: base64.b64decode(u.split(',')[1])
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']); g = b.new_page(viewport={'width': 1300, 'height': 760}, reduced_motion='reduce'); bad = []
    g.on('pageerror', lambda e: bad.append(str(e)[:300])); g.goto(f'http://127.0.0.1:{srv.server_port}/hangar/?theme=gh-light#part-ball'); g.wait_for_timeout(2000); g.evaluate(MAKE)
    for i in sys.argv[1:]:
        (R / 'hangar/thumbs' / f'{i}.webp').write_bytes(pic(g.evaluate(THUMB, i))); o = Image.new('RGB', (1920, 800))
        for r, mode in enumerate(('solid', 'xray')):
            for k, a in enumerate((0, 1.6, 3.4)): o.paste(Image.open(io.BytesIO(pic(g.evaluate(LOOK, [i, mode, a])))), (k * 640, r * 400))
        o.save(f'/tmp/look-{i}.png'); print(i, 'ok')
    b.close(); print('errors:', bad or 'none'); sys.exit(bool(bad))
