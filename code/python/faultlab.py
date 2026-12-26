"""faultlab: load machine signals and calculate the features used on Mission Fault Diagnostics.

Needs numpy and scipy only.  Quick start:

    from faultlab import load, features, envelope_spectrum, bearing_frequencies
    x, fs = load('recording.wav')                            # or .mat, .csv, .npy
    b = bearing_frequencies(n=8, d=0.235, D=1.245, fr=25)       # MFPT rig, 1500 rpm
    print(features(x[:4096], fs, bpfo=b['BPFO'], bpfi=b['BPFI'], band=(2000, 6000)))

Every feature agrees with the website (tests/test_faultlab.py). MIT licence.
"""
from math import factorial
import os
import numpy as np
from scipy import signal as sg
from scipy.io import loadmat, wavfile
from scipy.special import ndtr

# ---------------------------------------------------------------- loading

def load(path, channel=0, fs=None, column=None, delimiter=','):
    """Return (x, fs). fs is None when the file does not tell it, unless you give it."""
    ext = os.path.splitext(path)[1].lower()
    if ext == '.wav':
        fs, x = wavfile.read(path)
        x = x.astype(float) / (np.iinfo(x.dtype).max + 1.0 if np.issubdtype(x.dtype, np.integer) else 1.0)
    elif ext == '.mat':
        v = {k: a for k, a in _flat(loadmat(path, squeeze_me=True, struct_as_record=False)).items() if isinstance(a, np.ndarray) and a.dtype.kind in 'fiu' and a.size > 64}
        if not v: raise ValueError('no signal found in ' + path)
        x = v[column] if column else max(v.values(), key=np.size)
    elif ext == '.npy':
        x = np.load(path)
    else:
        x = np.genfromtxt(path, delimiter=delimiter); x = x[~np.isnan(x).all(1)] if x.ndim > 1 else x[~np.isnan(x)]
        x = x[:, ~np.isnan(x).any(0)] if x.ndim > 1 else x
    x = np.asarray(x, float)
    if x.ndim > 1: x = (x if x.shape[0] >= x.shape[1] else x.T)[:, channel]
    return x, fs

def _flat(d, pre=''):
    out = {}
    for k, v in d.items():
        if k.startswith('__'): continue
        if hasattr(v, '_fieldnames'): out.update(_flat({f: getattr(v, f) for f in v._fieldnames}, pre + k + '.'))
        else: out[pre + k] = v
    return out

def load_cwru(path, end='DE'):
    """Case Western Reserve file: (signal of the drive end 'DE', fan end 'FE' or base 'BA', shaft speed in rpm or None)."""
    m = loadmat(path); x = next(v for k, v in m.items() if k.endswith(f'_{end}_time')).ravel().astype(float)
    r = [float(v.ravel()[0]) for k, v in m.items() if k.endswith('RPM')]
    return x, (r[0] if r else None)

def load_mfpt(path):
    """MFPT file: (signal in g, sampling rate, shaft frequency in Hz, load in lb)."""
    b = loadmat(path, squeeze_me=True, struct_as_record=False)['bearing']
    return np.asarray(b.gs, float), float(b.sr), float(b.rate), float(b.load)

def windows(x, n=4096, step=None):
    """Cut a signal into rows of n samples. Split recordings into training and test BEFORE you do this."""
    x = np.asarray(x, float); step = step or n
    return np.stack([x[i:i + n] for i in range(0, len(x) - n + 1, step)])

# ---------------------------------------------------------------- spectra

def bearing_frequencies(n, d, D, phi_deg=0.0, fr=1.0):
    """Fault frequencies in Hz. n rolling elements of diameter d on pitch diameter D, contact angle in degrees, fr shaft speed in Hz."""
    g = d / D * np.cos(np.radians(phi_deg))
    return dict(BPFO=n * fr / 2 * (1 - g), BPFI=n * fr / 2 * (1 + g), BSF=D * fr / (2 * d) * (1 - g * g), FTF=fr / 2 * (1 - g))

def spectrum(x, fs):
    """Single-sided amplitude, mean removed, Hann window: a sine of amplitude 1 gives a line of height 1."""
    x = np.asarray(x, float); n = len(x); w = sg.get_window('hann', n)
    a = np.abs(np.fft.rfft((x - x.mean()) * w))[:n // 2] * 2 / w.sum()
    return np.arange(n // 2) * fs / n, a

def envelope(x, fs, band):
    """Envelope of the band (low, high) in Hz. The band edges are soft, so little rings."""
    x = np.asarray(x, float); n = len(x); f = np.abs(np.fft.fftfreq(n, 1 / fs)); lo, hi = band; e = max(4 * fs / n, .02 * (hi - lo) * 4)
    g = np.ones(n); a = f < lo; b = f > hi
    g[a] = .5 + .5 * np.cos(np.pi * np.clip((lo - f[a]) / e, 0, 1)); g[b] = .5 + .5 * np.cos(np.pi * np.clip((f[b] - hi) / e, 0, 1))
    y = np.fft.ifft(np.fft.fft(x - x.mean()) * g).real
    return np.abs(sg.hilbert(y))

def envelope_spectrum(x, fs, band):
    """Band-pass, envelope, spectrum. Returns frequency and amplitude."""
    return spectrum(envelope(x, fs, band), fs)

def line(f, a, target, tol=2.5):
    """Highest value of a spectrum within +- tol Hz of a target frequency."""
    k = np.abs(f - target) <= max(tol, f[1]); return float(a[k].max())

# ---------------------------------------------------------------- entropy and complexity (all normalised: 0 order, 1 disorder)

def _H(p): p = p[p > 0]; return float(-(p * np.log(p)).sum())

def _embed(x, m, tau): n = len(x) - (m - 1) * tau; return np.stack([x[i * tau:i * tau + n] for i in range(m)], 1)

def permutation_entropy(x, m=4, tau=1):
    """Bandt and Pompe 2002, doi 10.1103/PhysRevLett.88.174102"""
    k = np.argsort(_embed(np.asarray(x, float), m, tau), axis=1, kind='stable') @ (m ** np.arange(m))
    c = np.unique(k, return_counts=True)[1]; return _H(c / c.sum()) / np.log(factorial(m))

def _classes(x, c, mean=None, sd=None):
    x = np.asarray(x, float); mean = x.mean() if mean is None else mean; sd = x.std() if sd is None else sd
    return np.clip(np.floor(c * ndtr((x - mean) / (sd or 1)) + 1), 1, c).astype(int)          # floor(u + .5) with u = c*cdf + .5

def dispersion_entropy(x, m=2, c=6, tau=1, normalise=True, mean=None, sd=None):
    """Rostaghi and Azami 2016, doi 10.1109/LSP.2016.2542881"""
    k = (_embed(_classes(x, c, mean, sd), m, tau) - 1) @ (c ** np.arange(m)[::-1])
    p = np.bincount(k, minlength=c ** m); return _H(p / p.sum()) / (np.log(c ** m) if normalise else 1)

def sample_entropy(x, m=2, r=.2, block=512):
    """Richman and Moorman 2000, doi 10.1152/ajpheart.2000.278.6.H2039. r is a fraction of the standard deviation. Not normalised."""
    x = np.asarray(x, float); tol = r * x.std(); n = len(x) - m; Y = _embed(x, m + 1, 1); B = A = 0
    for i in range(0, n, block):
        d = np.abs(Y[i:i + block, None, :] - Y[None, :, :]); b = d[..., :m].max(2) <= tol; B += b.sum(); A += (b & (d[..., m] <= tol)).sum()
    A -= n; B -= n                                                                              # a pattern is not compared with itself
    return float(-np.log(A / B)) if A and B else float('nan')

def coarse(x, s):
    """Mean of every s samples, without overlap (Costa et al. 2002, doi 10.1103/PhysRevLett.89.068102)."""
    n = len(x) // s * s; return np.asarray(x[:n], float).reshape(-1, s, *np.shape(x)[1:]).mean(1)

def multiscale_dispersion_entropy(x, scales=10, m=3, c=4):
    """Azami et al. 2017, doi 10.1109/TBME.2017.2679136: mean and standard deviation stay those of the original signal."""
    x = np.asarray(x, float); return np.array([dispersion_entropy(coarse(x, s), m, c, mean=x.mean(), sd=x.std()) for s in range(1, scales + 1)])

def multivariate_dispersion_entropy(X, m=2, c=4, tau=1, mean=None, sd=None):
    """One value for all channels together. X has one column per channel. Azami, Fernandez and Escudero 2019, doi 10.3390/e21090913 (mvMDE):
    at every moment, all choices of m out of the m*p embedded values are counted as patterns, so relations between channels count too."""
    from itertools import combinations
    X = np.asarray(X, float); X = X[:, None] if X.ndim == 1 else X; p = X.shape[1]; mean = X.mean(0) if mean is None else mean; sd = X.std(0) if sd is None else sd
    Z = np.stack([_classes(X[:, j], c, mean[j], sd[j]) for j in range(p)], 1) - 1
    E = np.concatenate([_embed(Z[:, j], m, tau) for j in range(p)], 1); w = c ** np.arange(m)[::-1]; q = np.zeros(c ** m)
    for k in combinations(range(m * p), m): q += np.bincount(E[:, k] @ w, minlength=c ** m)
    return _H(q / q.sum()) / np.log(c ** m)

def multivariate_multiscale_dispersion_entropy(X, scales=10, m=2, c=4):
    X = np.asarray(X, float); return np.array([multivariate_dispersion_entropy(coarse(X, s), m, c, mean=X.mean(0), sd=X.std(0)) for s in range(1, scales + 1)])

def lempel_ziv(x):
    """Lempel-Ziv 1976 complexity of the signal, read as 0 and 1 around its median: c(N) log2(N) / N."""
    s = np.asarray(x, float); b = ''.join('1' if v else '0' for v in s > np.median(s)); n = len(b); i = c = 0
    while i < n:
        k = 1
        while i + k <= n and b.find(b[i:i + k], 0, i + k - 1) >= 0: k += 1
        c += 1; i += k
    return c * np.log2(n) / n

# ---------------------------------------------------------------- the 29 features of the website

def features(x, fs, bpfo=None, bpfi=None, band=None):
    """Dictionary of features of one window. Envelope features need the band, fault lines need BPFO and BPFI in Hz."""
    x = np.asarray(x, float); a = np.abs(x); rms = np.sqrt((x ** 2).mean()); peak = a.max(); mav = a.mean(); sra = np.sqrt(a).mean() ** 2; z = (x - x.mean()) / x.std(); d1 = np.diff(x); d2 = np.diff(d1); mob = np.sqrt(d1.var() / x.var())
    f, s = spectrum(x, fs); p = s ** 2 / (s ** 2).sum(); fc = (p * f).sum(); sd = np.sqrt((p * (f - fc) ** 2).sum()); q = p[1:]
    out = dict(mav=mav, rms=rms, peak=peak, p2p=np.ptp(x), sra=sra, skew=(z ** 3).mean(), kurt=(z ** 4).mean(), crest=peak / rms, shape=rms / mav, impulse=peak / mav, clear=peak / sra,
               zcr=(x[1:] * x[:-1] < 0).sum() * fs / (len(x) - 1), mob=mob, comp=np.sqrt(d2.var() / d1.var()) / mob,
               fc=fc, rmsf=np.hypot(fc, sd), stdf=sd, sk4=(p * (f - fc) ** 4).sum() / sd ** 4, flat=np.exp(np.log(q + 1e-300).mean()) / q.mean(), low=p[f < 1000].sum(), high=p[f >= 5000].sum(),
               se=_H(p) / np.log(len(p)), pe=permutation_entropy(x, 4), de=dispersion_entropy(x, 3, 4), lzc=lempel_ziv(x))
    if band:
        e = envelope(x, fs, band); y = (e - e.mean()) / e.std(); out['ek'] = (y ** 4).mean(); g, b = spectrum(e, fs); b = b / e.mean()
        if bpfo: out['bpfo'] = line(g, b, bpfo); out['hio'] = sum(line(g, b, h * bpfo) for h in (1, 2, 3))
        if bpfi: out['bpfi'] = line(g, b, bpfi)
    return {k: float(v) for k, v in out.items()}

def time_features(x):
    """The eight classical time features only."""
    f = features(x, 1.0); return {n: f[k] for n, k in dict(rms='rms', peak='peak', kurtosis='kurt', skewness='skew', crest='crest', shape='shape', impulse='impulse', clearance='clear').items()}

# ---------------------------------------------------------------- an honest test

def bearing_wise_accuracy(X, y, bearing_id, folds=5):
    """Accuracy when no physical bearing is shared between training and test. Scaling is learned inside each fold. Needs scikit-learn."""
    from sklearn.model_selection import StratifiedGroupKFold, cross_val_score
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler
    from sklearn.svm import SVC
    model = make_pipeline(StandardScaler(), SVC(C=10, gamma='scale'))
    return cross_val_score(model, X, y, groups=bearing_id, cv=StratifiedGroupKFold(folds), scoring='balanced_accuracy')


if __name__ == '__main__':                                                # python code/python/faultlab.py
    here = os.path.dirname(os.path.abspath(__file__)); x, fs = load(os.path.join(here, '../../data/real/mfpt/o1.wav'))
    b = bearing_frequencies(8, .235, 1.245, 0, 25); f, a = envelope_spectrum(x, fs, (2000, 6000)); k = (f > 10) & (f < 400)
    print(f"Real recording with an outer race fault. Highest line: {f[k][a[k].argmax()]:.1f} Hz. Outer race fault expected at {b['BPFO']:.1f} Hz.")
    for n, v in features(x[:4096], fs, b['BPFO'], b['BPFI'], (2000, 6000)).items(): print(f'{n:8s}{v:12.4f}')
