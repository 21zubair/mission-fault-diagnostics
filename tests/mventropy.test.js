const test = require('node:test'), assert = require('node:assert'), D = require('../assets/js/dsp.js'), R = require('./mventropy.reference.json');
const X = [R.x, R.y].map(v => Float64Array.from(v)), near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`);
test('multivariate entropies equal the versions with SciPy distances', () => { near(D.mvSample(X, 2, .4), R.mvse); near(D.mvSample(X, 2, .4, 'fuzzy'), R.mvfe); near(D.mvDispersion(X, 2, 5, 1), R.mvde, 2e-3); });
test('pooled order patterns: two equal channels give the value of one', () => near(D.mvPermutation([X[0], X[0]], 3, 1), D.permutation(X[0], 3, 1).norm, 1e-12));
test('sensors that move together are less random together', () => { assert.ok(D.mvDispersion([X[0], X[0]], 2, 5, 1) < D.mvDispersion([X[0], Float64Array.from(X[1]).reverse()], 2, 5, 1)); });
