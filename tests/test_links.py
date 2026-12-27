"""The link checker reads addresses out of texts correctly. No network needed."""
import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import check_links as c


class Links(unittest.TestCase):
    def test_clean(self):
        self.assertEqual(c.clean("https://a.org/x)."), "https://a.org/x")
        self.assertEqual(c.clean("https://doi.org/10.1016/0022-460X(84)90595-9"), "https://doi.org/10.1016/0022-460X(84)90595-9")

    def test_same(self):
        self.assertTrue(c.same("http://www.a.org/x/", "https://a.org/x"))
        self.assertFalse(c.same("https://a.org/x", "https://a.org/"))

    def test_collect(self):
        self.assertGreater(len(c.collect()), 900)


if __name__ == "__main__":
    unittest.main()
