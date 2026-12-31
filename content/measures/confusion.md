# The confusion matrix

One table holds nearly every measure of a classifier. The rows are the truth, the columns are the answers. A good method builds high columns on the diagonal. Click on a column to change the result, and choose a measure on the right: the columns it uses light up, and the formula shows your numbers.

[lab:confmat3]

## What to try

- **"Always says healthy"**: accuracy 0.93, and not one fault was found. Balanced accuracy and Matthews correlation notice it at once.
- **"Faults are rare"**: the detection rates are the same as in many papers, but the precision falls, because a few false alarms among many healthy windows outnumber the true ones.
- **"Shouts too often"**: the fault classes look excellent. Only the first row shows the price.

## The formulas

With $C_{kj}$ the number of windows of class $k$ that got the answer $j$, $t_k=\sum_j C_{kj}$ the truth and $p_k=\sum_j C_{jk}$ the answers:

$$R_k=\frac{C_{kk}}{t_k},\qquad P_k=\frac{C_{kk}}{p_k},\qquad F_{1,k}=\frac{2P_kR_k}{P_k+R_k}=\frac{2C_{kk}}{t_k+p_k}$$

$$\text{macro }F_1=\frac1K\sum_k F_{1,k},\qquad \text{balanced accuracy}=\frac1K\sum_k R_k$$

$$\text{MCC}=\frac{cN-\sum_k t_kp_k}{\sqrt{(N^2-\sum_k p_k^2)(N^2-\sum_k t_k^2)}},\quad c=\sum_k C_{kk}\qquad \kappa=\frac{p_o-p_e}{1-p_e},\quad p_e=\frac{\sum_k t_kp_k}{N^2}$$

## How to show it in a paper

1. Counts **and** percent of each row. Percent alone hides rows with five windows.
2. The sum over all splits, or one table for each split, and say which.
3. Classes in a useful order: healthy first, then faults of one part side by side.
4. One colour from light to dark. Red and green next to each other are lost for one man in twelve.

## Read on

[An introduction to ROC analysis](https://doi.org/10.1016/j.patrec.2005.10.010) (Fawcett 2006), [a systematic analysis of performance measures](https://doi.org/10.1016/j.ipm.2009.03.002) (Sokolova and Lapalme 2009), [the correlation coefficient of Matthews](https://doi.org/10.1016/0005-2795(75)90109-9) (1975), [Cohen's kappa](https://doi.org/10.1177/001316446002000104) (1960), and [why the correlation is often the better choice](https://doi.org/10.1186/s12864-019-6413-7) (Chicco and Jurman 2020).
