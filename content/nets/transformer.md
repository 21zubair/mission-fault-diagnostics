# Transformer: attention

A transformer cuts the signal into pieces and lets each piece look at all others. Two hits that are far apart can so be compared directly.

[lab:attention]

## The mathematics

Each piece becomes a question $q$, a key $k$ and a value $v$:

$$ \text{Attention}(Q,K,V)=\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt d}\right)V $$

Because the pieces have no order for this formula, a position is added to each. A block is attention plus a small network, each with a residual path and normalisation.

## Solved example

Three pieces, $d=1$. The question of piece 1 is $q=2$, the keys are $k=(2,\,0,\,1)$, the values $v=(10,\,20,\,30)$.

- Scores: $q\,k=(4,\,0,\,2)$
- $e^4=54.6,\ e^0=1,\ e^2=7.39$, sum $63.0$
- Weights: $(0.867,\ 0.016,\ 0.117)$
- Result: $0.867\cdot10+0.016\cdot20+0.117\cdot30=12.5$

Piece 1 listens mostly to itself and a little to piece 3.

**Cost:** 2,048 samples in pieces of 32 give 64 pieces and $64^2=4096$ weights of attention. Single samples would give 4 million.

## Forms for signals and machines

| Form | Idea |
|---|---|
| **Vision transformer** | pieces of a spectrogram |
| **Swin** | attention only inside moving windows, cheaper |
| **PatchTST** | pieces of a time series, each channel alone |
| **iTransformer** | each *sensor* is a piece: attention between sensors |
| **Informer, Autoformer** | shortcuts for very long series |
| **CNN + transformer** | the CNN makes good pieces, the most common form in our field |

Attention weights show where the network looked. They are a hint, not a proof: see [explainable AI](#ai-explainable).

## Code

```python
import torch
from torch import nn

class SignalTransformer(nn.Module):
    def __init__(self, channels=1, classes=3, piece=32, d=64, samples=2048):
        super().__init__()
        self.cut = nn.Conv1d(channels, d, piece, stride=piece)          # one vector per piece
        self.pos = nn.Parameter(torch.randn(1, samples // piece, d) * 0.02)
        layer = nn.TransformerEncoderLayer(d, nhead=4, dim_feedforward=128, dropout=0.1,
                                           batch_first=True, norm_first=True)
        self.body = nn.TransformerEncoder(layer, 3, enable_nested_tensor=False)
        self.out = nn.Linear(d, classes)
    def forward(self, x):
        z = self.cut(x).transpose(1, 2) + self.pos
        return self.out(self.body(z).mean(1))

print(SignalTransformer()(torch.randn(4, 1, 2048)).shape)               # torch.Size([4, 3])
```

**With little data** a transformer learns slowly, because it assumes nothing. Train it first [without labels](#nets-self) on many recordings.

How language models use the same idea: [attention for words](#language-attention).

[lab:nettrain kind=transformer]

[lab:refs kind=transformer+attention]
