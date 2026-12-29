# Four strategies and their price

Is intelligent maintenance always better? No. Play with a cheap lamp and with an expensive gearbox.

[lab:mcost]

## When does which one win?

| Situation | Best |
|---|---|
| Failure is cheap and harmless | run to failure |
| Parts wear with a clear age, sensors are expensive | by calendar |
| The fault announces itself weeks before | by inspection |
| Failures are expensive, spares slow, access difficult | with forecast |
| Danger for people | fixed rules of the law, plus monitoring |

## The first sign and the end

The time between the first sign (P) and the failure (F) decides everything. If you inspect every $I$ weeks and the interval is $PF$, you find a share of about

$$ p\approx\min\left(1,\frac{PF}I\right)\cdot q $$

where $q$ is the share that one inspection finds. Rule: at least two inspections within the interval.

> **Worked example.** $PF=8$ weeks, inspection every 12 weeks, $q=0.9$: you find 60 %. Every 4 weeks there are two chances: $1-0.1^2=99$ %.

## Does it pay?

$$ V=N\left[p\,(c_f-c_p)\,\lambda-q\,c_a\right]-c_m $$

> **Worked example.** 10 pumps, 0.4 failures per year each, 80 % found in time, failure 12,000, planned change 2,500. Saved: $10\cdot0.4\cdot0.8\cdot9{,}500=30{,}400$ a year. False alarms: 5 a year at 600: 3,000. Monitoring: 8,000 a year. Left: 19,400. The system cost 25,000: paid back after 15 months.

Be careful with such sums. Count only failures that you had before and that a sensor can see. Bad seals of the operator are not found by vibration.

## Names that you will meet

- **Reactive:** repair after failure.
- **Preventive:** by calendar or running hours.
- **Condition-based:** by a limit.
- **Predictive:** by a forecast.
- **Prescriptive:** the computer proposes what to do, with its price.
- **Proactive:** remove the cause, so that the fault does not come back.
- **Reliability-centred (RCM):** a method to choose the strategy for each kind of failure.
