"""The study in Python must give the numbers of the Workbench."""
import contextlib, io, json, os, sys, tempfile, unittest
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, "..", "code", "study"))
try:
    import numpy as np
    import fault_study as fs
except ImportError: np = None
REF = json.load(open(os.path.join(H, "study.reference.json"), encoding="utf-8"))


@unittest.skipUnless(np, "numpy and scipy are not installed")
class Study(unittest.TestCase):
    @classmethod
    def setUpClass(c):
        with tempfile.TemporaryDirectory() as t, contextlib.redirect_stdout(io.StringIO()): c.r = fs.study(fs.demo(), per_file=15, out=t); c.files = set(os.listdir(t))

    def test_features_of_one_window(self):
        i = REF["window"]; name, cls, rate, X = fs.demo()[i // 15]; x = X[0] - X[0].mean(); a = (i % 15) * (len(x) // 2048) // 15 * 2048
        got = fs.window_features(x[a:a + 2048], rate, ("scale", "hier", "band", "env")); self.assertEqual(set(got), set(REF["features"]))
        for k, v in REF["features"].items(): self.assertLess(abs(got[k][0] - v), 1e-6 * max(1, abs(v)), k)

    def test_whole_study(self):
        self.assertEqual(len(self.r["names"]), REF["count"]); mine = {n: s for _, n, _, s in self.r["ablation"]}
        for name, n, folds in REF["ablation"]: np.testing.assert_allclose(mine[name], folds, atol=1e-9, err_msg=name)

    def test_files(self): self.assertTrue({"features.csv", "sequence.csv", "ablation.csv", "ablation.tex"} <= self.files)


if __name__ == "__main__": unittest.main()
