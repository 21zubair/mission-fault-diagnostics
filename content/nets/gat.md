# GNN family: GAT, SAGE, GIN and others

GNN is the name of the whole family, GCN is one member. The members differ in one question: how does a sensor listen to its neighbours?

[lab:gnnstep kind=gat]

## One frame for all

$$ h_i'=\text{update}\Big(h_i,\ \underset{j\in N(i)}{\text{collect}}\ \text{message}(h_i,h_j,e_{ij})\Big) $$

| Network | Message and collecting | Use it when |
|---|---|---|
| **GCN** | fixed weights from the number of links | first try |
| **GraphSAGE** | mean of the neighbours, own value kept apart | sensors are added later |
| **GAT** | learned attention | you want to see which sensor counts |
| **GIN** | sum | the number of neighbours matters |
| **MPNN** | links carry numbers too | stiffness, distance, gear ratio known |
| **Heterogeneous** | own weights for each kind of sensor | vibration, heat and current together |
| **Spatio-temporal** | graph in space, CNN or GRU in time | many sensors over a long time |
| **Hypergraph** | one link joins many nodes | all sensors of one shaft |

## Attention between sensors

$$ \alpha_{ij}=\frac{\exp\big(\text{LeakyReLU}(a^\top[Wh_i\,\|\,Wh_j])\big)}{\sum_{k\in N(i)}\exp\big(\text{LeakyReLU}(a^\top[Wh_i\,\|\,Wh_k])\big)},\qquad h_i'=\sigma\Big(\sum_j\alpha_{ij}Wh_j\Big) $$

## Solved example

A gearbox sensor has two neighbours and itself. The scores are $e=(2.0,\ 0.5,\ 1.0)$ for bearing, foot and itself.

- $e^{2}=7.39,\ e^{0.5}=1.65,\ e^{1}=2.72$, sum $11.76$
- Weights: $0.63,\ 0.14,\ 0.23$

The bearing gets 63 percent of the attention. Over many windows this number tells which sensor carries the evidence.

## Code

```python
import torch
from torch import nn

class GATLayer(nn.Module):
    def __init__(self, inp, out):
        super().__init__()
        self.W, self.a, self.b = nn.Linear(inp, out), nn.Linear(out, 1), nn.Linear(out, 1)
    def forward(self, x, A):                                  # x [batch, nodes, inp]
        h = self.W(x)
        e = nn.functional.leaky_relu(self.a(h) + self.b(h).transpose(1, 2), 0.2)
        e = e.masked_fill((A + torch.eye(len(A))) == 0, float("-inf"))
        self.weights = e.softmax(2)                           # who listens to whom
        return torch.relu(self.weights @ h)

A = torch.tensor([[0., 1, 0], [1, 0, 1], [0, 1, 0]])
layer = GATLayer(16, 32)
print(layer(torch.randn(4, 3, 16), A).shape, layer.weights[0, 0, 2].item())  # torch.Size([4, 3, 32]) 0.0
```

A full library with fast versions: [PyTorch Geometric](https://pytorch-geometric.readthedocs.io/).

[lab:nettrain kind=gat]

[lab:refs kind=gnn]
