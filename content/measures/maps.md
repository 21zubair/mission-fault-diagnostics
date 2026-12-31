# Maps: PCA and t-SNE

Nearly every paper on diagnosis ends with a map of coloured dots. Each dot is a window of the signal, described by many features and pressed onto a plane. Such a map is a good question and a bad proof. Here are 448 real windows of 20 bearings, 29 features each.

[lab:maps3]

The height of a dot says how many of its ten nearest neighbours have the same fault. Windows of the same recording do not count as neighbours, because they are always close.

## What to try

1. Choose the colour "recording". Many of the beautiful islands are single recordings. A map coloured only by fault never tells you that.
2. Set the neighbours to 5, then to 100. The same data give many crumbs or a few large lands. [How to use t-SNE effectively](https://doi.org/10.23915/distill.00002) shows more of these effects.
3. Press "Another start". Places and distances of the islands change. They carry no meaning.
4. Choose only the envelope lines. Fewer features, but which picture is honest?

## What the map calculates

**PCA** turns the cloud and looks at it from the side with the largest spread ([Pearson 1901](https://doi.org/10.1080/14786440109462720)):

$$C=\frac1N Z^\top Z,\quad C\,v_j=\lambda_j v_j,\quad y_{ij}=z_i^\top v_j,\quad \text{share}_j=\frac{\lambda_j}{\sum\lambda}$$

**t-SNE** ([van der Maaten and Hinton 2008](https://www.jmlr.org/papers/v9/vandermaaten08a.html)) makes two lists of neighbours, one from the features and one from the map, and moves the dots until the lists agree:

$$p_{j|i}=\frac{e^{-\|x_i-x_j\|^2/2\sigma_i^2}}{\sum_{k\ne i}e^{-\|x_i-x_k\|^2/2\sigma_i^2}},\qquad q_{ij}=\frac{(1+\|y_i-y_j\|^2)^{-1}}{\sum_{k\ne l}(1+\|y_k-y_l\|^2)^{-1}},\qquad \min_Y\sum_{i\ne j}p_{ij}\ln\frac{p_{ij}}{q_{ij}}$$

[UMAP](https://doi.org/10.21105/joss.00861) follows the same idea with another measure of neighbourhood.

## Numbers that belong beside every map

- **[Silhouette](https://doi.org/10.1016/0377-0427(87)90125-7)** $\dfrac{b-a}{\max(a,b)}$ on the features, not on the picture. $a$: mean distance to the own group, $b$: to the next one.
- **Purity of the neighbours** with the own recording left out.
- For groups found without names: the **[adjusted Rand index](https://doi.org/10.1007/BF01908075)** against the true faults.

A map belongs in a paper with: the data (training or test?), the features, the perplexity, the start, and a second colouring by recording.
