# 9. Stop now, or wait?

All sensors and networks end in one decision. It can be calculated.

[lab:concept kind=maintain-decide]

## The idea

Waiting has a price: the chance $P$ of a failure before the planned day, times its cost $C_F$. Repairing today has a price too: $C_{now}$. With $C_P$ for the repair on the planned day:

$$ E_{wait}=(1-P)\,C_P+P\,C_F $$

Wait if $E_{wait}<C_{now}$. The turning point is $P^*=\dfrac{C_{now}-C_P}{C_F-C_P}$. **The dearer the failure, the smaller the risk you may take.**

## What the sum leaves out

- **People and environment.** Where somebody can get hurt, rules decide and not money.
- **The spare part.** Is it on the shelf? Six weeks of delivery change every plan.
- **Doubt.** If the prediction itself is unsure, buy time first: measure more often, lower the load.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-decide]

## Good habits

Write down what was decided, by whom and why. After the repair, look at the old part and take a picture. This picture is the only proof whether the system was right, and it is the most valuable training data you will ever get.

## Check yourself

[lab:ask kind=maintain-decide]

Go deeper: [planning maintenance](#prognosis-maintenance), [an agent that recommends](#agents-idea).
