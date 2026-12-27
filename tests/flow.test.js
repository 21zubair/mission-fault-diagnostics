const test = require('node:test'), assert = require('node:assert'), F = require('../assets/js/flow.js');
/* a cylinder in a flow at Re = 100: textbook drag about 1.3 to 1.5 and Strouhal number about 0.16 to 0.17 without walls; our channel is narrow, so both are a little higher */
test('cylinder: drag and vortex frequency are near the known values', () => {
  const D = 12, u = .1, S = F.create(190, 100, u, u * D / 100, 0); S.solid(F.disc(44, 50.3, D / 2)); S.reset(); for (let i = 0; i < 3600; i++) S.step();
  let fx = 0; const L = []; for (let i = 0; i < 3000; i++) { S.step(); fx += S.fx; L.push(S.fy); } const cd = fx / 3000 / (.5 * u * u * D); let up = []; for (let i = 1; i < L.length; i++) if (L[i - 1] < 0 && L[i] >= 0) up.push(i); const st = (up.length - 1) / (up[up.length - 1] - up[0]) * D / u;
  console.log('Cd', cd.toFixed(3), 'St', st.toFixed(3)); assert.ok(cd > 1.25 && cd < 1.75); assert.ok(st > .155 && st < .2);
});
test('a wing with its nose up is lifted, and more at a larger angle', () => { const lift = a => { const c = 44, u = .1, S = F.create(160, 84, u, u * c / 500, .12); S.solid(F.airfoil(38, 42, c, a, '')); S.reset(); let s = 0; for (let i = 0; i < 3600; i++) { S.step(); if (i >= 2000) s -= S.fy; } return s / 1600 / (.5 * u * u * c); }; const a = lift(0), b = lift(8); console.log('Cl', a.toFixed(2), b.toFixed(2)); assert.ok(b > a + .2 && b > .3); });
