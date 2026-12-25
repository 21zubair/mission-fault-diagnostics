"""Run with: python -m unittest discover tests"""
import json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import add_paper as ap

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
