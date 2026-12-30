import datetime, sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent / "tools"))
import find_making as f, find_plants

class Making(unittest.TestCase):
    def test_titles(self):
        for t in ("Surface integrity of carburized gears after hard skiving", "In-situ monitoring of grinding burn in bearing rings", "Laser powder bed fusion of a closed impeller", "Defects of vacuum infusion in wind turbine blades"):
            self.assertTrue(f.fits("make", t), t)
        for t in ("Fault diagnosis of rolling bearings with graph networks", "Additive manufacturing of bone implants with bearing surfaces", "Grinding of coffee", "Load-bearing concrete walls, a casting method", "Bearing fault diagnosis in machines of a manufacturing line", "Mesin grinding camshaft untuk produksi"):
            self.assertFalse(f.fits("make", t), t)
    def test_more(self):
        today = datetime.date(2026, 12, 31); ask = lambda w, since, rows: [dict(title="Hobbing of large gears with coated tools", authors="A", venue="V", url="https://doi.org/1", date="2026-12-20", source="x"), dict(title="Bridges", authors="A", venue="V", url="u", date="2026-12-20", source="x")]
        out = f.more({}, ask, "2026-12-01", today, pause=0); self.assertEqual([p["title"] for p in out["make"]], ["Hobbing of large gears with coated tools"]); self.assertIn("mech", find_plants.FAMILIES)

if __name__ == "__main__": unittest.main()
