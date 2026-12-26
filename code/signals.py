"""Signal processing for machine vibration. Needs numpy and scipy.

    from signals import simulate_bearing, envelope_spectrum
"""
import numpy as np
from scipy import signal as sg


# ---------- fault frequencies ----------
def bearing_frequencies(n, d, D, fr, angle=0.0):
    """n rolling elements of diameter d on pitch diameter D, shaft speed fr in Hz, contact angle in degrees."""
    r = d / D * np.cos(np.radians(angle))
    return {"BPFO": n * fr / 2 * (1 - r), "BPFI": n * fr / 2 * (1 + r),
            "BSF": D * fr / (2 * d) * (1 - r * r), "FTF": fr / 2 * (1 - r)}


def planetary_frequencies(zs, zr, planets, fs_sun):
    """Ring gear fixed, sun drives. Returns carrier, mesh and local fault frequencies in Hz."""
    fc = fs_sun * zs / (zs + zr)
    fm = zr * fc
    return {"carrier": fc, "mesh": fm, "sun fault": planets * fm / zs,
            "planet fault": fm / ((zr - zs) / 2), "ring fault": planets * fm / zr}


# ---------- test signals ----------
def simulate_bearing(fault="outer", fs=12000, seconds=1.0, fr=29.95, n=9, ratio=0.2, resonance=3200, damping=900,
                     size=1.0, noise=0.3, slip=0.01, seed=0):
    """Repeated impacts that ring a resonance. fault: 'none', 'outer', 'inner' or 'ball'."""
    rng = np.random.default_rng(seed)
    t = np.arange(int(fs * seconds)) / fs
    f = bearing_frequencies(n, ratio, 1.0, fr)
    x = 0.12 * np.sin(2 * np.pi * fr * t) + noise * rng.standard_normal(len(t))
    rate = {"outer": f["BPFO"], "inner": f["BPFI"], "ball": 2 * f["BSF"]}.get(fault)
    if rate:
        hit = 0.3 / rate
        while hit < seconds:
            load = 1.0
            if fault == "inner":                     # the pit turns through the loaded zone
                load = max(0.05, np.cos(2 * np.pi * fr * hit)) ** 1.2
            if fault == "ball":
                load = 0.55 + 0.45 * np.cos(2 * np.pi * f["FTF"] * hit)
            d = t - hit
            m = (d >= 0) & (d < 7 / damping)
            x[m] += size * load * np.exp(-damping * d[m]) * np.sin(2 * np.pi * resonance * d[m])
            hit += (1 + slip * rng.standard_normal()) / rate
    return t, x


def simulate_gear(fault="none", fs=12800, seconds=1.0, fr=20, z=20, noise=0.1, seed=0):
    """Mesh tone with harmonics. fault: 'none', 'crack' (one weak tooth) or 'wear' (all teeth)."""
    rng = np.random.default_rng(seed)
    t = np.arange(int(fs * seconds)) / fs
    turn = (fr * t) % 1
    near = np.minimum(turn, 1 - turn) * z
    bump = np.exp(-near ** 2 / 0.9) if fault == "crack" else 0.0
    w = 1.0 if fault == "wear" else 0.0
    p = 2 * np.pi * fr * z * t + 0.7 * bump
    x = (1 - 0.55 * bump) * (0.6 * np.cos(p) + (0.2 + 0.5 * w) * np.cos(2 * p + 0.4) + (0.1 + 0.35 * w) * np.cos(3 * p + 1.1))
    return t, x + noise * rng.standard_normal(len(t))


# ---------- frequency domain ----------
def spectrum(x, fs):
    """One-sided amplitude spectrum with a Hann window. A sine of amplitude A gives a peak of about A."""
    x = np.asarray(x, float) - np.mean(x)
    w = np.hanning(len(x))
    return np.fft.rfftfreq(len(x), 1 / fs), 2 * np.abs(np.fft.rfft(x * w)) / w.sum()


def bandpass(x, fs, low, high, order=4):
    """Zero-phase Butterworth band-pass."""
    return sg.sosfiltfilt(sg.butter(order, [low, high], "bandpass", fs=fs, output="sos"), x)


def envelope_spectrum(x, fs, low, high):
    """Band-pass, take the envelope with the Hilbert transform, then its spectrum."""
    e = np.abs(sg.hilbert(bandpass(x, fs, low, high)))
    return spectrum(e, fs)


def spectral_kurtosis(x, fs, window=128):
    """Kurtosis over time of each frequency line. High values show where impacts ring the structure."""
    f, _, Z = sg.stft(x, fs, nperseg=window, noverlap=window * 3 // 4)
    P = np.abs(Z) ** 2
    return f, (P ** 2).mean(1) / (P.mean(1) ** 2 + 1e-30) - 2


def best_band(x, fs, windows=(32, 64, 128, 256)):
    """A small kurtogram: try several resolutions, return the band with the highest spectral kurtosis."""
    best = (-np.inf, 0, 0)
    for w in windows:
        f, k = spectral_kurtosis(x, fs, w)
        i = 1 + int(np.argmax(k[1:-1]))
        width = fs / w * 2
        if k[i] > best[0]:
            best = (k[i], max(f[i] - width, fs * 0.01), min(f[i] + width, fs * 0.49))
    return best                                      # (kurtosis, low, high)


def cepstrum(x):
    """Real cepstrum: a family of sidebands or harmonics becomes one peak at the time between them."""
    return np.fft.irfft(np.log(np.abs(np.fft.rfft(x - np.mean(x))) + 1e-12))


# ---------- time and frequency together ----------
def wavelet_map(x, fs, frequencies, w0=6.0):
    """Continuous wavelet transform with the Morlet wavelet, computed in the frequency domain."""
    X, om = np.fft.fft(x - np.mean(x)), 2 * np.pi * np.fft.fftfreq(len(x), 1 / fs)
    out = np.empty((len(frequencies), len(x)), complex)
    for i, f in enumerate(frequencies):
        s = w0 / (2 * np.pi * f)
        out[i] = np.fft.ifft(X * 2 * np.exp(-0.5 * (s * om - w0) ** 2) * (om > 0))
    return np.abs(out)


# ---------- changing speed ----------
def order_resample(x, t, angle, per_turn=256):
    """Resample from equal times to equal shaft angles. angle: shaft angle in turns at each time t."""
    grid = np.arange(np.ceil(angle[0] * per_turn), np.floor(angle[-1] * per_turn)) / per_turn
    return grid, np.interp(np.interp(grid, angle, t), t, x)


def synchronous_average(x_angle, per_turn):
    """Average over full turns. What is not locked to this shaft fades with the number of turns."""
    n = len(x_angle) // per_turn
    return x_angle[: n * per_turn].reshape(n, per_turn).mean(0)


# ---------- decomposition ----------
def emd(x, modes=6, sifts=10):
    """Empirical mode decomposition with a fixed number of sifting steps. The last row is the rest."""
    from scipy.interpolate import CubicSpline
    x = np.asarray(x, float)
    n, out, rest = np.arange(len(x)), [], x.copy()
    for _ in range(modes):
        h = rest.copy()
        for _ in range(sifts):
            up, lo = sg.argrelmax(h)[0], sg.argrelmin(h)[0]
            if len(up) < 3 or len(lo) < 3:
                return np.array(out + [rest])
            ends = lambda k: np.r_[-k[0], k, 2 * (len(x) - 1) - k[-1]]          # mirror the outer extrema
            h -= (CubicSpline(ends(up), np.r_[h[up[0]], h[up], h[up[-1]]])(n) +
                  CubicSpline(ends(lo), np.r_[h[lo[0]], h[lo], h[lo[-1]]])(n)) / 2
        out.append(h)
        rest = rest - h
    return np.array(out + [rest])


def vmd(x, K=3, alpha=2000.0, iterations=300, tol=1e-7):
    """Variational mode decomposition (no noise multiplier). Returns modes and centre frequencies in cycles per sample."""
    x = np.asarray(x, float)
    N = len(x)
    f = np.concatenate([x[N // 2 - 1::-1], x, x[:N - N // 2 - 1:-1]])            # mirror both ends
    T = len(f)
    w = np.arange(T) / T - 0.5
    F = np.fft.fftshift(np.fft.fft(f))
    F[: T // 2] = 0
    U, om = np.zeros((K, T), complex), 0.5 * (np.arange(K) + 0.5) / K
    pos = slice(T // 2, T)
    for _ in range(iterations):
        old = U.copy()
        for k in range(K):
            U[k] = (F - U.sum(0) + U[k]) / (1 + 2 * alpha * (w - om[k]) ** 2)
            P = np.abs(U[k][pos]) ** 2
            om[k] = (w[pos] * P).sum() / (P.sum() + 1e-30)
        if (np.abs(U - old) ** 2).sum() / ((np.abs(old) ** 2).sum() + 1e-30) < tol:
            break
    u = 2 * np.fft.ifft(np.fft.ifftshift(U, axes=1), axis=1).real
    order = np.argsort(om)
    return u[order][:, N // 2: N // 2 + N], om[order]


if __name__ == "__main__":
    fs = 12000
    f = bearing_frequencies(9, 0.2, 1.0, 29.95)
    print("Fault frequencies (Hz):", {k: round(float(v), 1) for k, v in f.items()})
    for fault in ("none", "outer", "inner", "ball"):
        _, x = simulate_bearing(fault, fs, 2.0)
        k, lo, hi = best_band(x, fs)
        fr, E = envelope_spectrum(x, fs, 2200, 4200)
        band = (fr > 60) & (fr < 200)
        print(f"{fault:6s} best band {lo:5.0f} to {hi:5.0f} Hz (spectral kurtosis {k:4.1f}), "
              f"largest envelope line at {fr[band][E[band].argmax()]:6.1f} Hz")
    t = np.arange(2000) / 1000
    x = np.sin(2 * np.pi * 5 * t) + 0.6 * np.sin(2 * np.pi * 40 * t) + 0.3 * np.sin(2 * np.pi * 160 * t)
    u, w = vmd(x, 3)
    print("VMD finds the tones 5, 40 and 160 Hz at", np.round(w * 1000, 1))
