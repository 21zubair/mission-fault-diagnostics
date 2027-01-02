# Filters

A filter gives each feature a mark from a formula. No classifier is trained. That makes filters fast, and their choice fits every model.

[lab:selbook kind=filter]

## Which ruler for which relation?

| You expect | Use |
|---|---|
| a straight line to a number, such as wear | Pearson |
| always rising, not straight | Spearman, Kendall |
| two or more classes with different means | Fisher score, ANOVA, Welch |
| the same with wild values | Kruskal–Wallis |
| counts and categories | chi-square, gain ratio |
| any curve | mutual information, distance correlation, HSIC |
| features that work only together | ReliefF, MultiSURF |
| no labels | Laplacian score, MCFS, UDFS |

> **A common slip.** Correlation with class numbers. If 1 is healthy, 2 inner ring and 3 outer ring, the numbers have no order. Another numbering gives another correlation. For three or more classes use ANOVA, mutual information or ReliefF.
