# Learning | A neural network from nothing | Forward, error, backward, step. No library.
import numpy as np
import matplotlib.pyplot as plt
from mission import feature_table

X, y, info = feature_table()
X = X[:, [info["features"].index(k) for k in ("kurt", "se", "fc", "de")]]
X = (X - X.mean(0)) / X.std(0)
T = np.eye(3)[y]                                   # one column per class
rng = np.random.default_rng(0)
W1, b1 = rng.normal(0, .5, (4, 12)), np.zeros(12)
W2, b2 = rng.normal(0, .5, (12, 3)), np.zeros(3)
loss = []

for step in range(400):
    h = np.tanh(X @ W1 + b1)                       # hidden layer
    z = h @ W2 + b2
    p = np.exp(z - z.max(1, keepdims=True)); p /= p.sum(1, keepdims=True)
    loss.append(-np.mean(np.log((p * T).sum(1))))
    dz = (p - T) / len(X)                          # error at the output
    dh = dz @ W2.T * (1 - h ** 2)                  # error passed back
    for w, g in ((W2, h.T @ dz), (b2, dz.sum(0)), (W1, X.T @ dh), (b1, dh.sum(0))):
        w -= 1.0 * g                               # one step downhill

print("loss from", round(loss[0], 3), "to", round(loss[-1], 3), "  correct:", f"{(p.argmax(1) == y).mean():.1%}", "(training data!)")
plt.figure(figsize=(8, 3)); plt.plot(loss); plt.xlabel("Step"); plt.ylabel("Loss"); plt.tight_layout(); plt.show()
