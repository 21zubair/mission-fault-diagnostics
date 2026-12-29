# 29. Reliability

You cannot say when one bearing will fail. But you can say very well how many of a hundred will have failed after a year. Prognosis for a fleet begins here, long before the first sensor.

[lab:concept kind=course-reliability]

## The idea

The **reliability** $R(t)$ is the share of parts that still work at time $t$. The **failure rate** $\lambda(t)$ asks something else: of the parts that are *still alive*, which share fails in the next hour? The **Weibull curve** describes both with two numbers:

$$ R(t)=e^{-(t/\eta)^{\beta}},\qquad \lambda(t)=\frac{\beta}{\eta}\Big(\frac{t}{\eta}\Big)^{\beta-1} $$

$\eta$ is the time after which 63% have failed. $\beta$ says **how** they fail:

| β | Meaning | What helps |
|---|---|---|
| below 1 | early faults from making and mounting | test before use, better mounting |
| about 1 | chance: lightning, a stone, a wrong move | protection, a spare part; **changing in time does not help** |
| 2 to 4 | wear, fatigue, corrosion | change in time, or watch the condition |

Read the last column again. A calendar makes sense only if $\beta$ is clearly larger than 1. For chance failures a new part is no better than an old one.

## On our machine

A catalogue gives for a bearing the life $L_{10}$: 90% reach it. The load counts with its third power:

$$ L_{10}=\Big(\frac CP\Big)^3\cdot 10^6\ \text{turns} $$

Our 6205 can carry $C=14$ kN. With a load of $P=1$ kN this gives 2.7 billion turns, or **3.6 years** at 1,470 rpm. The *middle* bearing lives four to five times as long. So one in ten dies within 3.6 years, but half of them still run after some 15. Changing all of them after three years throws away most of their life. **This is the arithmetic behind condition monitoring.**

## Rows and pairs

Parts in a row must all work: $R=R_1R_2$. Of two parallel parts one is enough: $R=1-(1-R_1)(1-R_2)$. This is why aircraft have two or three of everything that matters. It holds only if the parts fail **independently**. Shared oil or a shared cable breaks that rule.

**Availability** also counts the repair: $A=\dfrac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}$, the mean time between failures against the mean time to repair.

## Try it

[lab:hazard]

## Worked example

[lab:solved kind=course-reliability]

## Common mistakes

- **MTBF is not a life.** An MTBF of 100,000 hours does not promise eleven years for one pump.
- **Forgetting the living.** Parts that have not failed yet are information as well. Leaving them out makes the life look too short.

## What research works on

[lab:newest kind=maintain]

## Check yourself

[lab:ask kind=course-reliability]

Go deeper: [life of a bearing, solved](#physics-strength), [reliability in prognosis](#prognosis-reliability).
