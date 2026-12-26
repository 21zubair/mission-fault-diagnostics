# Signals | Sample too slowly | A fast vibration pretends to be a slow one.
import numpy as np
import matplotlib.pyplot as plt

true_f, fs = 90, 100                   # 90 Hz, but only 100 samples per second
fine = np.linspace(0, 0.2, 4000)
t = np.arange(0, 0.2, 1 / fs)
alias = abs(true_f - fs * round(true_f / fs))
print("the samples look like", alias, "Hz")

plt.figure(figsize=(8, 3))
plt.plot(fine, np.sin(2 * np.pi * true_f * fine), lw=0.7, label="real vibration, 90 Hz")
plt.plot(fine, np.sin(2 * np.pi * (true_f - fs) * fine), "--", label=f"what we believe, {alias} Hz")
plt.plot(t, np.sin(2 * np.pi * true_f * t), "o", label="samples")
plt.legend(loc="upper right"); plt.xlabel("Time (s)"); plt.tight_layout(); plt.show()

# Try it: set fs = 250. Rule: more than twice the highest frequency, plus a filter before sampling.
