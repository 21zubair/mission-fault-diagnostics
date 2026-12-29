# 5. From the first sign to the failure

Damage rarely comes out of nothing. Between the first sign and the end lies a time in which you can act. This time decides how often you must look.

[lab:concept kind=course-failure]

## The idea

At some moment, called **P** (potential failure), a sensor can see the damage for the first time. Later, at **F** (functional failure), the machine can no longer do its work. The time between is the **P-F interval**. Two rules follow from it:

- Look **more often** than the P-F interval, so that at least one check falls inside.
- A **better sensor** moves P to the left. It buys time.

## The life of our bearing, week by week

| Stage | What happens in the steel | What you can measure |
|---|---|---|
| 1 | cracks under the surface, nothing to see | ultrasound, with luck |
| 2 | the first pit, smaller than a grain of sand | hits in the envelope, kurtosis rises |
| 3 | the pit grows, its edges break out | fault lines with multiples, RMS begins to rise |
| 4 | the raceway is rough all over | broad noise, heat, everybody hears it |

A surprise waits in stage 4: the kurtosis **falls** again, and the clear lines drown in noise. A beginner reads "it has become better". It has become worse.

## How long is the interval?

| Fault | First sign | Typical time to failure |
|---|---|---|
| Pit in a rolling bearing | high-frequency hits | weeks to months |
| Loose foot, misalignment | 1× and 2× | months, but it damages others |
| Old oil | oil test | months |
| Crack in a tooth | sidebands, phase | days to weeks |
| Loss of oil | temperature | minutes to hours |

These are orders of size and no promises. Load and speed change them.

## How many checks are enough?

One check finds the fault with chance $d$. After $n$ checks the chance to have missed it every time is $(1-d)^n$. For a wanted safety $S$:

$$ n\ge\frac{\ln(1-S)}{\ln(1-d)},\qquad \text{interval}=\frac{T_{PF}}{n} $$

## Worked example

[lab:solved kind=course-failure]

## Common mistakes

- **Choosing the interval from the life of the part.** A bearing that lives five years does not need a check once a year, but one that fits its P-F interval of some weeks.
- **Waiting for a certain sign.** At one overload a tooth can break without any warning. Not every failure has a P.

## Check yourself

[lab:ask kind=course-failure]

Go deeper: [fourteen kinds of fault](#world-faults), [the life of a bearing, simulated](#prognosis-life).
