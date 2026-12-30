import json, sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent / "tools"))
import novelty as n


class Novelty(unittest.TestCase):
    def test_title(self):
        r = n.read("A lightweight graph attention network for bearing fault diagnosis under strong noise")
        self.assertEqual(r["i"][:2], ["attention", "graph"]); self.assertIn("light", r["i"]); self.assertEqual(r["g"][0], "noise"); self.assertNotIn("a", r)
        self.assertNotIn("cnn", n.read("An adaptive deconvolution for bearing signals").get("i", []))
        self.assertNotIn("transformer", n.read("Oil analysis of a power transformer").get("i", []))
        self.assertEqual(n.read("Fault diagnosis of gears: a review of deep learning")["i"][0], "review")

    def test_abstract(self):
        a = "<jats:p>Existing graph networks need many labels. This paper proposes a wavelet kernel for small samples. Compared with transformers it is quicker. An accuracy of 98.4% is reached on the CWRU data and 91% on XJTU-SY. Ablation tests and unseen bearings are included. The code is available at https://github.com/x/y.</jats:p>"
        r = n.read("A new kernel for bearings", a)
        self.assertIn("wavelet", r["i"]); self.assertNotIn("graph", r["i"]); self.assertNotIn("transformer", r["i"])   # words about others do not count
        self.assertEqual(r["d"], ["CWRU bearings", "XJTU-SY bearings"]); self.assertEqual(r["r"], 98.4); self.assertEqual(set(r["c"]), {"ablation", "unseen", "code"}); self.assertEqual(r["a"], 1)
        self.assertNotIn("kernel", json.dumps(r))   # only codes are kept, never a sentence

    def test_fill(self):
        P = [dict(title="Wavelets for gears", url="https://doi.org/10.1/AB"), dict(title="Done", url="https://doi.org/10.1/c", nov=dict(v=n.VERSION)), dict(title="Graph network for pumps", url="https://arxiv.org/abs/2612.1")]
        asked = []

        def get(u):
            asked.append(u)
            if "crossref" in u:
                return json.dumps(dict(message=dict(items=[dict(DOI="10.1/ab", abstract="We propose a transformer.")])))
            raise OSError("silent")
        n.fill(P, get, pause=0, say=lambda *a: None)
        self.assertEqual(P[0]["nov"]["i"], ["wavelet", "transformer"]); self.assertEqual(P[1]["nov"], dict(v=n.VERSION)); self.assertEqual(P[2]["nov"]["i"], ["graph"]); self.assertEqual(len(asked), 2)


if __name__ == "__main__":
    unittest.main()
