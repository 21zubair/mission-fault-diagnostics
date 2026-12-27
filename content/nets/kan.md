# KAN: networks with learned curves

In a usual network each line has one number and each point a fixed bend. A Kolmogorov–Arnold network turns this round: every line has its own curve, and the points only add. For few inputs you can read the result like a formula.

[lab:kanlab]

## The mathematics

The idea goes back to a theorem of Kolmogorov (1957): a continuous function of many variables can be written with sums and functions of one variable.

$$ f(x_1,\dots,x_n)=\sum_{q=1}^{2n+1}\Phi_q\Big(\sum_{p=1}^{n}\phi_{q,p}(x_p)\Big) $$

In a KAN each $\phi$ is a sum of small bumps with learned heights, $\phi(x)=\sum_k c_k\,B_k(x)$.

## Solved example

Three bumps $B_k(x)=e^{-(x-k)^2}$ at $k=-1,0,1$ with heights $c=(0,\,1,\,2)$. At $x=0.5$:

- $B_{-1}=e^{-2.25}=0.105,\ B_0=e^{-0.25}=0.779,\ B_1=e^{-0.25}=0.779$
- $\phi(0.5)=0\cdot0.105+1\cdot0.779+2\cdot0.779=2.34$

## Good and bad

- **Good:** you can plot each curve and ask whether it makes sense. A curve that rises with kurtosis agrees with physics.
- **Good:** smooth functions with few inputs need few weights.
- **Bad:** slower than a usual network with the same number of weights, and results on classification are mixed.
- In our field KAN layers often replace the last layers of a [CNN](#nets-cnn) or [transformer](#nets-transformer).

## Code

```python
import torch
from torch import nn

class KANLayer(nn.Module):
    """Every pair of input and output has its own curve, a sum of bell curves."""
    def __init__(self, inp, out, bumps=7):
        super().__init__()
        self.register_buffer("k", torch.linspace(-2, 2, bumps))
        self.c = nn.Parameter(torch.randn(inp, bumps, out) * 0.1)
        self.straight = nn.Linear(inp, out)
    def forward(self, x):                                      # [batch, inp]
        B = torch.exp(-((x[:, :, None] - self.k) * (len(self.k) - 1) / 4) ** 2)
        return torch.einsum("bik,iko->bo", B, self.c) + self.straight(x)

net = nn.Sequential(KANLayer(10, 8), nn.Tanh(), KANLayer(8, 3))
print(net(torch.randn(4, 10)).shape)                           # torch.Size([4, 3])
```

[lab:nettrain kind=kan]

[lab:refs kind=kan]
