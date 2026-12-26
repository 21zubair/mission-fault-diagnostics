# Aircraft engines: C-MAPSS

C-MAPSS is the best-known test for remaining life prediction. NASA simulated turbofan engines that wear out, each measured by 21 sensors once per flight ([Saxena et al. 2008](https://doi.org/10.1109/PHM.2008.4711414)).

[lab:enginerul]

The lab trains a small regression on 70 engines in your browser and tests it on 30 others.

> The data are **simulated**, not from real aircraft. They are used here because almost every paper on the topic uses them.

## The four parts

| Part | Training engines | Flight conditions | Kinds of fault |
|---|---|---|---|
| FD001 | 100 | 1 | 1 |
| FD002 | 260 | 6 | 1 |
| FD003 | 100 | 1 | 2 |
| FD004 | 249 | 6 | 2 |

## From sensors to life

**1. Throw away** the seven sensors that never change.

**2. Normalise**, for FD002 and FD004 within each flight condition: [how and why](#multi-regimes).

**3. Look back** over $w$ flights and calculate means or feed the whole window to a network.

**4. Cap the target.** A healthy engine shows no sign of its end, so the target is

$$ y=\min(RUL,\ 125) $$

**5. Fit.** Ridge regression has a direct solution:

$$ \hat w=(X^\top X+\lambda I)^{-1}X^\top y $$

**6. Judge** with the root mean square error and the NASA score, which punishes late predictions more than early ones:

$$ RMSE=\sqrt{\tfrac1n\sum d_i^2},\qquad S=\sum_i\begin{cases}e^{-d_i/13}-1,&d_i<0\\e^{d_i/10}-1,&d_i\ge0\end{cases},\qquad d_i=\hat y_i-y_i $$

## Published results

The best networks reach about 12 flights on FD001 and 18 on FD004. See the [table with sources](#learning-comparison).

## Read such papers with care

- Is the cap 125 or 130? A lower cap makes the error smaller.
- Was the test set used to stop the training?
- One lucky run or the mean of ten?
- The score grows exponentially, so a single bad engine can dominate it.
