# Hierarchical entropy

Multiscale entropy throws the fast part of the signal away. Hierarchical entropy keeps both halves: it splits the signal into a **slow part** and a **fast part**, then splits both again. The result is a tree, and in every box you may calculate **any** [basic entropy](#features-entropy).

[lab:hier]

## One split

$$ Q_0(x)_j=\frac{x_{2j}+x_{2j+1}}2 \qquad Q_1(x)_j=\frac{x_{2j}-x_{2j+1}}2 $$

$Q_0$ takes averages of neighbours (L, low). $Q_1$ takes half their difference (H, high).

> **Worked example.** $x=4,2,6,8$. Averages: $3,7$. Half differences: $1,-1$. Nothing is lost: $3+1=4$, $3-1=2$, $7-1=6$, $7+1=8$.

After $k$ levels there are $2^k$ boxes. Together with the levels above, three splits give $1+2+4+8=15$ values.

## Read the tree

- **Left is slow, right is fast.** A second split of a fast part comes out in reversed order, so HH lies to the left of HL. The picture is already sorted.
- The bands are not cut sharply. These short averages leak into their neighbours; [wavelet packets](#signals-wavelet) cut more cleanly.
- The record halves at every level: from 4,096 samples, 512 are left after three splits. Three or four levels are the usual limit.

## Multiscale or hierarchical?

| | Multiscale | Hierarchical |
|---|---|---|
| Looks at | slow parts only | slow and fast parts |
| Gives | one value per scale | one value per box |
| Good for | wear, slow modulation | impacts, resonances |
| Danger | misses early bearing faults | many numbers, so [select](#features-selection) |

## Settings used here

Real recordings, 4,096 samples (168 ms). Entropy settings as on the [multiscale page](#features-multiscale), but $r$ follows the standard deviation of each box, so only the pattern counts and not the size.

## All hierarchical features

[lab:ftable kind=entropy-hierarchical]

Next: [multivariate entropy](#features-multivariate).
