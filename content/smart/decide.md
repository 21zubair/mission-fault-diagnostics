# From date to decision

The computer says 30 days, give or take 8. The spare part comes in 12 days, the next planned stop is in 18. What do you do?

[lab:rulwind]

## The expected cost

$$ K(t)=c_p+(c_f-c_p)\,F(t)+c_{extra}(t),\qquad F(t)=\Phi\!\left(\frac{t-\widehat{RUL}}\sigma\right) $$

| When | F | Extra | Expected cost |
|---|---|---|---|
| now, special stop | 0 | 1,800 | 4,300 |
| day 18, planned stop | 2.3 % | 0 | 2,720 |
| day 25 | 20 % | 1,800 | 6,220 |
| day 35 | 80 % | 0 | 10,080 |

$c_p=2{,}500$, $c_f=12{,}000$, $\sigma=6$ days. The planned stop wins clearly.

## The value of a better forecast

With $\sigma=2$ days instead of 6, day 25 has $F=0.6$ %. So the sharper forecast makes later dates possible. If there is no stop at day 25, it is worth nothing. **A forecast has value only if it can change a decision.**

## Three buttons, not one

1. **Repair.** Now, at the next stop, later.
2. **Run gently.** For ball bearings life goes with the third power of the load: $\left(1/0.8\right)^3=1.95$. 20 % less load nearly doubles what is left.
3. **Look closer.** An inspection for 200 that cuts $\sigma$ in half can save thousands.

## Limits that money does not move

If a failure can hurt people, there is no expected cost. The rule is a probability that must never be passed, and the law sets it. For lifts, pressure vessels, brakes and aircraft fixed inspections stay, whatever a model says.

## Who decides?

The computer proposes, a person signs. Write down: the proposal, the decision, the reason if they differ, and later what was found. After a year these notes are your best training data.

> **Worked example: is the sensor worth it?** Without monitoring this pump fails 0.4 times a year: $0.4\cdot12{,}000=4{,}800$. With monitoring 80 % are found: $0.4\cdot(0.8\cdot2{,}720+0.2\cdot12{,}000)=1{,}830$. Saved 2,970 a year for one pump.
