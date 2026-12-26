# Kinds of graphs and networks

[lab:graphkinds]

## The networks

| Network | Idea | Use it when |
|---|---|---|
| GCN | average of the neighbours | a first try, few sensors |
| [GraphSAGE](https://arxiv.org/abs/1706.02216) | learns how to combine neighbours | sensors are added later |
| [GAT](https://arxiv.org/abs/1710.10903), GATv2 | learns who matters | you want to see which sensors counted |
| GIN | adds instead of averaging | the pattern of connections matters |
| ChebNet | filters on the graph's own frequencies | many sensors on a regular layout |
| Message passing | lines carry data too | distances, stiffness or gear ratios are known |
| R-GCN, HAN, HGT | own weights for each kind of node or line | vibration, temperature and current together |
| ST-GCN | messages through time as well | speed changes, long records |
| [Hypergraph network](https://doi.org/10.1609/aaai.v33i01.33013558) | one connection for a whole group | several sensors on one shaft or housing |
| Graph transformer | attention between all nodes | many nodes and a lot of data |
| Graph autoencoder | rebuilds the graph | only healthy data |

## Hypergraphs

A line joins two sensors. A hyperedge joins a group. With the table $H$, where $H_{ie}=1$ if sensor $i$ is in group $e$, one layer is

$$ X'=\sigma\!\left(D_v^{-1/2}HWD_e^{-1}H^\top D_v^{-1/2}X\Theta\right) $$

Read it from right to left: sensors send to their groups, groups are weighted, groups send back.

## The graph has frequencies

With the Laplacian $L=D-A$, the value $x^\top Lx=\sum_{(i,j)\in E}(x_i-x_j)^2$ is small when neighbours agree. Eigenvectors of $L$ with small eigenvalues are smooth over the machine, those with large ones change from sensor to sensor. A local fault is a "high frequency" on the graph, and many layers of averaging are a low-pass filter. That is over-smoothing in one sentence.

## Which part of the graph decided?

GNNExplainer looks for the few nodes and lines that keep the answer the same. Test it: remove them, and the answer should change. A map of attention weights alone [is not a proof](#ai-explainable).

## Read on

[Li et al. 2022](https://doi.org/10.1016/j.ymssp.2021.108653) give a guideline and a benchmark for machines. A recent example for several kinds of sensors is [Han et al. 2026](https://doi.org/10.1016/j.inffus.2025.104106): nearly perfect when data of the new condition may be used, about 83% when that condition is unseen. That gap is worth more attention than the choice of the network.
