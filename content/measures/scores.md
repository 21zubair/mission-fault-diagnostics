# One number: scores

A score is one number. But the same method gives another number for another split. So a result is not a point but a small crowd of points, and the picture decides how much of it the reader sees. All results below are real: a classical method on the 20 public MFPT bearing recordings, 40 different splits, whole recordings kept apart, and five versions with one part taken away.

[lab:scores3]

## Which picture?

| Picture | Shows | Use it when |
|---|---|---|
| Column with the mean | one number | never alone |
| Mean and scatter | two numbers | the results are roughly even around the mean |
| Box | five numbers and the outliers | you compare many methods in little space |
| [Violin](https://doi.org/10.1080/00031305.1998.10480559) | the whole form | there are more than about 30 results |
| Every result | everything | there are fewer than about 50 results |

## Standard deviation, standard error, confidence interval

Three different things that all look like a little line on a column. For $n$ results $s_i$ with mean $\bar s$:

$$SD=\sqrt{\frac{\sum(s_i-\bar s)^2}{n-1}},\qquad SE=\frac{SD}{\sqrt n},\qquad \bar s\pm t_{0.975,\,n-1}\,SE$$

The SD says how much **one** new split may differ. The SE says how well the **mean** is known; it gets small when you simply repeat more often. A caption without the name of the line is worthless.

## Is the difference real?

Compare **pairs**: both methods on the same split, then look at the differences $d_i$. Repeated splits share most of their training data, so the usual t-test is too optimistic. A common correction for $n$ splits with $n_{te}$ test and $n_{tr}$ training windows is

$$t=\frac{\bar d}{\sqrt{\left(\frac1n+\frac{n_{te}}{n_{tr}}\right)s_d^2}}$$

With several data sets, use the [signed rank test](https://doi.org/10.2307/3001968) (Wilcoxon 1945) or mean ranks, as [Demšar explains](http://www.jmlr.org/papers/v7/demsar06a.html). The lab for that is on [Result figures](#learning-results).

## What to try

- Set the repeats to 3. Which method looks best now? Then go back to 40.
- Switch from "new recordings" to "mixed windows". Everything rises and the scatter nearly disappears. Nothing got better: the test got easier.
- Take the noise away. Which part of the method was only needed because of the noise?
