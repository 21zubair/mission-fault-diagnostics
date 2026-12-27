# Mamba: state space models

A state space model carries a memory through the signal, like a recurrent network, but the memory follows a linear law that can be calculated very fast. Mamba adds a gate that chooses what is worth remembering.

[lab:ssmlab]

## The mathematics

A linear system, known from control engineering:

$$ \dot h(t)=A\,h(t)+B\,x(t),\qquad y(t)=C\,h(t) $$

Sampled with step $\Delta$:

$$ h_k=\bar A\,h_{k-1}+\bar B\,x_k,\qquad \bar A=e^{A\Delta} $$

In **S4** (2021) $A$, $B$, $C$ and $\Delta$ are learned but fixed for all inputs. In **Mamba** (2023) $B$, $C$ and $\Delta$ depend on the input $x_k$: a large step writes into the memory, a small one ignores the sample.

## Solved example

One state with $A=-2$ per second and sampling every $\Delta=0.01$ s:

$$ \bar A=e^{-0.02}=0.980 $$

After 50 samples $0.980^{50}=e^{-1}=0.37$ is left. A machine engineer knows this: it is a first-order low-pass with a time constant of $1/2=0.5$ s, or 50 samples.

## Why it is interesting for vibration

| | Cost for $L$ samples | Memory |
|---|---|---|
| Transformer | $L^2$ | sees everything at once |
| LSTM | $L$, one after the other | learned gates |
| Mamba | $L$, in parallel | linear states with a gate |

Raw signals are long: 10 seconds at 25.6 kHz are 256,000 samples. The states can also be read as damped oscillators, which is what a machine is. **Mamba-2** (2024) links the method with attention, and **Vision Mamba** reads spectrograms.

## Code, the simple idea

```python
import torch
from torch import nn

class SmallSSM(nn.Module):
    """Diagonal state space layer with an input gate. A teaching version, slow but readable."""
    def __init__(self, d=32):
        super().__init__()
        self.inp, self.gate, self.out = nn.Linear(d, d), nn.Linear(d, d), nn.Linear(d, d)
        self.log_tau = nn.Parameter(torch.linspace(0, 5, d))   # memories from 1 to 150 steps
    def forward(self, x):                                       # [batch, steps, d]
        u, g = self.inp(x), torch.sigmoid(self.gate(x))
        a = torch.exp(-1 / torch.exp(self.log_tau))
        h, y = torch.zeros_like(x[:, 0]), []
        for k in range(x.shape[1]):
            keep = 1 - g[:, k] * (1 - a)
            h = keep * h + g[:, k] * u[:, k]
            y.append(h)
        return x + self.out(torch.tanh(torch.stack(y, 1)))

print(SmallSSM()(torch.randn(2, 100, 32)).shape)                # torch.Size([2, 100, 32])
```

The fast original is on [GitHub](https://github.com/state-spaces/mamba).

[lab:nettrain kind=ssm]

[lab:refs kind=mamba]
