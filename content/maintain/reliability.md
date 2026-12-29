# 3. Reliability: how many still live

You cannot say when one pump will fail. But you can say very well how many of a hundred will have failed after a year.

[lab:concept kind=maintain-reliability]

## The idea

The **reliability** $R(t)$ is the share of parts that still work at time $t$. The **failure rate** $\lambda(t)$ asks something else: of the parts that are still alive, which share fails in the next hour? The **Weibull curve** describes both with two numbers:

$$ R(t)=e^{-(t/\eta)^{\beta}},\qquad \lambda(t)=\frac{\beta}{\eta}\Big(\frac{t}{\eta}\Big)^{\beta-1} $$

$\eta$ is the time after which 63% have failed. $\beta$ says **how** parts fail:

| β | Meaning | What helps |
|---|---|---|
| below 1 | early faults from making and mounting | test before use, better mounting |
| about 1 | chance: lightning, a stone, a wrong move | protection, a spare part |
| 2 to 4 | wear, fatigue, corrosion | change in time, or watch the condition |

## Rows and pairs

Parts in a row must all work: $R=R_1R_2$. Of two parallel parts one is enough: $R=1-(1-R_1)(1-R_2)$. This is why aircraft have two or three of everything that matters. It holds only if the parts fail **independently**. Shared oil or a shared cable breaks that rule.

**Availability** also counts the repair: $A=\dfrac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}$, mean time between failures against mean time to repair.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-reliability]

## Common mistakes

- **MTBF is not a life.** An MTBF of 100,000 hours does not promise eleven years for one pump.
- **Forgetting the living.** Parts that have not failed yet are information as well. Leaving them out makes the life look too short.

## Check yourself

[lab:ask kind=maintain-reliability]

Go deeper: [remaining life](#prognosis-rul), [life of a bearing, solved](#physics-strength).
