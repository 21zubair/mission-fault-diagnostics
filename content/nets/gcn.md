# GCN: graph convolution

A graph network treats sensors as points that are linked. Each point collects the values of its neighbours, mixes them with its own and passes them on. The machine's structure becomes part of the network.

[lab:gnnstep kind=gcn]

## The mathematics

$$ H^{(l+1)}=\sigma\big(\hat A\,H^{(l)}W^{(l)}\big),\qquad \hat A=\tilde D^{-1/2}(A+I)\,\tilde D^{-1/2} $$

$A$ says who is linked, $I$ adds each point to itself, $\tilde D$ holds the numbers of links. $H$ has one row per sensor, $W$ is learned.

## Solved example

Three sensors in a row: motor – gearbox – generator. With own loops the numbers of links are $2,\,3,\,2$.

$$ \hat A=\begin{pmatrix}\tfrac12&\tfrac1{\sqrt6}&0\\ \tfrac1{\sqrt6}&\tfrac13&\tfrac1{\sqrt6}\\ 0&\tfrac1{\sqrt6}&\tfrac12\end{pmatrix} $$

Only the gearbox reports a fault, $h=(0,\,1,\,0)$. After one round

$$ \hat A\,h=(0.408,\ 0.333,\ 0.408) $$

The neighbours know of the fault now. After many rounds all sensors say the same. This is **over-smoothing**, the reason why graph networks have only two or three layers.

## What can be a node, what a link?

| Node | Link | Example |
|---|---|---|
| sensor | place on the machine, or correlation | wind turbine, engine |
| part | gear and shaft connections | gearbox with known structure |
| window of one signal | similar windows | bearing with one sensor |
| frequency band | neighbouring bands | one sensor |
| machine | same type, same wind farm | fleet |

How to build the graph, and an honest test of whether it helps: [building the graph](#graphs-build), [does the graph help?](#graphs-test)

## Code

```python
import torch
from torch import nn

def normalise(A):
    A = A + torch.eye(len(A))
    d = A.sum(1).pow(-0.5)
    return d[:, None] * A * d[None, :]

class GCN(nn.Module):
    """Sensors as nodes: x [batch, sensors, features], A [sensors, sensors]."""
    def __init__(self, A, features, hidden=32, classes=3):
        super().__init__()
        self.register_buffer("A", normalise(A))
        self.w1, self.w2, self.out = nn.Linear(features, hidden), nn.Linear(hidden, hidden), nn.Linear(hidden, classes)
    def forward(self, x):
        h = torch.relu(self.w1(self.A @ x))
        h = torch.relu(self.w2(self.A @ h))
        return self.out(h.mean(1))

line = torch.tensor([[0., 1, 0], [1, 0, 1], [0, 1, 0]])
print(normalise(line).round(decimals=3)[0])                       # tensor([0.5000, 0.4080, 0.0000])
print(GCN(line, 16)(torch.randn(4, 3, 16)).shape)                 # torch.Size([4, 3])
```

[lab:nettrain kind=gcn]

[lab:refs kind=gcn]
