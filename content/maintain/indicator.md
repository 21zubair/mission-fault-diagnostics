# 5. From a wave to one number

A record has a hundred thousand values. A planner wants one that says how the machine is doing.

[lab:concept kind=maintain-indicator]

## The idea

A **health indicator** is a number that moves with the damage and not with other things. The simplest ones come straight from the wave $x_i$:

$$ \text{RMS}=\sqrt{\frac1N\sum x_i^2},\qquad \text{crest factor}=\frac{\max|x_i|}{\text{RMS}},\qquad \text{kurtosis}=\frac{\frac1N\sum (x_i-\bar x)^4}{\big(\frac1N\sum (x_i-\bar x)^2\big)^2} $$

| Number | Feels | Early | Late |
|---|---|---|---|
| RMS | energy | hardly moves | climbs steadily |
| Crest factor | the highest peak | rises | falls again |
| Kurtosis | rare, large hits | jumps | falls back to 3 |

No single one tells the whole story. A pair is better: **kurtosis to notice, RMS to follow.**

## What makes an indicator good?

- **Monotonic:** it goes only one way while the damage grows.
- **The same for equal machines:** the value at failure is similar.
- **Calm:** it does not jump with speed, load or temperature. If it does, divide by what is normal for that state.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-indicator]

## Common mistakes

- **Taking the kurtosis of the raw wave of a gearbox.** The gears are so loud that the hits drown. Filter the band first in which the bearing rings.
- **Comparing two machines.** Compare a machine with its own past.

## Check yourself

[lab:ask kind=maintain-indicator]

Go deeper: [the feature atlas](#features-atlas), [envelope analysis](#signals-envelope), [health indicators for prognosis](#prognosis-indicator).
