"""New datasets and calls for papers: sorting, dates and the reading of the lists."""
import datetime, os, sys, unittest
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tools"))
import find_more as f
DAY = datetime.date(2026, 12, 29)
D = lambda t, u="https://doi.org/10.1/a", d="2026-12-20": dict(title=t, by="", url=u, date=d, at="Zenodo", licence="", mb=0)


class More(unittest.TestCase):
    def test_what_stays(self):
        for t in ("Tapper Rolling Element Bearing Vibration Dataset", "Induction motor fault detection dataset", "Accelerated Degradation of a Planetary Gearbox"): self.assertTrue(f.wanted(t), t)
        for t in ("Load bearing walls and failure", "Knee motor deficits vibration", "Battery degradation of a motor scooter", "A list of trees", "Bearing in mind"): self.assertFalse(f.wanted(t), t)

    def test_merge(self):
        a, b = D("Bearing fault data", "https://doi.org/10.1/A"), D("Code for gearbox fault detection", "https://doi.org/10.1/b", "2026-12-28")
        L, new = f.merge_data([], [a, a, b, D("Bearing Fault Data", "https://doi.org/10.1/c")], set(), DAY); self.assertEqual([x["extra"] for x in L], [True, False]); self.assertEqual(len(new), 2)
        self.assertEqual(f.merge_data(L, [a, b], set(), DAY)[1], []); self.assertEqual(f.merge_data([], [a], {"https://doi.org/10.1/a"}, DAY)[0], [])
        self.assertEqual(f.merge_data([dict(b, date="2020-01-01")], [], set(), DAY)[0], [])

    def test_names(self): self.assertEqual(f.people(["BABU, T", "G", "Anna Berg", "Fourth, X"]), "Babu, Berg")

    def test_calls(self):
        page = '''<rss><item><title>ICPHM 2027 : Prognostics and Health Management</title><link>http://www.wikicfp.com/cfp/servlet/event.showcfp?eventid=1&amp;copyownerid=2</link><description>Prognostics and Health Management [Alexandria, USA] [Jun 7, 2027 - Jun 9, 2027]</description></item></rss>'''
        c = [dict(x, dates=[dict(d=f.deadline('<tr><th>Submission Deadline</th><td align="center"> <span>Feb 1, 2027</span></td></tr>'), w="Submission")]) for x in f.feed(page)]
        self.assertEqual((c[0]["n"], c[0]["where"], c[0]["dates"][0]["d"]), ("ICPHM 2027: Prognostics and Health Management", "Alexandria, USA", "2027-02-01")); self.assertIn("eventid=1&copyownerid=2", c[0]["u"])
        self.assertEqual(f.deadline('<meta name="ROBOTS" content="NOINDEX,NOFOLLOW"><th>Submission Deadline</th><td>Feb 1, 2027</td>'), "")
        page = '<div><a class="t" href="/journal/machines/special_issues/AB12">Fault Diagnosis of Rotating Machinery</a> submission deadline <b>28 Feb 2027</b></div><div><a href="/journal/machines/special_issues/CD34">Robots for Everything in Life</a> submission deadline 30 Oct 2026</div>'
        s = list(f.issues(page, "Machines", "https://www.mdpi.com")); self.assertEqual([x["dates"][0]["d"] for x in s], ["2027-02-28", "2026-10-30"])
        L, new = f.merge_calls([], c + s + s, set(), DAY); self.assertEqual([x["kind"] for x in L], ["conf", "issue"]); self.assertEqual(f.merge_calls(L, [], set(), datetime.date(2027, 2, 2))[0][0]["kind"], "issue")

    def test_date(self): self.assertEqual([f.date(x) for x in ("Jan 5, 2027", "31 August 2027", "TBD")], ["2027-01-05", "2027-08-31", ""])


if __name__ == "__main__": unittest.main()
