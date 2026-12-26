"""Deep learning on raw vibration with PyTorch: a small 1-D CNN and an autoencoder."""
import numpy as np
import torch
from torch import nn


class WideCNN(nn.Module):
    """A wide first kernel works like a learned filter bank, small kernels follow (idea of WDCNN, Zhang et al., 2017)."""

    def __init__(self, channels=1, classes=4):
        super().__init__()
        def block(a, b, k, s, p):
            return nn.Sequential(nn.Conv1d(a, b, k, s, p), nn.BatchNorm1d(b), nn.ReLU(), nn.MaxPool1d(2))
        self.features = nn.Sequential(block(channels, 16, 64, 8, 28), block(16, 32, 3, 1, 1), block(32, 64, 3, 1, 1))
        self.head = nn.Sequential(nn.AdaptiveAvgPool1d(4), nn.Flatten(), nn.Dropout(0.3), nn.Linear(256, classes))

    def forward(self, x):
        return self.head(self.features(x))


class AutoEncoder(nn.Module):
    """Trained on healthy windows only. What it cannot rebuild is unusual."""

    def __init__(self, length=1024, code=16):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(length, 128), nn.ReLU(), nn.Linear(128, code), nn.ReLU(), nn.Linear(code, 128), nn.ReLU(), nn.Linear(128, length))

    def forward(self, x):
        return self.net(x)

    def error(self, x):
        return ((self(x) - x) ** 2).mean(1)


def train(model, X, y, epochs=30, batch=32, rate=1e-3, loss=nn.functional.cross_entropy, seed=0):
    torch.manual_seed(seed)
    opt = torch.optim.Adam(model.parameters(), lr=rate, weight_decay=1e-4)
    model.train()
    for _ in range(epochs):
        for ix in torch.randperm(len(X)).split(batch):
            value = loss(model(X[ix]), y[ix])
            opt.zero_grad(); value.backward(); opt.step()
    return model.eval()


def saliency(model, x, target):
    """Which samples of the signal does the decision depend on? Gradient of the class score."""
    x = x.clone().requires_grad_(True)
    model(x)[0, target].backward()
    return x.grad.abs()[0]


def windows(per_class=240, length=1024):
    """Simulated recordings, normalised per window, with the recording number of each window."""
    from signals import simulate_bearing
    X, y, g = [], [], []
    rng = np.random.default_rng(0)
    for c, fault in enumerate(("none", "outer", "inner", "ball")):
        for r in range(4):
            _, x = simulate_bearing(fault, seconds=per_class / 4 * length / 12000 + 0.01, size=rng.uniform(1.0, 2.0), fr=rng.uniform(28, 31), noise=0.2, seed=100 * c + r)
            w = x[: per_class // 4 * length].reshape(-1, length)
            X.append((w - w.mean(1, keepdims=True)) / w.std(1, keepdims=True)); y += [c] * len(w); g += [r] * len(w)
    return torch.tensor(np.concatenate(X), dtype=torch.float32)[:, None], torch.tensor(y), np.array(g)


if __name__ == "__main__":
    torch.manual_seed(0); torch.set_num_threads(2)
    X, y, g = windows()
    test = torch.tensor(g == 3)
    net = train(WideCNN(), X[~test], y[~test])
    with torch.no_grad():
        acc = (net(X[test]).argmax(1) == y[test]).float().mean()
    print(f"1-D CNN: {sum(p.numel() for p in net.parameters())} weights, {100 * acc:.1f} % on unseen recordings")
