"""The Python library against the website's reference values, against files in several formats, and on cases with a known answer."""
import json, os, sys, unittest
try:
    import numpy as np, scipy
except ImportError:
    raise unittest.SkipTest('numpy and scipy are not installed')
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, os.path.join(ROOT, 'code', 'python'))
import faultlab as fl
REF = json.load(open(os.path.join(HERE, 'features.reference.json'))); REC = {r['id']: r for r in json.load(open(os.path.join(ROOT, 'data/real/mfpt.json')))['records']}; T = json.load(open(os.path.join(HERE, 'files/truth.json')))
def wav(i): x, fs = fl.load(os.path.join(ROOT, f'data/real/mfpt/{i}.wav')); return x * 32768 * REC[i]['scale'], fs

class Features(unittest.TestCase):
    def test_same_as_the_website(self):
        for i, ref in REF.items():
            x, fs = wav(i); f = fl.features(x[4096:8192], 24414, bpfo=81.125, bpfi=118.875, band=(2000, 6000)); self.assertEqual(set(f), set(ref))
            for k, v in ref.items(): self.assertLess(abs(f[k] - v), 1e-6 * max(1, abs(v)), f'{i} {k}: {f[k]} {v}')
    def test_known_answers(self):
        t = np.arange(4096) / 4096; f, a = fl.spectrum(3 * np.sin(2 * np.pi * 200 * t), 4096); self.assertAlmostEqual(a[200], 3, 6)
        b = fl.bearing_frequencies(8, .235, 1.245, 0, 25); self.assertAlmostEqual(b['BPFO'], 81.125, 1); self.assertAlmostEqual(b['BPFI'], 118.875, 1)
        r = np.random.default_rng(1).normal(size=6000); self.assertGreater(fl.permutation_entropy(r), .99); self.assertEqual(fl.permutation_entropy(np.arange(100.)), 0); self.assertGreater(fl.dispersion_entropy(r), .98); self.assertLess(fl.lempel_ziv(np.sin(np.arange(4096) * .1)), .15); self.assertAlmostEqual(fl.lempel_ziv(r), 1, 1)
        k = fl.time_features(r); self.assertAlmostEqual(k['kurtosis'], 3, 0); self.assertAlmostEqual(k['crest'], np.abs(r).max() / np.sqrt((r ** 2).mean()))
        self.assertAlmostEqual(fl.sample_entropy(r[:3000], 2, .2), 2.19, 1)                     # -ln P(|N(0, 2)| <= .2) for independent samples
    def test_multiscale(self):
        r = np.random.default_rng(2); w = fl.multiscale_dispersion_entropy(r.normal(size=20000), 8, 2, 6); self.assertTrue((np.diff(w) < 0).all())      # white noise falls with scale
        x = r.normal(size=(8000, 1)); self.assertAlmostEqual(fl.multivariate_dispersion_entropy(x, 2, 4), fl.dispersion_entropy(x[:, 0], 2, 4), 12)      # one channel: the ordinary definition
        same = np.repeat(x, 3, 1); other = r.normal(size=(8000, 3)); self.assertLess(fl.multivariate_dispersion_entropy(same, 2, 4), fl.multivariate_dispersion_entropy(other, 2, 4) - .05)   # copies hold less information
        self.assertEqual(len(fl.multivariate_multiscale_dispersion_entropy(other, 5)), 5)

class Loading(unittest.TestCase):
    def test_formats(self):
        d = os.path.join(HERE, 'files/'); near = lambda a, b, e=1e-9: self.assertLess(np.abs(np.asarray(a) - np.asarray(b)).max(), e); y = np.array(T['y'])
        near(fl.load(d + 'plain.mat')[0], T['x']); near(fl.load(d + 'packed.mat', column='bearing.gs')[0], T['x'], 1e-6); near(fl.load(d + 'c.npy', channel=1)[0], y[:, 1]); near(fl.load(d + 'time.csv', channel=2)[0], y[:, 1]); near(fl.load(d + 'ims', channel=0, delimiter='\t')[0], y[:, 0], 6e-4)
        x, fs = fl.load(d + 's16.wav', channel=1); self.assertEqual(fs, 12000); near(x * 32768, np.array(T['i16'])[:, 1]); x, rpm = fl.load_cwru(d + 'plain.mat'); near(x, T['x']); self.assertEqual(rpm, 1796); g, sr, rate, load = fl.load_mfpt(d + 'packed.mat'); self.assertEqual((sr, rate, load), (97656, 25, 270)); self.assertEqual(fl.windows(np.arange(100), 30, 10).shape, (8, 30))
if __name__ == '__main__': unittest.main()
