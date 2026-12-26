# Predict the remaining life

Take the health indicator up to today, fit a law of growth, and see when it reaches the limit.

[lab:rulwind]

Black points are known today, pale ones are the future. Move the day and watch the prediction change.

## The exponential model

$$ y(t)=\theta\,e^{\beta t+\varepsilon}\quad\Rightarrow\quad \ln y(t)=a+bt+\varepsilon,\qquad \varepsilon\sim\mathcal N(0,\sigma^2) $$

Before any data you have a rough idea, the prior $\mathcal N(m_0,S_0)$ for $(a,b)$. Each new point sharpens it:

$$ S=\left(S_0^{-1}+\frac1{\sigma^2}X^\top X\right)^{-1},\qquad m=S\left(S_0^{-1}m_0+\frac1{\sigma^2}X^\top\ln y\right) $$

The limit $D$ is reached at $T=(\ln D-a)/b$. Because $a$ and $b$ are uncertain, draw many pairs from $\mathcal N(m,S)$ and collect the times. Their middle is the prediction, and their spread is the interval. The idea goes back to [Gebraeel et al. 2005](https://doi.org/10.1080/07408170590929018).

## The Wiener process

Damage grows with drift $\mu$ and random steps: $X(t)=X_0+\mu t+\sigma B(t)$. The time to reach $D$ then has an exact density, the inverse Gaussian:

$$ f(t)=\frac{D-x_0}{\sqrt{2\pi\sigma^2t^3}}\exp\left(-\frac{(D-x_0-\mu t)^2}{2\sigma^2t}\right),\qquad \mathbb E[T]=\frac{D-x_0}{\mu} $$

If damage can only grow, use a **Gamma process** instead.

## Particle filter

When the law is not linear, for example [Paris' law](#prognosis-life), keep a cloud of a few thousand guesses, each with its own damage and parameters:

1. **Predict:** move each particle with the law and some noise.
2. **Weigh:** $w_i\propto p(y_k\mid x_i)$. Guesses that fit the measurement count more.
3. **Resample:** copy the heavy ones, drop the light ones.
4. **Look ahead:** run the cloud forward until it crosses the limit.

A tutorial is [Arulampalam et al. 2002](https://doi.org/10.1109/78.978374).

## Similarity

If you have many old histories, find those that look most like today, and average their remaining lives. Simple, and often hard to beat.

## What the lab teaches

- The exponential model expects ever faster growth, but this fault grew more steadily. So the prediction is too early, and its narrow interval gives false safety.
- Choose *steady* growth and compare.
- The interval covers only noise and unknown parameters. It does **not** cover the choice of the model. That is the most common mistake in published intervals.

The formulas above, a physical model and similarity are worked out in Python on the [next page](#prognosis-models).
