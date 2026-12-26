# Signals | Build a bearing signal | A row of small bells: impacts that ring and fade.
import numpy as np
import matplotlib.pyplot as plt

fs = 12000                             # samples per second
t = np.arange(0, 0.2, 1 / fs)
bpfo, ring, damping = 81.1, 3000, 900
rng = np.random.default_rng(1)

x = 0.15 * rng.normal(size=t.size)     # background noise
hit = 0.004
while hit < t[-1]:
    after = t >= hit
    x[after] += np.exp(-damping * (t[after] - hit)) * np.sin(2 * np.pi * ring * (t[after] - hit))
    hit += (1 + 0.01 * rng.normal()) / bpfo      # balls slip a little

plt.figure(figsize=(8, 3))
plt.plot(t * 1000, x, lw=0.8)
plt.xlabel("Time (ms)"); plt.ylabel("Acceleration"); plt.title("Outer race fault, simulated")
plt.tight_layout(); plt.show()
