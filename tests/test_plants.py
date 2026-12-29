import datetime, sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent / "tools"))
import find_plants as f

class Plants(unittest.TestCase):
    def test_titles(self):
        for fam, t in (("power", "State of health estimation for lithium-ion batteries"), ("chem", "Fault detection in the Tennessee Eastman process"), ("atom", "Fault diagnosis of a nuclear power plant with graph networks"), ("chip", "Remaining useful life prediction of IGBT modules"), ("quant", "Tracking calibration drift of superconducting qubits"), ("mech", "Detecting valve stiction in control loops: fault diagnosis")):
            self.assertTrue(f.fits(fam, t), t)
        for fam, t in (("mech", "Aortic valve disease diagnosis"), ("power", "A new electrolyte for lithium batteries"), ("chem", "Diagnosis of plant disease from leaf images"), ("quant", "Quantum gravity")):
            self.assertFalse(f.fits(fam, t), t)
    def test_merge(self):
        today = datetime.date(2026, 12, 29); p = lambda t, d: dict(title=t, authors="A", venue="V", url="u", date=d, source="x")
        out = f.merge({"power": [p("Battery fault diagnosis one", "2026-12-01"), p("Battery fault diagnosis old", "2026-01-01")]}, {"power": [p("Battery fault  diagnosis ONE", "2026-12-20"), p("Battery fault diagnosis two", "2026-12-28")]}, today)
        self.assertEqual([x["title"] for x in out["power"]], ["Battery fault diagnosis two", "Battery fault diagnosis one"]); self.assertEqual(set(out), set(f.FAMILIES))

if __name__ == "__main__": unittest.main()
