"""Do the MATLAB files give the same numbers as Python? Needs GNU Octave:  python tests/octave_check.py [path of octave-cli]"""
import json, os, subprocess, sys, tempfile
import numpy as np
from scipy.io import loadmat, savemat
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', 'code', 'python')); import faultlab as fl
rec = {r['id']: r for r in json.load(open(os.path.join(H, '../data/real/mfpt.json')))['records']}; T = tempfile.gettempdir()
X = np.stack([fl.load(os.path.join(H, f'../data/real/mfpt/{i}.wav'))[0][4096:8192] * 32768 * rec[i]['scale'] for i in ('ov3', 'iv5', 'h2')], 1); fs, bo, bi, band = 24414., 81.125, 118.875, (2000., 6000.)
savemat(os.path.join(T, 'octave_in.mat'), dict(X=X, fs=fs, bpfo=bo, bpfi=bi, band=np.array(band)))
subprocess.run([sys.argv[1] if len(sys.argv) > 1 else 'octave-cli', '--no-gui', '--quiet', os.path.join(H, 'octave_check.m')], check=True); R = loadmat(os.path.join(T, 'octave_out.mat'), squeeze_me=True); worst = 0
def same(a, b, what):
    global worst; e = np.max(np.abs(np.asarray(a, float) - np.asarray(b, float)) / np.maximum(1, np.abs(np.asarray(b, float)))); worst = max(worst, e); assert e < 1e-6, (what, a, b)
names = str(R['names']).split()
for i in range(3):
    x = X[:, i]; f = fl.features(x, fs, bo, bi, band); assert set(names) == set(f); same([float(v) for v in R[f'f{i + 1}']], [f[k] for k in names], 'features')
    same(R[f'e{i + 1}'], [fl.sample_entropy(x[:1500]), fl.dispersion_entropy(x), fl.permutation_entropy(x, 5, 2), *fl.multiscale_dispersion_entropy(x, 6, 2, 5)], 'entropy'); same(R[f's{i + 1}'], fl.envelope_spectrum(x, fs, band)[1], 'envelope')
same(R['mv'], fl.multivariate_multiscale_dispersion_entropy(X, 4, 2, 4), 'multivariate'); b = fl.bearing_frequencies(9, 7.94, 39.04, 10, 29.5); same(R['b'], [b[k] for k in ('BPFO', 'BPFI', 'BSF', 'FTF')], 'bearing')
print(f'MATLAB files and Python agree: {len(names)} features, entropies and envelope on 3 real windows, largest relative difference {worst:.1e}')
