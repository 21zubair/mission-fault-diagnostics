# Mathematics of prognosis

Damage grows, but not evenly. Many equal machines give many different lives. When does each one reach the limit?

[lab:wiener3]

## Damage as a walk uphill

$$D(t)=D_0+\mu t+\sigma B(t),\qquad f(t)=\frac{L}{\sqrt{2\pi\sigma^2t^3}}\exp\!\left(-\frac{(L-\mu t)^2}{2\sigma^2t}\right)$$

$L$ is the way that is left to the limit. The mean life is $L/\mu$, its variance $L\sigma^2/\mu^3$. The curve leans to the left with a long tail to the right: some machines last much longer than the mean.

## Four other laws

| Law | Formula | For |
|---|---|---|
| [Weibull](https://doi.org/10.1115/1.4010337) | $R(t)=e^{-(t/\eta)^\beta}$ | many equal parts; $\beta<1$ early failures, $\beta>1$ wear |
| [Paris](https://doi.org/10.1115/1.3656900) | $\dfrac{da}{dN}=C(\Delta K)^m$ | cracks in shafts, blades, gears |
| [Cox](https://doi.org/10.1111/j.2517-6161.1972.tb00899.x) | $h(t)=h_0(t)\,e^{\beta^\top x}$ | how load and temperature shorten the life |
| Arrhenius | $L=A\,e^{E_a/kT}$ | insulation, electronics; about half the life for ten degrees more |

## Follow the damage: filters

$$\hat x\leftarrow\hat x+K(z-H\hat x),\qquad K=\frac{PH^\top}{HPH^\top+R}$$

The [filter of Kalman](https://doi.org/10.1115/1.3662552) mixes forecast and measurement by their doubt. $K$ near 1 trusts the sensor, near 0 the model. For curved laws, [a cloud of particles](https://doi.org/10.1109/78.978374) does the same.

## Growth by a share

If a crack grows by the same share each day, $a(t)=a_0e^{rt}$, the time left is $\ln(a_L/a_0)/r$. Half the start size buys only $\ln2/r$ days more. Early finding helps, but less than one hopes.

Try more: [How long does a fault take?](#prognosis-life), [Reliability](#prognosis-reliability), [Five models with code](#prognosis-models).
