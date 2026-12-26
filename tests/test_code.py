"""Checks the code library in code/. Skipped where numpy and scipy are missing."""
import re, sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "code"))
try:
    import numpy as np
    import scipy  # noqa: F401
except ImportError:
    np = None


class Pages(unittest.TestCase):
    def test_every_code_block_on_the_site_exists(self):
        for page in (ROOT / "content").rglob("*.md"):
            text = page.read_text(encoding="utf-8")
            for f, name in re.findall(r"^\[code:([\w./]+?)(?:#(\w+))?\]$", text, re.M):
                src = (ROOT / "code" / f).read_text(encoding="utf-8")
                if name:
                    self.assertRegex(src, rf"(?m)^(def|class) {name}\b", f"{page.name}: {f}#{name}")
            for f in re.findall(r"^\[out:([\w-]+)\]$", text, re.M):
                self.assertTrue((ROOT / "code/output" / f"{f}.txt").exists(), f"{page.name}: {f}")


@unittest.skipIf(np is None, "numpy and scipy are not installed")
class Library(unittest.TestCase):
    def test_bearing_faults_show_at_their_frequency(self):
        import signals as s
        f = s.bearing_frequencies(9, 0.2, 1.0, 29.95)
        self.assertAlmostEqual(f["BPFO"] + f["BPFI"], 9 * 29.95)
        for fault, rate in (("outer", f["BPFO"]), ("inner", f["BPFI"]), ("ball", 2 * f["BSF"])):
            q, E = s.envelope_spectrum(s.simulate_bearing(fault, seconds=2.0)[1], 12000, 2200, 4200)
            b = (q > 60) & (q < 200)
            self.assertLess(abs(q[b][E[b].argmax()] - rate), 1.5, fault)

    def test_transforms(self):
        import signals as s
        t = np.arange(4096) / 1024
        x = np.sin(2 * np.pi * 50 * t)
        q, A = s.spectrum(x, 1024)
        self.assertAlmostEqual(A.max(), 1, places=2)
        self.assertAlmostEqual(q[A.argmax()], 50, places=1)
        W = s.wavelet_map(x, 1024, [25, 50, 100])
        self.assertEqual(W[:, 1000:3000].mean(1).argmax(), 1)
        y = x + np.sin(2 * np.pi * 5 * t)
        np.testing.assert_allclose(s.emd(y).sum(0), y, atol=1e-9)
        np.testing.assert_allclose(np.sort(s.vmd(y, 2)[1]) * 1024, [5, 50], atol=1.0)
        ang = 3 * t + 0.5 * t ** 2
        g, z = s.order_resample(np.cos(2 * np.pi * 7 * ang), t, ang, 64)
        q, A = s.spectrum(z, 64)
        self.assertAlmostEqual(q[A.argmax()], 7, places=1)

    def test_entropy_limits(self):
        import entropy as e
        r = np.random.default_rng(0)
        noise, tone = r.standard_normal(1500), np.sin(np.arange(1500) * 0.1)
        for f in (e.sample, e.fuzzy, e.permutation, e.dispersion, e.spectral, e.approximate):
            self.assertGreater(f(noise), f(tone), f.__name__)
        self.assertAlmostEqual(e.permutation(np.arange(100.0)), 0)
        self.assertGreater(e.permutation(noise), 0.99)
        self.assertEqual([len(v) for v in e.hierarchical(noise)], [1, 2, 4, 8])
        self.assertAlmostEqual(e.multivariate_dispersion(noise), e.dispersion(noise))

    def test_entropy_matches_entropyhub(self):
        import contextlib, io, warnings
        warnings.simplefilter("ignore")
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                import EntropyHub as EH
        except ImportError:
            self.skipTest("EntropyHub is not installed")
        import entropy as e
        x = np.random.default_rng(1).standard_normal(600).cumsum() * 0.1 + np.random.default_rng(2).standard_normal(600)
        self.assertAlmostEqual(e.sample(x), EH.SampEn(x)[0][-1], places=6)
        self.assertAlmostEqual(e.approximate(x), EH.ApEn(x)[0][-1], places=6)
        self.assertAlmostEqual(e.permutation(x, 4), EH.PermEn(x, m=4)[0][-1] / np.log2(24), places=6)
        self.assertAlmostEqual(e.dispersion(x), float(EH.DispEn(x, Norm=True)[0]), places=6)

    def test_evaluation(self):
        import evaluation as v
        y, p = np.array([0, 0, 1, 1, 2, 2]), np.array([0, 0, 1, 2, 2, 2])
        self.assertAlmostEqual(v.scores(y, p)["accuracy"], 5 / 6)
        self.assertAlmostEqual(v.auc([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]), 0.75)
        lab, grp = np.repeat([0, 1], 40), np.arange(80) // 10
        self.assertEqual(v.leak(v.group_split(lab, grp), grp), 0)
        np.testing.assert_allclose(v.holm([0.01, 0.04, 0.03]), [0.03, 0.06, 0.06])

    def test_prognosis(self):
        import prognosis as p
        a, b, C, m, S = 1e-3, 1e-2, 7e-12, 3.0, 150.0
        exact = (b ** (1 - m / 2) - a ** (1 - m / 2)) / (C * (S * np.sqrt(np.pi)) ** m * (1 - m / 2))
        self.assertAlmostEqual(p.paris_life(a, b, C, m, S) / exact, 1, places=3)
        t = np.arange(200.0)
        h = np.cumsum(0.1 + 0.05 * np.random.default_rng(0).standard_normal(200))
        self.assertAlmostEqual(p.wiener_rul(t, h, h[-1] + 10).mean(), 100, delta=5)
        self.assertEqual(p.phm_score([10], [10]), 0)
        self.assertGreater(p.phm_score([10], [20]), p.phm_score([20], [10]))
        T, c, never = p.best_replacement_age(2.5, 1000, 1, 8)
        self.assertLess(c, never)

    def test_federated_equals_one_site(self):
        import transfer_federated as f
        r = np.random.default_rng(0)
        y = np.repeat([0, 1, 2], 40)
        X = r.standard_normal((120, 3)) * 0.4 + np.eye(3)[y] * 2
        self.assertGreater((f.fedavg(X, y, f.dirichlet_clients(y, 3, 1.0))(X) == y).mean(), 0.9)
        self.assertLess(f.mmd(f.coral(X, X * 3), X * 3), f.mmd(X, X * 3))


if __name__ == "__main__":
    unittest.main()
