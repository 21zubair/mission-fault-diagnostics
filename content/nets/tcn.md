# TCN: temporal convolution

A temporal convolutional network looks only at the past, like a recurrent network, but calculates all steps at once, like a CNN. Growing gaps in the filters let it see far back.

[lab:tcnfield]

## The mathematics

A causal filter with gap (dilation) $d$:

$$ y[n]=\sum_{k=0}^{K-1}w[k]\,x[n-k\,d] $$

With $L$ layers and gaps $1,2,4,\dots,2^{L-1}$ one output sees

$$ R=1+(K-1)(2^L-1) $$

samples. Each layer adds its result to its input, as in a residual network.

## Solved example

You want to see three shaft turns at 1,500 rpm, sampled with 2,000 Hz: $3\cdot2000/25=240$ samples. With filters of length $K=3$:

- 6 layers: $1+2\cdot63=127$, too short
- 7 layers: $1+2\cdot127=255$, enough

Without gaps you would need $239/2\approx120$ layers.

## Against LSTM

| | TCN | LSTM |
|---|---|---|
| Calculation | all steps together, fast on a GPU | one after the other |
| Memory length | fixed by the design | learned |
| Live use | keeps the last $R$ samples | keeps two small vectors |

## Code

```python
import torch
from torch import nn

class Block(nn.Module):
    def __init__(self, c, k, d):
        super().__init__()
        self.pad = (k - 1) * d
        self.conv = nn.Conv1d(c, c, k, dilation=d)
    def forward(self, x):
        y = self.conv(nn.functional.pad(x, (self.pad, 0)))   # zeros only in front: no look into the future
        return x + torch.relu(y)

class TCN(nn.Module):
    def __init__(self, channels=1, classes=3, width=32, layers=7, k=3):
        super().__init__()
        self.start = nn.Conv1d(channels, width, 1)
        self.blocks = nn.Sequential(*[Block(width, k, 2 ** i) for i in range(layers)])
        self.out = nn.Linear(width, classes)
    def forward(self, x):
        return self.out(self.blocks(self.start(x)).mean(2))

print(TCN()(torch.randn(4, 1, 1024)).shape)                  # torch.Size([4, 3])
```

[lab:nettrain kind=tcn]

[lab:refs kind=tcn]
