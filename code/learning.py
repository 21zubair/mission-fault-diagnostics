"""Classifiers and anomaly detection. The first ones are written out in numpy, the rest use scikit-learn."""
import numpy as np


def standardise(train, *others):
    """Mean and spread come from the training data only. Anything else leaks."""
    mu, sd = train.mean(0), train.std(0) + 1e-12
    return [(a - mu) / sd for a in (train, *others)]


def knn(train, y, test, k=5):
    """Vote of the k nearest training points."""
    d = ((test[:, None] - train) ** 2).sum(2)
    near = y[np.argsort(d, 1)[:, :k]]
    return np.array([np.bincount(v).argmax() for v in near])


class Softmax:
    """Multi-class logistic regression trained by gradient descent."""

    def fit(self, X, y, steps=500, rate=0.5, decay=1e-3):
        X = np.c_[X, np.ones(len(X))]
        Y = np.eye(y.max() + 1)[y]
        self.W = np.zeros((X.shape[1], Y.shape[1]))
        for _ in range(steps):
            self.W -= rate * (X.T @ (self._p(X) - Y) / len(X) + decay * self.W)
        return self

    def _p(self, X):
        z = X @ self.W
        z = np.exp(z - z.max(1, keepdims=True))
        return z / z.sum(1, keepdims=True)

    def predict_proba(self, X):
        return self._p(np.c_[X, np.ones(len(X))])

    def predict(self, X):
        return self.predict_proba(X).argmax(1)


class MahalanobisDetector:
    """Learns healthy data only. The score is the distance from the healthy cloud."""

    def fit(self, X, quantile=0.99):
        self.mu = X.mean(0)
        self.P = np.linalg.inv(np.cov(X.T) + 1e-6 * np.eye(X.shape[1]))
        self.limit = np.quantile(self.score(X), quantile)
        return self

    def score(self, X):
        d = X - self.mu
        return np.sqrt((d @ self.P * d).sum(1))

    def predict(self, X):
        return self.score(X) > self.limit


def classic_models(seed=0):
    """Common baselines. The scaler sits inside the pipeline, so each fold is scaled by its own training part."""
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler
    from sklearn.svm import SVC
    return {"SVM with RBF kernel": make_pipeline(StandardScaler(), SVC(C=10, gamma="scale")),
            "Random forest": RandomForestClassifier(200, random_state=seed)}


if __name__ == "__main__":
    from features import demo_table
    F, y, names, g = demo_table()
    test = np.isin(g % 4, [3])                       # the last recording of every class is never seen in training
    A, B = standardise(F[~test], F[test])
    print(f"kNN      {100 * (knn(A, y[~test], B) == y[test]).mean():5.1f} % on unseen recordings")
    print(f"Softmax  {100 * (Softmax().fit(A, y[~test]).predict(B) == y[test]).mean():5.1f} %")
    for n, m in classic_models().items():
        print(f"{n}: {100 * m.fit(F[~test], y[~test]).score(F[test], y[test]):.1f} %")
    A, H, D = standardise(F[~test & (y == 0)][:, [2, 5, 6, 10]], F[test & (y == 0)][:, [2, 5, 6, 10]], F[test & (y > 0)][:, [2, 5, 6, 10]])
    det = MahalanobisDetector().fit(A)
    print(f"Trained on healthy data only: {100 * det.predict(D).mean():.0f} % of the damaged windows found, "
          f"{100 * det.predict(H).mean():.0f} % false alarms")
