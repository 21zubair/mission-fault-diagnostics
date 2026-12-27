# RNN: recurrent network

A recurrent network reads a sequence step by step and carries a memory. It was the first network for time series, and its weakness explains why LSTM and GRU exist.

[lab:recur kind=rnn]

## The mathematics

$$ h_t=\tanh(W_x x_t+W_h h_{t-1}+b) $$

The same weights are used at every step. The last memory $h_T$, or the mean of all, goes to the classifier.

## Solved example

One number of memory, $W_x=1$, $W_h=0.5$, $b=0$, input $x=(1,\,0,\,0)$, start $h_0=0$.

- $h_1=\tanh(1\cdot1+0.5\cdot0)=0.762$
- $h_2=\tanh(0+0.5\cdot0.762)=0.363$
- $h_3=\tanh(0+0.5\cdot0.363)=0.180$

After ten steps about 0.001 is left. **The memory fades** because it is multiplied by less than one each time.

## Why training is hard

The gradient travels back through the same multiplications:

$$ \frac{\partial h_T}{\partial h_t}=\prod_{k=t+1}^{T}\operatorname{diag}(1-h_k^2)\,W_h $$

Below one it vanishes, above one it explodes. With 100 steps and a factor of 0.9 only $0.9^{100}=2.7\cdot10^{-5}$ arrives. Clipping the gradient stops explosions. Against vanishing you need gates: [LSTM](#nets-lstm) and [GRU](#nets-gru).

## Code

```python
import torch
from torch import nn

class RNN(nn.Module):
    """Sequence [batch, steps, numbers per step] to class scores."""
    def __init__(self, inputs, hidden=64, classes=3):
        super().__init__()
        self.rnn = nn.RNN(inputs, hidden, batch_first=True)
        self.out = nn.Linear(hidden, classes)
    def forward(self, x):
        h, _ = self.rnn(x)
        return self.out(h.mean(1))

net = RNN(32)
x = torch.randn(4, 64, 32)              # 64 pieces of 32 samples
loss = nn.CrossEntropyLoss()(net(x), torch.tensor([0, 1, 2, 0]))
loss.backward()
nn.utils.clip_grad_norm_(net.parameters(), 1.0)
print(round(loss.item(), 1))
```

**Never feed single samples** of a 20 kHz signal: 2,048 steps are too many. Cut the window into pieces, or use features per window as steps.

[lab:nettrain kind=rnn]

[lab:refs kind=rnn]
