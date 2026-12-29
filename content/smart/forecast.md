# From name to date

How long will it last? You need three things: where the damage is today, how it grows, and where the end is.

[lab:rul]

## Four ways to extend the line

| Way | Needs | Good when |
|---|---|---|
| Law of physics (Paris) | size of the crack, load, material | crack can be measured |
| Curve through the indicator | some weeks after the alarm | growth is steady |
| Filter (Kalman, particles) | model of growth and noise | new data come often |
| Learned from many histories | tens to hundreds of failures | fleets of the same machine |

## Curve through the indicator, step by step

1. Take the values since the alarm: $x_1\dots x_n$ on days $t_1\dots t_n$.
2. Take logarithms: $y=\ln x$.
3. Slope $\lambda=\dfrac{\sum(t-\bar t)(y-\bar y)}{\sum(t-\bar t)^2}$, start $c=\bar y-\lambda\bar t$.
4. End: $t_{EoL}=(\ln x_L-c)/\lambda$, and $RUL=t_{EoL}-t_{now}$.
5. Scatter around the line: $s=\sqrt{\sum(y-c-\lambda t)^2/(n-2)}$.
6. Doubt about the end: $\sigma=\dfrac s\lambda\sqrt{\dfrac1n+\dfrac{(t_{EoL}-\bar t)^2}{\sum(t-\bar t)^2}}$.
7. 80 % interval: $RUL\pm1.28\,\sigma$.

> **Worked example.** Days 0, 5, 10, 15, 20; values 0.0074, 0.0099, 0.0130, 0.0176, 0.0232 g. Logarithms: −4.906, −4.615, −4.343, −4.040, −3.764. $\bar t=10$, $\bar y=-4.334$. $\lambda=14.30/250=0.0572$ per day. $c=-4.906$. Limit 0.12 g: $\ln=-2.120$. End on day $(−2.120+4.906)/0.0572=48.7$, so 28.7 days from day 20.

## Kalman filter in five lines

State: logarithm of the damage $y$ and its growth $\lambda$.

$$ \begin{aligned}\text{forecast:}\quad&\hat y^-=\hat y+\lambda\Delta t,\quad P^-=P+Q\\ \text{correct:}\quad&K=\frac{P^-}{P^-+R},\quad\hat y=\hat y^-+K\,(z-\hat y^-),\quad P=(1-K)P^-\end{aligned} $$

If the sensor is noisy ($R$ large), $K$ is small: trust the model. If the machine surprises ($Q$ large), $K$ is near 1: trust the sensor.

> **Worked example.** Forecast −3.70 with $P^-=0.010$, measured −3.60 with $R=0.030$. $K=0.25$, new value $-3.70+0.25\cdot0.10=-3.675$, $P=0.0075$.

## Where is the end?

Not where the machine explodes. Choose the level at which you would not like to run any longer: from a standard, from the last values before earlier failures, or from the size of the damage that you saw.

## What makes a forecast honest

- It has an interval, and the interval is [checked](#prognosis-uncertainty).
- It starts at the alarm, not on the first day.
- It says for which load it holds.
- It is renewed with each measurement.
