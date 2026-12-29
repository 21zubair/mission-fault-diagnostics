# From forecast to decision

Nobody buys a forecast. A plant buys fewer stops. This page turns a probability into a date. The whole way around it, step by step: [intelligent maintenance](#smart-overview).

[lab:fig kind=prognosis-maintenance]

## Four ways to maintain

| Strategy | Rule | Fits |
|---|---|---|
| Run to failure | repair when it breaks | cheap, harmless, easy to swap |
| By calendar | replace after a fixed time | wear with a known life |
| By condition | act when a limit is crossed | faults that announce themselves |
| By prediction | act at the best time before failure | expensive stops, long supply times |

## The time that you have

Between the first sign (P) and the failure (F) lies the P-F interval. Inspections must come at least twice within it. A forecast stretches the useful part of this interval, because it tells how much is left. If the spare part needs six weeks, a warning of two weeks has little value, however exact it is.

## The best age to replace

With planned cost $c_p$ and failure cost $c_f$, replacing at age $T$ or at failure costs per hour:

$$C(T) = \frac{c_p\,R(T) + c_f\,(1-R(T))}{\int_0^T R(t)\,dt}$$

If parts wear out ($\beta > 1$) and a failure costs clearly more than a planned stop, there is a best $T$. If failures are random ($\beta = 1$), early replacement never pays.

[code:prognosis.py#best_replacement_age]

## With a forecast of your own machine

Let $F$ be the probability of failure before the next possible stop, taken from the RUL distribution. Then

$$\text{act now if}\quad F \cdot (c_f - c_p) > \text{value of the life you throw away}$$

So a decision needs the **whole distribution**. The most likely day alone is not enough: with an expensive failure you act long before it.

## Loads are a decision too

Maintenance is not only replacing. A wind turbine can run at 80 percent power until the crane arrives. By the [Paris law](#prognosis-life) a small cut in load buys a long time. A good system offers both choices with their price.

## A checklist before you switch it on

1. Who gets the message, and what are they expected to do?
2. What happens when the model is wrong in each direction?
3. How is a repair reported back, so that the model learns?
4. How do you notice that the sensor has failed and not the machine?
5. When is the model checked again on new failures?

> Safety comes first. For lifts, aircraft, brakes and pressure vessels, fixed inspection rules apply, whatever a model says.
