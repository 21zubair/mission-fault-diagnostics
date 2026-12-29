// The page "Call for papers": the next open date decides the order, and the calendar file is complete.
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), vm = require('vm'), path = require('path');
const w = {}; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../assets/js/labs/scientists.js'), 'utf8'), { window: w, Lab: { define() {}, el() {} }, App: {}, Date, Math, matchMedia() {} });
const now = new Date('2026-12-29T15:00:00').getTime(), c = (n, ...d) => ({ n, u: 'https://x.org', dates: d.map(x => ({ d: x, w: 'Paper' })) });
test('order of the calls', () => { const L = w.Calls.order([c('over', '2026-12-01'), c('late', '2027-05-01'), c('soon', '2026-11-01', '2027-01-05'), c('none'), c('today', '2026-12-29')], now); assert.deepStrictEqual(Array.from(L, r => r.c.n), ['today', 'soon', 'late', 'over', 'none']); });
test('days left', () => { assert.equal(w.Calls.left('2026-12-29', now), 0); assert.equal(w.Calls.word(w.Calls.left('2026-12-30', now)), 'tomorrow'); assert.equal(w.Calls.left('2027-01-05', now), 7); });
test('calendar', () => { const s = w.Calls.ics(c('A, B', '2099-01-05')); assert.match(s, /DTSTART;VALUE=DATE:20990105\r\n/); assert.match(s, /SUMMARY:Paper: A\\, B/); assert.equal(s.match(/BEGIN:VEVENT/g).length, 1); });
