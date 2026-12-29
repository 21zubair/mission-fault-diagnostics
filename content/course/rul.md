# 31. How long will it still run?

The bearing is damaged, the machine still runs. The planner asks one question: how long?

[lab:concept kind=course-rul]

## The idea

The **remaining useful life** (RUL) is the time from now until the indicator crosses the limit. Take a model for the growth, fit it to the past, carry it on. Damage often grows in proportion to itself:

$$ x(t)=x_0\,e^{kt}\qquad\Rightarrow\qquad \text{RUL}=\frac{1}{k}\ln\frac{L}{x_{now}} $$

A trick to remember: on a logarithmic scale this curve is a **straight line**. Lay a ruler on it, and where it meets the limit you read the end.

## On our machine

The RMS above the healthy level was 0.30 mm/s in week 12 and 0.60 in week 16. So it doubles in four weeks, $k=\ln2/4=0.173$ per week. The limit is 6 mm/s above healthy. From week 16: $\ln(6/0.6)/0.173=13$ weeks. But if it doubles in three weeks, it is only 10, and with five weeks 17. **Say: 10 to 17 weeks.**

## Four families of methods

| Way | Knows | Needs | Weak point |
|---|---|---|---|
| Physics (Paris) | how a crack grows | load, size, material | rarely all known |
| Curve fitting | the last readings | a good indicator | a change of load |
| Learning from many lives | how others died | many complete histories | few firms have them |
| Similarity | who looked like this before | a library of histories | new kinds of damage |

## When to begin

As long as nothing grows, there is nothing to carry on. A forecast that begins on a healthy machine follows the noise: today "3 years", tomorrow "11 days". **First detect, then predict.** Start the clock when the alarm of chapter [23](#course-alarm) has spoken.

## Try it

[lab:rulwind]

## Worked example

[lab:solved kind=course-rul]

## In Python

[code:prognosis.py#exponential_rul]

## Common mistakes

- **Training and testing on the same bearing.** The curve then looks perfect and is worthless.
- **One number without a range.** "20 days" is no forecast. "12 to 30 days, most likely 20" is one.
- **A new load, the old curve.** Ten percent more load can take a quarter of the life of a ball bearing.

## What research works on

[lab:newest kind=rul]

## Check yourself

[lab:ask kind=course-rul]

Go deeper: [fourteen models of remaining life](#prognosis-models), [forecasts on real wind turbine bearings](#prognosis-rul).
