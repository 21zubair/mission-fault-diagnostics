# Autoencoder: learn what healthy looks like

An autoencoder presses the data through a narrow middle and rebuilds it. Trained on healthy data only, it rebuilds faults badly. The error is the alarm.

[lab:aelab]

## The mathematics

$$ z=f_\theta(x),\quad \hat x=g_\phi(z),\qquad \min_{\theta,\phi}\ \|x-\hat x\|^2 $$

A linear autoencoder finds the same space as [PCA](#multi-monitoring). The bends in between make curved spaces possible.

## Solved example

Healthy data has two features that always move together, $x_2=2x_1$. One number $z$ in the middle is enough: $z=x_1$, $\hat x=(z,\,2z)$.

- Healthy window $(1.0,\,2.0)$: $\hat x=(1.0,\,2.0)$, error **0**
- Faulty window $(1.0,\,3.5)$: $\hat x=(1.0,\,2.0)$, error $1.5^2=$ **2.25**

Both features alone are in their normal range. Only their **relation** is broken, and that is what the autoencoder sees.

## The family

| Form | Change | Purpose |
|---|---|---|
| Denoising | noise in, clean signal out | robust features |
| Sparse | few active neurons | readable parts |
| **Variational (VAE)** | the middle is a cloud, not a point | probability, new samples |
| Convolutional | CNN in both halves | raw signals |
| LSTM autoencoder | sequence in, sequence out | slow process data |
| Masked | hides pieces, rebuilds them | [training without labels](#nets-self) |

The loss of a VAE keeps the cloud close to a standard normal one:

$$ L=\|x-\hat x\|^2+\beta\,\tfrac12\sum_j\big(\mu_j^2+\sigma_j^2-\ln\sigma_j^2-1\big) $$

## The limit is the hard part

Set the alarm limit with healthy data that was **not** used for training. Too few healthy conditions in training mean false alarms at the first change of load.

## Code

```python
import torch
from torch import nn

torch.manual_seed(0)
a = torch.randn(400, 1)
healthy = torch.cat([a, 2 * a], 1) + 0.05 * torch.randn(400, 2)
net = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1), nn.Linear(1, 8), nn.Tanh(), nn.Linear(8, 2))
opt = torch.optim.Adam(net.parameters(), 0.01)
for _ in range(1500):
    loss = ((net(healthy[:300]) - healthy[:300]) ** 2).mean()
    opt.zero_grad(); loss.backward(); opt.step()
err = lambda x: ((net(x) - x) ** 2).sum(1)
limit = err(healthy[300:]).quantile(0.99)
print("alarm:", bool(err(torch.tensor([[1.0, 3.5]]))[0] > limit), "healthy:", bool(err(torch.tensor([[1.0, 2.0]]))[0] > limit))
```

[lab:refs kind=ae+anomaly]
