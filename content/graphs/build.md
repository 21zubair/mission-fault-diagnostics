# Building the graph

The network is ready-made; the graph is your job. It decides what the network can learn, so it deserves more care than the number of layers.

[lab:graphbuild]

## Five ways

| Graph | Nodes | Lines | Good for |
|---|---|---|---|
| **From the drawing** | sensors | parts that touch or share a shaft | machines you know |
| **From similarity** | sensors | correlation, mutual information, coherence | machines you do not know |
| **From features** | features of one sensor | features that move together | one sensor, many features |
| **From time** | windows of the signal | next in time, or alike | trends and slow changes |
| **From knowledge** | parts, faults, symptoms | facts from experts | explaining a result |

## From similarity, step by step

1. Calculate a feature for every sensor in many short windows.
2. Compare all pairs, for example with the correlation $r_{ij}$.
3. Keep the strong ones: $A_{ij}=1$ if $|r_{ij}|\ge\tau$, or the $k$ most similar for each node.

$\tau$ and $k$ are settings like any other. Choose them on validation data, never on the test.

## Three traps

**A common cause.** When speed or load changes, everything rises together. In the lab, switch the speed to *changing*: the correlation graph turns into "everything with everything". Compare only windows at the same speed, or divide by the healthy value [at that condition](#multi-regimes).

**A graph from the test data.** Correlations calculated over the whole data set already contain the test part. Use training recordings only.

**One window, one graph, one label.** If the graph is built from the same window that is classified, it is a feature like any other. Then compare it with a simple network that gets the correlation table as input.

## Let the network find the graph

Some methods learn $A$ together with the weights. That needs more data, and two runs often give two different graphs. Look at the result before you believe it: an engineer should be able to explain at least the strongest lines.
