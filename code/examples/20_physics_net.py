# Advanced | Physics in the training | Find mass, damping and stiffness by obeying the equation of motion.
import numpy as np
import matplotlib.pyplot as plt

w0, zeta = 2 * np.pi * 5, 0.05                     # the truth, which the method does not know
wd = w0 * np.sqrt(1 - zeta ** 2)
t = np.linspace(0, 1, 201)
rng = np.random.default_rng(0)
x = np.exp(-zeta * w0 * t) * np.cos(wd * t)
seen = rng.choice(201, 40, replace=False)
data = x[seen] + 0.05 * rng.normal(size=40)

# Model: smooth curve made of waves. Unknown: its weights u, and c, k in x'' + c x' + k x = 0.
F = np.array([np.cos(np.pi * j * t) for j in range(26)] + [np.sin(np.pi * j * t) for j in range(1, 26)]).T
w = np.pi * np.r_[np.arange(26), np.arange(1, 26)]
F0 = np.array([np.sin(np.pi * j * t) for j in range(26)] + [np.cos(np.pi * j * t) for j in range(1, 26)]).T
D1 = np.c_[-F0[:, :26] * w[:26], F0[:, 26:] * w[26:]]
D2 = -F * w ** 2
u = np.linalg.lstsq(np.r_[F[seen], .05 * np.diag(w / w.max())], np.r_[data, np.zeros(51)], rcond=None)[0]
for _ in range(60):
    c, k = np.linalg.lstsq(np.c_[D1 @ u, F @ u], -(D2 @ u), rcond=None)[0]
    physics = (D2 + c * D1 + k * F) / 300          # the equation, as a penalty
    u = np.linalg.lstsq(np.r_[F[seen], physics], np.r_[data, np.zeros(201)], rcond=None)[0]

print(f"natural frequency: found {np.sqrt(k) / 2 / np.pi:.2f} Hz, truth 5.00 Hz")
print(f"damping ratio:     found {c / 2 / np.sqrt(k):.3f}, truth {zeta}")
plt.figure(figsize=(8, 3)); plt.plot(t, x, lw=1, label="truth"); plt.plot(t[seen], data, "o", ms=4, label="40 noisy samples"); plt.plot(t, F @ u, "--", label="model that obeys physics")
plt.legend(); plt.xlabel("Time (s)"); plt.tight_layout(); plt.show()
