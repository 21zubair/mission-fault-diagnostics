"""Small, readable building blocks for bearing diagnosis. Needs numpy and scipy (scikit-learn for the last function)."""
import numpy as np
from scipy.signal import butter, sosfiltfilt, hilbert
from scipy.stats import norm, kurtosis, skew


def bearing_frequencies(n, d, D, phi_deg, fr):
    """Fault frequencies in Hz. n rolling elements, d their diameter, D pitch diameter, fr shaft speed in Hz."""
    g = d / D * np.cos(np.deg2rad(phi_deg))
    return dict(BPFO=n * fr / 2 * (1 - g), BPFI=n * fr / 2 * (1 + g), BSF=D * fr / (2 * d) * (1 - g**2), FTF=fr / 2 * (1 - g))


def envelope_spectrum(x, fs, band):
    """Band-pass, envelope, spectrum. Returns frequency and amplitude."""
    sos = butter(4, band, btype="bandpass", fs=fs, output="sos")
    env = np.abs(hilbert(sosfiltfilt(sos, x - np.mean(x))))
    env -= env.mean()
    w = np.hanning(len(env))
    return np.fft.rfftfreq(len(env), 1 / fs), 2 * np.abs(np.fft.rfft(env * w)) / w.sum()


def time_features(x):
    x = np.asarray(x, float)
    rms, peak, mean_abs = np.sqrt(np.mean(x**2)), np.max(np.abs(x)), np.mean(np.abs(x))
    return dict(rms=rms, peak=peak, kurtosis=kurtosis(x, fisher=False), skewness=skew(x), crest=peak / rms, shape=rms / mean_abs,
                impulse=peak / mean_abs, clearance=peak / np.mean(np.sqrt(np.abs(x)))**2)


def dispersion_entropy(x, m=2, c=6, tau=1, normalise=True):
    """Dispersion entropy (Rostaghi and Azami, 2016)."""
    x = np.asarray(x, float)
    z = np.clip(np.floor(c * norm.cdf(x, x.mean(), x.std()) + 0.5 + 0.5), 1, c).astype(int)
    n = len(z) - (m - 1) * tau
    code = sum((z[k * tau:k * tau + n] - 1) * c**(m - 1 - k) for k in range(m))
    p = np.bincount(code, minlength=c**m) / n
    p = p[p > 0]
    h = -np.sum(p * np.log(p))
    return h / np.log(c**m) if normalise else h


def bearing_wise_accuracy(X, y, bearing_id, folds=5):
    """Accuracy when no physical bearing is shared between training and test. Scaling is learned inside each fold."""
    from sklearn.model_selection import StratifiedGroupKFold, cross_val_score
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler
    from sklearn.svm import SVC
    model = make_pipeline(StandardScaler(), SVC(C=10, gamma="scale"))
    return cross_val_score(model, X, y, groups=bearing_id, cv=StratifiedGroupKFold(folds), scoring="balanced_accuracy")


if __name__ == "__main__":
    fs, fr = 12000, 1772 / 60
    f = bearing_frequencies(9, 7.94, 39.04, 0, fr)
    print({k: round(v, 2) for k, v in f.items()})
    rng, t = np.random.default_rng(0), np.arange(2 * fs) / fs
    x = 0.3 * rng.standard_normal(len(t))
    for hit in np.arange(0.01, 2, 1 / f["BPFO"]):  # one impact per rolling element pass
        i = t >= hit
        x[i] += np.exp(-900 * (t[i] - hit)) * np.sin(2 * np.pi * 3200 * (t[i] - hit))
    freq, amp = envelope_spectrum(x, fs, (2200, 4200))
    look = (freq > 50) & (freq < 180)
    print("largest envelope line:", round(freq[look][amp[look].argmax()], 1), "Hz")
    print("dispersion entropy:", round(dispersion_entropy(x), 3), " kurtosis:", round(time_features(x)["kurtosis"], 2))
