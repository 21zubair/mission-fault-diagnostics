// Camera and hand tracking. Nothing is loaded and no camera is used until start() is called.
import { Control } from './gestures.js';
export const LINKS = [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]];
const POSES = {
  pinch: [[30,58],[20,52],[14,43],[12,34],[14,26],[24,36],[20,28],[16,24],[14,25],[31,34],[31,22],[31,14],[31,8],[38,36],[40,24],[41,17],[42,11],[44,40],[48,31],[50,25],[52,20]],
  point: [[30,58],[21,53],[17,46],[20,41],[26,40],[23,36],[22,24],[21,15],[21,7],[30,35],[31,29],[31,36],[30,40],[36,37],[37,32],[37,38],[36,42],[42,41],[43,36],[42,41],[41,45]],
  open: [[30,58],[20,52],[13,44],[7,38],[2,33],[22,34],[18,22],[16,14],[14,7],[30,32],[30,19],[30,11],[30,3],[38,34],[41,22],[43,14],[45,8],[44,39],[50,30],[54,25],[58,20]],
  fist: [[30,58],[21,53],[17,46],[21,41],[28,41],[23,35],[22,29],[23,36],[24,40],[30,33],[30,27],[30,35],[30,40],[37,35],[37,29],[37,37],[36,41],[43,39],[44,33],[43,39],[42,43]] };
const hand = p => LINKS.map(c => `<path d="M${c.map(i => POSES[p][i].join(' ')).join('L')}"/>`).join('');
export const guide = [['pinch','Pinch and move','Turn'],['two','Pinch with both','Zoom'],['point','Point','Name a part'],['open','Open hand, hold','Take apart'],['fist','Fist, hold','Put together']]
  .map(([p, a, b]) => `<li><svg aria-hidden="true" viewBox="0 0 ${p === 'two' ? 128 : 60} 62">${p === 'two' ? `<g>${hand('pinch')}</g><g transform="translate(128 0) scale(-1 1)">${hand('pinch')}</g>` : hand(p)}</svg><b>${a}</b><span>${b}</span></li>`).join('');

const FILES = new URL('../assets/vendor/hands/', import.meta.url).href;
const script = () => self.Hands ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = FILES + 'hands.js'; s.onload = ok; s.onerror = () => { s.remove(); no(new Error('hands.js')); }; document.head.append(s); });

export function setup({ on, video, feed, show, say, idle, control = new Control(on), found, extra, want = { hands: true } }) {
  const c = feed.getContext('2d'); let tracker = null, stream = null;
  function result(r) {
    const W = feed.width, H = feed.height, ratio = (video.videoWidth || 4) / (video.videoHeight || 3);
    c.clearRect(0, 0, W, H); c.save(); c.translate(W, 0); c.scale(-1, 1); c.globalAlpha = .7; if (r.image) c.drawImage(r.image, 0, 0, W, H); c.restore();
    const hands = (r.multiHandLandmarks || []).map((l, i) => { l = l.map(p => ({ x: 1 - p.x, y: p.y, z: p.z })); return { id: (r.multiHandedness?.[i]?.label || i) + '', l, shape: l.map(p => ({ x: p.x, y: p.y / ratio, z: p.z })) }; });   // shape in square units, or a wide camera would squash the hand
    if (hands.length === 2 && hands[0].id === hands[1].id) hands[1].id += '2';
    found?.(hands, ratio);
    c.lineWidth = 2.5; c.strokeStyle = '#fff'; c.fillStyle = '#ffb347';
    for (const { l } of hands) { c.beginPath(); for (const q of LINKS) q.forEach((i, j) => c[j ? 'lineTo' : 'moveTo'](l[i].x * W, l[i].y * H)); c.stroke(); for (const p of l) { c.beginPath(); c.arc(p.x * W, p.y * H, 3.2, 0, 7); c.fill(); } }
    control.update(hands, performance.now() / 1000);
  }
  function stop() { stream?.getTracks().forEach(t => t.stop()); stream = null; control.update([], performance.now() / 1000); found?.([], 4 / 3); idle(); show('off'); }
  async function ready() { if (tracker) return; await script(); const t = new self.Hands({ locateFile: f => FILES + f }); t.setOptions({ maxNumHands: 2, modelComplexity: 1, minDetectionConfidence: .65, minTrackingConfidence: .6 }); t.onResults(result); await t.initialize(); tracker = t; }
  async function start() {
    if (stream) { if (want.hands && !tracker) { show('load'); try { await ready(); } catch (e) { return fail(e); } show('on'); } return; }
    show('ask');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no camera access'), { name: 'NotAllowedError' });
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
      video.srcObject = stream; await video.play(); show('load');
      if (want.hands) await ready();
      show('on'); say('Keep your hand about 50 cm from the camera, in good light.');
      const mine = stream;
      (async () => { while (stream === mine) { if (video.readyState >= 2 && !document.hidden) { if (want.hands && tracker) await tracker.send({ image: video }); await extra?.(video); } await new Promise(requestAnimationFrame); } })().catch(fail);
    } catch (e) { fail(e); }
  }
  function fail(e) {
    console.warn('hand tracking', e); stop();
    say({ NotAllowedError: 'The camera is blocked. Allow it with the camera icon in the address bar, then press the button again.', NotFoundError: 'No camera was found. Mouse and touch still work.', NotReadableError: 'Another app is using the camera. Close it and try again.' }[e.name] || 'Hand tracking could not start here. Mouse and touch still work.', true);
  }
  return { start, stop, result, get on() { return !!stream; } };
}
