# 2. How parts fail: the P-F curve

Most damage does not come out of nothing. Between the first sign and the failure lies a time in which you can act. This time decides how often you must look.

[lab:concept kind=maintain-failure]

## The idea

A crack grows, an oil film gets dirty, a seal hardens. At some moment, called **P**, a sensor can see it for the first time. Later, at **F**, the machine can no longer do its work. The time between is the **P-F interval**.

Two things follow:

- The check must be **more frequent** than the P-F interval, so that at least one falls inside.
- A **better sensor** moves P to the left. Ultrasound sees a dry bearing weeks before a hand feels the heat.

| Fault | First sign | Typical time to failure |
|---|---|---|
| Spall in a rolling bearing | high-frequency hits | weeks to months |
| Loose foot, misalignment | vibration at 1× and 2× | months, but it damages others |
| Oil that is too old | oil test | months |
| Crack in a gear tooth | sidebands, phase | days to weeks |
| Loss of oil | temperature | minutes to hours |

The times are orders of size, not promises: load and speed change them.

## How many checks are enough?

One check finds the fault with chance $d$. After $n$ checks the chance to have missed it every time is $(1-d)^n$. For a wanted safety $S$:

$$ n\ge\frac{\ln(1-S)}{\ln(1-d)},\qquad \text{interval}=\frac{T_{PF}}{n} $$

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-failure]

## Common mistakes

- **Choosing the interval from the life of the part.** A bearing that lives five years does not need a check every year, but one that fits its P-F interval of some weeks.
- **Counting on one sign.** A gear tooth can break without any warning when it is overloaded once.

## Check yourself

[lab:ask kind=maintain-failure]

Go deeper: [fourteen kinds of fault](#world-faults), [the life of a bearing, simulated](#prognosis-life).
