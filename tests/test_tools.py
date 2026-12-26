"""Run with: python -m unittest discover tests"""
import json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import datetime
import add_paper as ap
import find_papers as fp

CROSSREF = {"message": {"title": ["A <i>Test</i>  Paper"], "author": [{"given": "Zubair", "family": "Ahmed"}, {"given": "Yong-Bo", "family": "Li"}],
            "container-title": ["Some Journal"], "volume": "12", "issue": "3", "page": "1-9", "published": {"date-parts": [[2026, 5]]}}}
BODY = "### DOI or link\n\nhttps://doi.org/10.1000/abc.1\n\n### Topic\n\nentropy, signal\n\n### Type\n\nreview\n\n### What it shows\n\nIt $(rm -rf /) works.\n"


class T(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        src = json.loads(ap.FILE.read_text(encoding="utf-8"))
        self.old, ap.FILE = ap.FILE, Path(self.tmp.name) / "papers.json"
        ap.FILE.write_text(json.dumps({"updated": "", "topics": src["topics"], "papers": []}), encoding="utf-8")
        self.fetch, ap.fetch = ap.fetch, lambda u: CROSSREF

    def tearDown(self):
        ap.FILE, ap.fetch = self.old, self.fetch
        self.tmp.cleanup()

    def test_doi(self):
        self.assertEqual(ap.find_doi("https://doi.org/10.1016/j.ymssp.2026.114640."), "10.1016/j.ymssp.2026.114640")
        self.assertEqual(ap.find_doi("https://arxiv.org/pdf/2504.01373v2"), "10.48550/arXiv.2504.01373")
        self.assertIsNone(ap.find_doi("hello"))

    def test_issue(self):
        ap.from_issue(BODY)
        p = ap.load()["papers"][0]
        self.assertEqual((p["title"], p["authors"], p["year"], p["venue"]), ("A Test Paper", "Z. Ahmed, Y. B. Li", 2026, "Some Journal 12(3), 1-9"))
        self.assertEqual((p["topics"], p["kind"]), (["entropy", "signal"], "review"))
        ap.from_issue(BODY)
        self.assertEqual(len(ap.load()["papers"]), 1, "no duplicates")

    def test_unknown_topic(self):
        with self.assertRaises(SystemExit):
            ap.add("10.1000/abc.1", ["nonsense"], "method", "")


class Finder(unittest.TestCase):
    def test_relevant(self):
        for t in ["Generalizing Bearing Fault Diagnosis to Physically Unseen Bearings", "Concept drift in gearbox condition monitoring", "Remaining useful life prediction of aero-engines", "Building a benchmark for rotating machinery fault diagnosis"]:
            self.assertTrue(fp.relevant(t), t)
        for t in ["Bearing capacity of piles near a fault", "Normal fault growth in a rift basin", "Software fault prediction", "Corrigendum to: Bearing fault diagnosis", "Inverter fault diagnosis in motor drives", "Bearing design with low friction"]:
            self.assertFalse(fp.relevant(t), t)

        self.assertTrue(fp.relevant("Fault Diagnosis Under Unknown Operating Conditions", "preprint"))
        self.assertFalse(fp.relevant("Fault Diagnosis Under Unknown Operating Conditions", "journal"))

    def test_label(self):
        x = fp.label("Multiscale dispersion entropy for planetary gearbox fault diagnosis: a review")
        self.assertEqual((x["kind"], x["topics"], x["machines"]), ("review", ["entropy"], ["gearbox", "planetary"]))

    def test_merge(self):
        day = datetime.date(2026, 12, 26)
        new = lambda n, date="2026-12-20": dict(title=f"Bearing fault diagnosis {n}", url=f"https://doi.org/10.1/{n}", date=date)
        once, fresh = fp.merge([], [new(1), new(1), new(2), new(3, "2026-01-01")], [new(2)], day)
        self.assertEqual([p["title"][-1] for p in once], ["1"], "no duplicates, nothing from the library, nothing old")
        again, fresh = fp.merge(once, [new(1)], [], day)
        self.assertEqual((again, fresh), (once, []), "a second run changes nothing")
        self.assertEqual(fp.merge(once, [], [new(1)], day)[0], [], "a paper that moved to the library leaves the list")
