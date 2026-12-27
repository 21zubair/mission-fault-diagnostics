# GRU: gated recurrent unit

A GRU does the work of an LSTM with one memory and two gates. It has a quarter fewer weights, trains faster, and on small data it is often as good.

[lab:recur kind=gru]

## The mathematics

$$ \begin{aligned} z_t&=\sigma(W_z[h_{t-1},x_t]) &&\text{update}\\ r_t&=\sigma(W_r[h_{t-1},x_t]) &&\text{reset}\\ \tilde h_t&=\tanh(W[r_t\odot h_{t-1},x_t]) &&\text{new idea}\\ h_t&=(1-z_t)\odot h_{t-1}+z_t\odot\tilde h_t &&\text{mix} \end{aligned} $$

One gate $z_t$ does two jobs: what is not renewed is kept.

## Solved example

Old memory $h_{t-1}=0.6$, update gate $z=0.25$, new idea $\tilde h=-0.2$:

$$ h_t=0.75\cdot0.6+0.25\cdot(-0.2)=0.45-0.05=0.40 $$

**How many weights?** Three blocks instead of four: $3\,(n_hn_x+n_h^2+n_h)$. For 32 inputs and 64 cells $18\,624$, against $24\,832$ for the LSTM.

## LSTM or GRU?

| | LSTM | GRU |
|---|---|---|
| Memories | two | one |
| Gates | three | two |
| Weights | 100% | 75% |
| Little data | | often better |
| Very long dependencies | often better | |

Published comparisons do not agree on a winner. Try both with several seeds.

## Code

```python
import torch
from torch import nn

class CnnGru(nn.Module):
    """A CNN shortens the raw signal, a GRU reads the rhythm of the hits."""
    def __init__(self, channels=1, classes=3, hidden=48):
        super().__init__()
        self.cnn = nn.Sequential(nn.Conv1d(channels, 16, 64, 8, 28), nn.ReLU(), nn.MaxPool1d(2),
                                 nn.Conv1d(16, 32, 5, padding=2), nn.ReLU(), nn.MaxPool1d(2))
        self.gru = nn.GRU(32, hidden, batch_first=True, bidirectional=True)
        self.out = nn.Linear(2 * hidden, classes)
    def forward(self, x):
        h, _ = self.gru(self.cnn(x).transpose(1, 2))   # [batch, steps, filters]
        return self.out(h.mean(1))

print(CnnGru()(torch.randn(4, 1, 2048)).shape)          # torch.Size([4, 3])
```

[lab:nettrain kind=gru]

[lab:refs kind=gru]
