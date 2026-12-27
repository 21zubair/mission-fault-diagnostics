# GAN and diffusion: making data

Faults are rare, so why not make some? Generative networks learn what a kind of signal looks like and draw new ones.

[lab:diffuse]

## GAN: painter and judge

A generator $G$ turns random numbers into signals. A judge $D$ must tell real from made:

$$ \min_G\max_D\ \mathbb E_{x}[\ln D(x)]+\mathbb E_{z}[\ln(1-D(G(z)))] $$

Both get better until the judge can only guess. In practice this is a fragile balance. The generator may draw the same signal again and again (**mode collapse**). The Wasserstein GAN with gradient penalty is steadier.

## Diffusion: take the noise away

Forward, a known recipe adds noise in many small steps:

$$ x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\;\epsilon,\qquad \epsilon\sim\mathcal N(0,I) $$

A network learns to name the noise: $\min_\theta\|\epsilon-\epsilon_\theta(x_t,t)\|^2$. Then it runs backwards from pure noise. Training is steady, drawing is slow.

## Solved example

At a step with $\bar\alpha_t=0.64$, a clean value $x_0=2$ and noise $\epsilon=-0.5$:

- $x_t=0.8\cdot2+0.6\cdot(-0.5)=1.6-0.3=1.3$
- If the network guesses $\epsilon_\theta=-0.4$: $\hat x_0=(1.3+0.6\cdot0.4)/0.8=1.925$

A small mistake in the noise gives a small mistake in the signal.

## Does made data help?

| Yes | No |
|---|---|
| classes are very unequal and the rare one has some variety | only one bearing with this fault exists |
| made signals stay in the training part | made signals come from the whole set, also from the test part |
| fault lines appear at the right frequencies | the pictures only look nice |

Always compare with simple means: copy the rare class, shift, scale, add noise. And check the made signals with an [envelope spectrum](#signals-envelope).

## Code: one training step of a diffusion model

```python
import torch
from torch import nn

T = 200
beta = torch.linspace(1e-4, 0.05, T)
abar = torch.cumprod(1 - beta, 0)

class Denoiser(nn.Module):
    def __init__(self, width=32):
        super().__init__()
        self.time = nn.Embedding(T, width)
        self.a, self.b, self.c = nn.Conv1d(1, width, 9, padding=4), nn.Conv1d(width, width, 9, padding=4), nn.Conv1d(width, 1, 9, padding=4)
    def forward(self, x, t):
        h = torch.relu(self.a(x)) + self.time(t)[:, :, None]
        return self.c(torch.relu(self.b(h)))

net = Denoiser()
opt = torch.optim.Adam(net.parameters(), 1e-3)
x0 = torch.randn(16, 1, 256)                       # here: real windows of one fault class
t = torch.randint(0, T, (16,))
eps = torch.randn_like(x0)
xt = abar[t].sqrt()[:, None, None] * x0 + (1 - abar[t]).sqrt()[:, None, None] * eps
loss = ((net(xt, t) - eps) ** 2).mean()
opt.zero_grad(); loss.backward(); opt.step()
print(xt.shape, loss.item() > 0)                   # torch.Size([16, 1, 256]) True
```

[lab:refs kind=gan+diffusion]
