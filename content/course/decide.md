# 34. Stop now, or wait?

All sensors, spectra and networks end in one decision. It can be calculated, and it should be.

[lab:concept kind=course-decide]

## The idea

Waiting has a price: the chance $P$ of a failure before the planned day, times its cost $C_F$. Repairing today has a price too, $C_{now}$. With $C_P$ for the repair on the planned day:

$$ E_{wait}=(1-P)\,C_P+P\,C_F $$

Wait if $E_{wait}<C_{now}$. The turning point is

$$ P^*=\frac{C_{now}-C_P}{C_F-C_P} $$

**The dearer the failure, the smaller the risk you may take.**

## On our machine

A surprise costs 40 k€, a repair today 9 k€ because the plant must stop, a repair on Sunday 6 k€. So $P^*=(9-6)/(40-6)=9\%$. If the forecast says that the bearing fails before Sunday with less than 9% probability, wait. If it says more, stop today. **Here you see why the range in chapter [32](#course-update) mattered:** without it nobody could say whether it is 2% or 20%.

## What the sum leaves out

- **People and environment.** Where somebody can get hurt, rules decide and not money.
- **The spare part.** Is it on the shelf? Six weeks of delivery change every plan. Order when you *detect*, not when you decide.
- **Doubt.** If the forecast itself is unsure, buy time first: measure more often, lower the load.
- **Neighbours.** If the plant stands still anyway, repair the second bearing too.

## Worked example

[lab:solved kind=course-decide]

## A program that learns to decide

Reinforcement learning tries out thousands of years in a simulation and finds a rule: at which state to wait, to look, to repair. Watch it learn.

[lab:rl]

## Good habits

Write down what was decided, by whom and why. Later you will want to know whether the rule was good, and not only whether you were lucky.

## What research works on

[lab:newest kind=maintain]

## Check yourself

[lab:ask kind=course-decide]

Go deeper: [planning maintenance](#prognosis-maintenance), [an agent that recommends](#agents-idea).
