# Reliability and hazard

Before any sensor shows a fault, statistics of many machines tell you what to expect.

[lab:hazard]

## The Weibull distribution

$$ R(t)=e^{-(t/\eta)^\beta},\qquad f(t)=\frac\beta\eta\left(\frac t\eta\right)^{\beta-1}e^{-(t/\eta)^\beta},\qquad h(t)=\frac{f(t)}{R(t)}=\frac\beta\eta\left(\frac t\eta\right)^{\beta-1} $$

$R$ is the share that survives, $f$ the density of failures, and $h$ the **hazard**: the failure rate among those still alive. $\eta$ is the age at which 63 % have failed.

| Shape β | Hazard | Meaning | What to do |
|---|---|---|---|
| below 1 | falls | early failures: bad mounting, bad parts | improve quality, test before use; no schedule |
| 1 | constant | random events | watch the condition; keep spares |
| 1 to 4 | grows | wear and fatigue | replace by age or by condition |
| above 4 | grows fast | strong wear-out | a schedule works well |

The three together form the **bathtub curve**. Many machines do not follow it: a famous study of aircraft parts found that only a small share showed a clear wear-out age. That is why condition monitoring exists.

## Mean life

$$ MTTF=\int_0^\infty R(t)\,dt=\eta\,\Gamma\!\left(1+\frac1\beta\right) $$

For repairable machines, availability is $A=\dfrac{MTBF}{MTBF+MTTR}$. With 2,000 hours between failures and 20 hours of repair it is 99.0 %.

## When to replace

Replacing at age $T$ costs $c_p$ if planned and $c_f$ if the part fails first. The mean cost per hour is

$$ C(T)=\frac{c_pR(T)+c_f\,(1-R(T))}{\int_0^TR(t)\,dt} $$

The lab finds the smallest value. **A schedule only pays if $\beta>1$ and $c_f>c_p$.** Try $\beta=0.8$: every planned change makes it worse.

## Fitting from data

Sort the failure times $t_{(i)}$ and use the median rank $F_i\approx\dfrac{i-0.3}{n+0.4}$. Then

$$ \ln\bigl(-\ln(1-F_i)\bigr)=\beta\ln t_{(i)}-\beta\ln\eta $$

is a straight line with slope $\beta$. Machines that are still running are **censored** data. Leaving them out makes life look too short. Use the likelihood instead: $\ln\mathcal L=\sum_{failed}\ln f(t_i)+\sum_{running}\ln R(t_i)$.

## Adding condition

The proportional hazards model joins age and sensors, for example vibration $z$:

$$ h(t,z)=\frac\beta\eta\left(\frac t\eta\right)^{\beta-1}\exp(\gamma^\top z) $$

It is the bridge from reliability to prognosis. [Jardine et al. 2006](https://doi.org/10.1016/j.ymssp.2005.09.012) review this and related methods.

All the well-known curves side by side: [the famous curves](#intro-curves).
