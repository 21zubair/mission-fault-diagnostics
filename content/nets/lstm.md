# LSTM: long short-term memory

An LSTM has a second, protected memory and three gates that decide what to forget, what to store and what to show. It can remember a hit over hundreds of steps.

[lab:recur kind=lstm]

## The mathematics

With $z_t=[h_{t-1},x_t]$:

$$ \begin{aligned} f_t&=\sigma(W_fz_t+b_f) &&\text{forget}\\ i_t&=\sigma(W_iz_t+b_i) &&\text{store}\\ \tilde c_t&=\tanh(W_cz_t+b_c) &&\text{new idea}\\ c_t&=f_t\odot c_{t-1}+i_t\odot\tilde c_t &&\text{long memory}\\ o_t&=\sigma(W_oz_t+b_o),\quad h_t=o_t\odot\tanh(c_t) &&\text{output} \end{aligned} $$

The long memory is only multiplied by $f_t$ and added to. With $f_t$ near one, the gradient passes almost unchanged.

## Solved example

One number of memory. Old values $c_{t-1}=0.8$, $h_{t-1}=0.5$. The gates give $f=0.9$, $i=0.2$, $\tilde c=-0.6$, $o=0.7$.

- $c_t=0.9\cdot0.8+0.2\cdot(-0.6)=0.72-0.12=0.60$
- $h_t=0.7\cdot\tanh(0.60)=0.7\cdot0.537=0.376$

After 100 more steps with $f=0.99$ and no new input, $0.99^{100}=0.37$ of the memory is still there. The plain RNN with 0.9 kept $0.00003$.

**How many weights?** Four blocks: $4\,(n_hn_x+n_h^2+n_h)$. For 32 inputs and 64 cells: $4\,(2048+4096+64)=24\,832$.

## For machines

| Task | Input at each step | Note |
|---|---|---|
| Remaining life of an engine | sensors of one flight | the classic use, see [C-MAPSS](#prognosis-engines) |
| Wear of a bearing | features of one window per minute | trend over days |
| Wind turbine data | ten-minute values | predict the temperature, watch the error |
| Raw vibration | pieces of 32 to 64 samples | a [CNN](#nets-cnn) in front helps |

**BiLSTM** reads in both directions. Good for finished recordings, impossible for live warning, because it looks into the future. **CNN-LSTM**: the CNN finds hits, the LSTM their rhythm.

## Code

```python
import torch
from torch import nn

class LifeLSTM(nn.Module):
    """Remaining useful life from the last cycles [batch, cycles, sensors]."""
    def __init__(self, sensors=14, hidden=64):
        super().__init__()
        self.lstm = nn.LSTM(sensors, hidden, num_layers=2, dropout=0.2, batch_first=True)
        self.out = nn.Sequential(nn.Linear(hidden, 32), nn.ReLU(), nn.Linear(32, 1))
        for name, p in self.lstm.named_parameters():
            if "bias" in name:                       # start with an open forget gate
                n = p.numel() // 4
                p.data[n:2 * n].fill_(0.5)           # PyTorch adds two biases: 0.5 + 0.5 = 1
    def forward(self, x):
        h, _ = self.lstm(x)
        return self.out(h[:, -1]).squeeze(1)         # the last step knows the whole past

print(LifeLSTM()(torch.randn(4, 30, 14)).shape)      # torch.Size([4])
```

[lab:nettrain kind=lstm]

[lab:refs kind=lstm]
