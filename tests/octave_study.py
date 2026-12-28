"""Does fault_study.m give the numbers of the Workbench? Needs GNU Octave and about 3 minutes:  python tests/octave_study.py [path of octave-cli]"""
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy.io import loadmat
H = os.path.dirname(os.path.abspath(__file__)); T = tempfile.mkdtemp(); m = os.path.join(T, "o.mat"); fix = lambda t: t.replace("\u2013", "-")
code = f"addpath('{os.path.join(H, '..', 'code', 'matlab')}'); R = fault_study('', [], 'per_file', 15, 'out', '{T}'); R = struct('v', {{strjoin(R.variants, '|')}}, 'A', R.ablation, 'x', R.X, 'n', {{strjoin(R.names, '|')}}); save('-v7', '{m}', '-struct', 'R');"
subprocess.run([sys.argv[1] if len(sys.argv) > 1 else "octave-cli", "--no-gui", "--quiet", "--eval", code], check=True, stdout=subprocess.DEVNULL)
R, O = json.load(open(os.path.join(H, "study.reference.json"), encoding="utf-8")), loadmat(m, squeeze_me=True); n, v = str(O["n"]).split("|"), str(O["v"]).split("|"); F = {fix(k): q for k, q in R["features"].items()}
a = max(abs(O["x"][R["window"], j] - F[k]) / max(1, abs(F[k])) for j, k in enumerate(n)); b = max(np.abs(O["A"][v.index(k)] - np.array(f)).max() for k, _, f in R["ablation"])
assert a < 1e-6 and b < 1e-9, (a, b); print(f"MATLAB file and Workbench agree: {len(n)} features (largest difference {a:.0e}) and {len(R['ablation'])} variants")
