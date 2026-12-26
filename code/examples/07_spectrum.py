# Signals | Spectrum of a real recording | Which frequencies are inside?
import numpy as np
import matplotlib.pyplot as plt
from mission import recording

x, fs = recording("o1")                # outer race fault
n = len(x)
w = np.hanning(n)
a = 2 * np.abs(np.fft.rfft((x - x.mean()) * w)) / w.sum()
f = np.fft.rfftfreq(n, 1 / fs)

plt.figure(figsize=(8, 3))
plt.plot(f, a, lw=0.7)
plt.xlabel("Frequency (Hz)"); plt.ylabel("Acceleration (g)"); plt.title("Spectrum: the fault frequency itself hardly shows")
plt.tight_layout(); plt.show()

print("strongest line:", round(f[a.argmax()], 1), "Hz")
print("resolution:", round(fs / n, 2), "Hz")
