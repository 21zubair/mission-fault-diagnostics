import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))
import find_news as n

RSS = b"""<?xml version="1.0"?><rss><channel><title>X</title><item><title>Pump &amp;amp; <![CDATA[<b>turbine</b>]]></title><link>http://a.org/1</link><pubDate>Tue, 29 Dec 2026 10:00:00 GMT</pubDate></item><item><title>No link</title><pubDate>Tue, 29 Dec 2026 10:00:00 GMT</pubDate></item></channel></rss>"""
ATOM = b"""<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Reactor</title><link rel="self" href="https://b.org/x"/><link href="https://b.org/2"/><published>2026-12-28T08:00:00Z</published></entry></feed>"""

class News(unittest.TestCase):
    def test_both_kinds_of_feeds(self):
        self.assertEqual(n.read(RSS), [["Pump & turbine", "https://a.org/1", 1798538400]])
        self.assertEqual(n.read(ATOM), [["Reactor", "https://b.org/2", 1798444800]])

    def test_times(self):
        self.assertEqual(n.when("nonsense"), 0)
        self.assertEqual(n.when("Tue, 29 Dec 2026 11:00:00 +0100"), 1798538400)

    def test_merge(self):
        now = 1798538400
        L = n.merge([["Old", "https://a/1", now - 50 * 86400], ["A", "https://a/2", now - 100]], [["a", "https://a/3", now - 50], ["Later", "https://a/4", now + 9 * 86400]], now)
        self.assertEqual(L, [["a", "https://a/3", now - 50]])

    def test_a_dangerous_file_is_refused(self):
        with self.assertRaises(ValueError):
            n.read(b'<!DOCTYPE x [<!ENTITY a "b">]><rss/>')

if __name__ == "__main__":
    unittest.main()
