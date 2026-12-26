# Prognosis metrics

A prediction that is off by ten days is fine one year ahead and useless one week ahead. Prognosis needs its own metrics.

[lab:progmetrics]

These follow [Saxena et al. 2010](https://doi.org/10.36001/ijphm.2010.v1i1.1336). $r(t)$ is the predicted and $r^*(t)$ the true remaining life.

## Prognostic horizon

From when on can you trust it? The horizon is the time left when the prediction enters a band around the truth **and stays there**:

$$ PH=T_{EoL}-t_i,\qquad t_i=\min\bigl\{t_j:\ |r(t_k)-r^*(t_k)|\le\alpha\,T_{EoL}\ \ \forall\,k\ge j\bigr\} $$

Long is good. It must be longer than the time you need for the repair.

## α–λ accuracy

Is the relative error small enough at time $t_\lambda$? The band becomes narrower towards the end:

$$ (1-\alpha)\,r^*(t_\lambda)\ \le\ r(t_\lambda)\ \le\ (1+\alpha)\,r^*(t_\lambda) $$

## Relative accuracy

$$ RA(t)=1-\frac{|r^*(t)-r(t)|}{r^*(t)},\qquad CRA=\frac1{|L|}\sum_{t\in L}RA(t) $$

1 is perfect. It becomes negative if the error is larger than the remaining life.

## Convergence

How fast does the error shrink? With error curve $M(t)$, take the centre of the area under it. The distance from the start of prediction to this centre is the convergence. Small is good.

## Error measures

| Metric | Formula | Note |
|---|---|---|
| MAE | $\frac1n\sum\lvert d_i\rvert$ | easy to explain |
| RMSE | $\sqrt{\frac1n\sum d_i^2}$ | large errors count more |
| MAPE | $\frac{100}n\sum\left\lvert\frac{d_i}{r_i^*}\right\rvert$ | explodes near the end of life |
| NASA score | exponential, see [engines](#prognosis-engines) | late is worse than early |

## Judging the interval

**Coverage.** How often does the truth lie in the 90 % interval? It should be close to 90 %:
$PICP=\frac1n\sum\mathbb 1[l_i\le r_i^*\le u_i]$.

**Width.** Narrow is good, but only if the coverage is right: $\frac1n\sum(u_i-l_i)$.

**Both in one.** The continuous ranked probability score compares the whole predicted distribution $F$ with the truth:

$$ CRPS=\int\bigl(F(x)-\mathbb 1[x\ge r^*]\bigr)^2dx $$

## The metric that counts in the end

What did the decision cost? Compare your method with run-to-failure and with a fixed schedule, in money and in hours lost. [Reliability and hazard](#prognosis-reliability) shows how to calculate the other two.
