# Judging a forecast

A forecast without a range is half a forecast. And a range is worth nothing until someone has checked how often it was right.

[lab:fig kind=prognosis-uncertainty]

## Where doubt comes from

| Source | Example | Can more data reduce it? |
|---|---|---|
| Measurement | sensor noise | partly |
| Model | wrong shape of the curve | yes |
| Material | two equal bearings, lives that differ by a factor of ten | no |
| Future | load and speed of next month | no |

The spread between equal bearings is real. Bearing life follows a Weibull law, and the usual catalogue value $L_{10}$ is the life that 90 percent reach:

$$R(t) = e^{-(t/\eta)^\beta}, \qquad L_{10} = \eta\,(-\ln 0.9)^{1/\beta}$$

## Is the range honest?

Say you give 90 percent ranges for 100 bearings. The truth should lie inside about 90 times. If it is 60, you are too sure. If it is 100, your ranges are too wide to help.

[code:prognosis.py#coverage]

**Conformal prediction** repairs a range without changing the model. Keep some finished lives aside, collect the errors $|y - \hat y|$ on them, and use their 90 percent quantile as half width. It works for any model, as long as the new unit is like the old ones.

## Late is worse than early

Too early costs a little life. Too late costs a machine. The score of the 2008 PHM challenge builds this in, with $d = \widehat{\mathrm{RUL}} - \mathrm{RUL}$:

$$s = \sum_i \begin{cases} e^{-d_i/13}-1 & d_i < 0 \;\text{(early)}\\ e^{\,d_i/10}-1 & d_i \ge 0 \;\text{(late)}\end{cases}$$

[code:prognosis.py#phm_score]

One very late forecast can dominate the sum, so also report the root mean square error and the share inside the cone.

## The cone

The $\alpha$-$\lambda$ test asks whether the forecast stays within $\pm\alpha$ of the true RUL at every moment. The band gets narrower as the end comes closer, just as the need for precision grows.

[code:prognosis.py#alpha_lambda]

## Fair tests for prognosis

- **Split by unit.** All windows of one bearing belong to one side. Neighbouring windows of the same life give a perfect and useless result.
- **Start late enough.** Report the first prediction time and show the error as a function of the remaining life.
- **Say what you knew.** Limit, scaling and smoothing must come from the training units.
- **Count units, not windows.** Fifteen bearings are fifteen samples, even with a million windows.
