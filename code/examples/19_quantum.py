# Advanced | A quantum kernel, simulated | Two qubits compare two measurements. On a normal computer.
import numpy as np
from sklearn.svm import SVC
from mission import feature_table, load_split

X, y, info = feature_table()
X = X[:, [info["features"].index(k) for k in ("kurt", "se")]]
train, test = load_split(info)
lo, hi = X[train].min(0), X[train].max(0)
A = np.clip((X - lo) / (hi - lo), 0, 1) * np.pi    # features become angles

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
HH = np.kron(H, H)
z = np.array([[1, 1], [1, -1], [-1, 1], [-1, -1]])

def state(a):
    phase = np.exp(1j * (z @ a / 2 + z[:, 0] * z[:, 1] * (np.pi - a[0]) * (np.pi - a[1]) / 2))
    v = HH @ np.array([1, 0, 0, 0], complex)
    return phase * (HH @ (phase * v))

S = np.array([state(a) for a in A])
K = np.abs(S @ S.conj().T) ** 2                    # chance that both states look the same
print("size of the kernel:", K.shape, " diagonal is 1:", np.allclose(np.diag(K), 1))
q = SVC(kernel="precomputed").fit(K[np.ix_(train, train)], y[train]).score(K[np.ix_(test, train)], y[test])
r = SVC().fit(A[train], y[train]).score(A[test], y[test])
print(f"quantum kernel {q:.3f}   ordinary kernel {r:.3f}")
