# Signals | Envelope analysis | Filter, take the envelope, and the fault line appears.
import numpy as np
import matplotlib.pyplot as plt
from faultlab import envelope_spectrum
from mission import recording, BPFO

plt.figure(figsize=(8, 4.6))
for k, name in enumerate(["h2", "o1"]):
    x, fs = recording(name)
    f, a = envelope_spectrum(x, fs, (2000, 6000))
    plt.subplot(2, 1, k + 1)
    plt.plot(f, a, lw=0.9)
    for h in (1, 2, 3):
        plt.axvline(h * BPFO, color="tab:red", ls="--", lw=0.8)
    plt.xlim(0, 400); plt.ylim(0, 0.16); plt.title({"h2": "Healthy", "o1": "Outer race fault"}[name])
plt.xlabel("Frequency (Hz)"); plt.tight_layout(); plt.show()
