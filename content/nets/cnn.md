# CNN: convolutional network

A small filter slides along the signal and asks the same question everywhere: "Is my pattern here?" That fits hits in vibration, which look alike but come at any time.

[lab:cnnlook]

## The mathematics

One filter $w$ of length $K$ gives one row of answers:

$$ h[n]=\mathrm{ReLU}\Big(\sum_{k=0}^{K-1}w[k]\,x[n+k]+b\Big) $$

**Pooling** keeps the largest of two neighbours, so the row becomes half as long. The next layer then sees twice as far. At the end, the mean of each row goes to a small classifier.

## Solved example

Signal $x=(0,\,1,\,3,\,1,\,0)$, filter $w=(-1,\,2,\,-1)$, $b=0$.

- $n=0$: $-1\cdot0+2\cdot1-1\cdot3=-1$, after ReLU **0**
- $n=1$: $-1\cdot1+2\cdot3-1\cdot1=4$, stays **4**
- $n=2$: $-1\cdot3+2\cdot1-1\cdot0=-1$, after ReLU **0**

The filter answers exactly at the peak. Pooling over the three values gives 4: "there was a peak", no matter where.

**How many weights?** A layer with 8 filters of length 32 on one channel has $8\cdot32+8=264$. A fully connected layer from 1,024 samples to 8 neurons has $1024\cdot8+8=8200$.

## Important forms

| Form | Idea | For machines |
|---|---|---|
| **Wide first filter** (WDCNN) | 64 samples, about one ringing | first choice for raw vibration |
| **Residual network** | $y=x+F(x)$: each layer learns only a change | many layers without fading gradients |
| **Shrinkage network** | learns a threshold for noise | strong noise |
| **Inception, multiscale** | short and long filters side by side | fast bearing hits and slow gear waves |
| **2D CNN** | reads a spectrogram or scalogram as a picture | changing speed |
| **Sinc, wavelet layers** | filters are band-passes with two free numbers | readable, few weights |
| **ConvNeXt** | large filters, ideas from transformers | larger data |

## Code

```python
import torch
from torch import nn

class WideCNN(nn.Module):
    """Raw vibration [batch, channels, samples] to class scores."""
    def __init__(self, channels=1, classes=3):
        super().__init__()
        self.net = nn.Sequential(
            nn.Conv1d(channels, 16, 64, stride=8, padding=28), nn.BatchNorm1d(16), nn.ReLU(), nn.MaxPool1d(2),
            nn.Conv1d(16, 32, 3, padding=1), nn.BatchNorm1d(32), nn.ReLU(), nn.MaxPool1d(2),
            nn.Conv1d(32, 64, 3, padding=1), nn.BatchNorm1d(64), nn.ReLU(),
            nn.AdaptiveAvgPool1d(1), nn.Flatten(), nn.Dropout(0.3), nn.Linear(64, classes))
    def forward(self, x):
        return self.net(x)

print(WideCNN()(torch.randn(4, 1, 2048)).shape)  # torch.Size([4, 3])
```

## When not

- Slow data with a few samples per hour: use a [recurrent network](#nets-rnn).
- A pattern that depends on the shaft angle: first [resample to angle](#signals-order-tracking).
- Fewer than some hundred windows: use features.

[lab:nettrain kind=wdcnn]

[lab:refs kind=cnn+resnet]
