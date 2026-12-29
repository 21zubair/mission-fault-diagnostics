# 8. How long will it still run?

The part is damaged, the machine still runs. The planner asks one question: how long?

[lab:concept kind=maintain-predict]

## The idea

The **remaining useful life** (RUL) is the time from now until the indicator crosses the limit. Take a model for the growth, fit it to the past, carry it on. Damage often grows in proportion to itself, because a larger crack is loaded harder:

$$ x(t)=x_0\,e^{kt}\qquad\Rightarrow\qquad \text{RUL}=\frac{1}{k}\ln\frac{L}{x_{now}} $$

| Way | Knows | Needs | Weak point |
|---|---|---|---|
| Physics (Paris law) | how a crack grows | load, size, material | rarely all known |
| Curve fitting | the last readings | a good indicator | a change of load |
| Learning from many lives | how others died | many complete histories | few firms have them |
| Similarity | who looked like this before | a library of histories | new kinds of damage |

## A range, not a number

Say: "between 12 and 30 days, most likely 20". The range becomes narrower as the end comes closer. A prediction that is **too long** is worse than one that is too short, and good measures of quality count this.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-predict]

## Common mistakes

- **Starting too early.** As long as nothing grows, there is nothing to carry on. First detect, then predict.
- **Training and testing on the same bearing.** The curve then looks perfect and is worthless.

## Check yourself

[lab:ask kind=maintain-predict]

Go deeper: [fourteen models of remaining life](#prognosis-models), [measures of a prediction](#prognosis-scores).
