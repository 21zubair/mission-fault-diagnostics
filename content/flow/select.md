# Feature selection

Twenty-nine features sound better than four. But many of them say the same thing in other words. Orange cells mark such twins. Move the limits and see what stays.

[lab:twins]

## Two questions, in this order

1. **Relevance:** does the feature separate the classes? The Fisher score divides the distance between the groups by their width:

$$ F_j=\frac{\sum_k n_k(\mu_{kj}-\mu_j)^2}{\sum_k n_k\sigma_{kj}^2} $$

2. **Redundancy:** does it say something new? The correlation $r$ of two features answers this. Above about 0.9 they are twins, and the second one brings little.

> **Worked example.** Healthy: 100 windows, mean 3, scatter 0.5. Damaged: 100 windows, mean 6, scatter 1.0. Overall mean 4.5. Above: $100\cdot1.5^2+100\cdot1.5^2=450$. Below: $100\cdot0.25+100\cdot1=125$. $F=3.6$. If the damaged windows had a mean of 3.5, the score would be 0.1: useless alone.

## Why not simply keep all?

- **Fewer examples than you think.** Twenty recordings are twenty independent examples, not 448.
- **More places to go wrong.** Each feature that changes with load can pull the decision to the wrong side.
- **Explaining.** Four numbers can be discussed with a maintenance engineer.

Sometimes all features together still win. The bars in the lab show it honestly for this data.

## Select inside the training data

The ranking above uses only light loads; the test uses heavy ones. If you rank with all data, the test has already helped to choose, and the result is too good. With cross-validation, repeat the selection in every fold.

## Six methods compared

[lab:select]

[Feature selection in detail](#features-selection) explains Fisher score, mutual information, ReliefF, mRMR, forests and forward search. [Selection in code](#code-features) shows the same in Python.
