# Measures of a forecast

A diagnosis is right or wrong. A forecast of the remaining life is early or late, wide or narrow, and it changes every day. So prognosis needs its own measures. Every hill below is one forecast, made while the machine was running.

[lab:life3]

## What to try

- **Error at the start 60 hours, learns quickly.** The RMSE is bad, the horizon is long. For planning the repair this forecast is good.
- **Error 0, width 2 hours.** Looks perfect, but the coverage falls: the promised range is too narrow for the scatter.
- **Error −40 hours.** Always too early. The score of 2008 forgives that more than a forecast that is too late.

## The measures and their formulas

With $r_*(t)$ the true remaining life at time $t$, $\hat r(t)$ the forecast, $d=\hat r-r_*$, and $EoL$ the end of life:

| Measure | Formula | Question |
|---|---|---|
| RMSE | $\sqrt{\frac1n\sum d^2}$ | How large is the error? |
| Score of the 2008 contest | $\sum\left(e^{-d/13}-1\right)$ for $d<0$, $\sum\left(e^{d/10}-1\right)$ else | Is it too late? |
| Prognostic horizon | $EoL-t_\alpha$, first time after which $\lvert d\rvert\le\alpha\,EoL$ always holds | From when on is it usable? |
| Alpha-lambda | $\lvert d(t_\lambda)\rvert\le\alpha\,r_*(t_\lambda)$ | Good enough at the fraction $\lambda$ of the life? |
| Relative accuracy | $1-\lvert d\rvert/r_*$ | Error compared with the life left? |
| Convergence | distance of the centre of the error area from the start | How quickly does it learn? |
| Coverage | share of cases with $l\le r_*\le u$ | Is the promise kept? |
| CRPS | $\int(F(x)-\mathbb 1[x\ge r_*])^2dx$ | Place and width in one number |

For a normal forecast with mean $\mu$ and scatter $\sigma$, and $z=(r_*-\mu)/\sigma$, the last one has a closed form:

$$\text{CRPS}=\sigma\left[z\,(2\Phi(z)-1)+2\varphi(z)-\frac1{\sqrt\pi}\right]$$

## Where they come from

The horizon, alpha-lambda, relative accuracy and convergence were proposed for prognosis by [Saxena and others in 2010](https://doi.org/10.36001/ijphm.2010.v1i1.1336). The score with 13 and 10 belongs to the [engine data of the 2008 contest](https://doi.org/10.1109/PHM.2008.4711414). CRPS is a "proper" score: nobody gains by lying about the own doubt ([Gneiting and Raftery 2007](https://doi.org/10.1198/016214506000001437)). Ranges that keep their promise without a formula for the noise: [conformal prediction](https://doi.org/10.1561/2200000101).

## The indicator behind the forecast

Before a forecast there is a health indicator. Monotonicity, trendability, prognosability and robustness measure whether it is fit for the job: [Health indicators](#prognosis-indicator). A step-by-step lab for the horizon is on [Prognosis metrics](#prognosis-scores).
