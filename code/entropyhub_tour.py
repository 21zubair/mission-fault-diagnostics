"""All 20 base entropies of EntropyHub on four simulated bearings.   pip install EntropyHub

EntropyHub: M. W. Flood and B. Grimm, PLoS ONE 16(11): e0259448, 2021. https://www.entropyhub.xyz
The same function names work in MATLAB, for example  Samp = SampEn(Sig, 'm', 2);
"""
import numpy as np
import EntropyHub as EH
from signals import simulate_bearing

np.NaN = np.nan                                      # EntropyHub 2.0 still uses the old name, which NumPy 2 removed
last = lambda v: float(np.atleast_1d(v)[-1])
TOUR = {
    "ApEn": lambda x: last(EH.ApEn(x)[0]), "SampEn": lambda x: last(EH.SampEn(x)[0]), "FuzzEn": lambda x: last(EH.FuzzEn(x)[0]),
    "K2En": lambda x: last(EH.K2En(x)[0]), "PermEn": lambda x: last(EH.PermEn(x, m=4)[0]) / np.log2(24), "CondEn": lambda x: last(EH.CondEn(x)[0]),
    "DistEn": lambda x: last(EH.DistEn(x)[0]), "SpecEn": lambda x: last(EH.SpecEn(x)[0]), "DispEn": lambda x: last(EH.DispEn(x, Norm=True)[0]),
    "SyDyEn": lambda x: last(EH.SyDyEn(x)[0]), "IncrEn": lambda x: last(EH.IncrEn(x)), "CoSiEn": lambda x: last(EH.CoSiEn(x)[0]),
    "PhasEn": lambda x: last(EH.PhasEn(x)), "SlopEn": lambda x: last(EH.SlopEn(x)), "BubbEn": lambda x: last(EH.BubbEn(x, m=4)[0]),
    "GridEn": lambda x: last(EH.GridEn(x)[0]), "EnofEn": lambda x: last(EH.EnofEn(x)[0]), "AttnEn": lambda x: last(EH.AttnEn(x)[0]),
    "RangEn": lambda x: last(EH.RangEn(x)[0]), "DivEn": lambda x: last(EH.DivEn(x)[0]),
}

if __name__ == "__main__":
    kinds = ("none", "outer", "inner", "ball")
    runs = {k: [simulate_bearing(k, seconds=0.17, size=1.5, noise=0.2, seed=s)[1][:2000] for s in range(3)] for k in kinds}
    print(f"{'function':10s}" + "".join(f"{k:>9s}" for k in kinds) + "   (mean of 3 signals, 2000 samples each)")
    for name, f in TOUR.items():
        print(f"{name:10s}" + "".join(f"{np.mean([f(x) for x in runs[k]]):9.3f}" for k in kinds))
