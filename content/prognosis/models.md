# Five models with code

One bearing, one indicator, five ways to look ahead. Each model has its formula, its assumption and its code. The last part compares them on the same simulated bearing.

## 1. Extend the trend

Fit a growing curve and see when it meets the limit:

$$h(t) = c + a\,e^{b(t-t_0)}, \qquad \widehat{\mathrm{RUL}} = \frac{1}{b}\ln\frac{L-c}{a} \quad\text{at } t = t_0$$

Quick, clear, and often wrong early on, when noise decides about $b$.

[code:prognosis.py#exponential_rul]

## 2. Physics: crack growth

The Paris law links the growth per cycle to the stress intensity at the crack tip:

$$\frac{da}{dN} = C\,(\Delta K)^m, \qquad \Delta K = Y\,\Delta\sigma\sqrt{\pi a}$$

$$N = \int_{a_0}^{a_c} \frac{da}{C\,(Y\,\Delta\sigma\sqrt{\pi a})^m}$$

For steel $m$ is near 3. So 20 percent more load costs about 42 percent of the life, because $1.2^{-3} = 0.58$. That is why load history matters more than age.

[code:prognosis.py#paris_life]

## 3. A random walk with drift

The Wiener process adds noise to a steady growth, $h(t) = h_0 + \lambda t + \sigma B(t)$. The time until it first reaches $L$ follows an inverse Gaussian law:

$$f(t) = \frac{D}{\sqrt{2\pi\sigma^2 t^3}}\exp\!\left(-\frac{(D-\lambda t)^2}{2\sigma^2 t}\right), \qquad D = L - h_{now}, \quad E[T] = \frac{D}{\lambda}$$

You get a full distribution from a formula. It fits wear that grows evenly, not a crack that speeds up.

[code:prognosis.py#wiener_rul]

## 4. Particle filter

Thousands of possible stories run side by side. Each particle has a damage level and a growth rate:

$$x_k = x_{k-1}(1+g_k) + \varepsilon_k, \qquad w_k^{(i)} \propto \exp\!\left(-\frac{(z_k-x_k^{(i)})^2}{2 r^2}\right)$$

After each measurement $z_k$ the unlikely stories die and the likely ones multiply. Then every survivor runs on until the limit. The spread of their arrival times is the uncertainty.

[code:prognosis.py#particle_rul]

## 5. Similar machines

Slide the recent curve along stored lives of other units. The best matches vote with the life they had left:

$$\widehat{\mathrm{RUL}} = \frac{\sum_j w_j\,\mathrm{RUL}_j}{\sum_j w_j}, \qquad w_j = \frac{1}{d_j^2}$$

No model is needed, but a library of complete lives is.

[code:prognosis.py#similarity_rul]

## And neural networks?

A recurrent network, a temporal convolution or a transformer maps the last windows straight to the RUL. Two habits help: cap the target, because a healthy machine does not know its age, and let the network give a mean **and** a variance:

$$\mathcal{L} = \frac{(y-\mu(x))^2}{2\sigma^2(x)} + \frac{1}{2}\ln\sigma^2(x)$$

Networks shine with hundreds of lives, as in [C-MAPSS and N-CMAPSS](#datasets-catalogue). With fifteen bearings the simple models above are hard to beat, so always show them as a baseline.

## The same bearing, three forecasts

[out:prognosis]

Read the table from top to bottom: all forecasts improve as the end comes closer. The particle range is narrow, yet at hour 220 it does **not** contain the true 90 hours. The model is too sure of itself. How to notice that is the topic of the page [Judging a forecast](#prognosis-uncertainty).

## What new methods have done so far

[lab:progress kind=life]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). Window, limit and noise, tried out: [parameter studies](#params-prognosis).
