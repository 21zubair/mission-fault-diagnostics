# From alarm to name

The alarm says: something is different. Now find out what. Two ways lead there, and the best systems use both.

## Way 1: reason with physics

[lab:evidence]

Each fault leaves a pattern: a frequency, a direction, a phase, a change with load.

| Evidence | Speaks for |
|---|---|
| 1× high, steady phase, grows with the square of the speed | unbalance |
| 2× high, strong along the shaft | misalignment |
| Many multiples, some at 0.5× | looseness |
| Lines that do not fit whole multiples, with sidebands | bearing |
| Mesh frequency with sidebands of one wheel | gear |
| 2× mains frequency, gone as soon as power is off | electrical |

## Way 2: learn from examples

Features in, probabilities out. Which model, and how to test it: [machine learning](#learning-machine-learning), [networks](#nets-map), [honest tests](#learning-evaluation).

## Join both with Bayes

$$ P(F_i\mid e)=\frac{P(e\mid F_i)\,P(F_i)}{\sum_jP(e\mid F_j)\,P(F_j)} $$

> **Worked example.** Before the measurement: outer ring 40 %, inner ring 25 %, cage 5 %, lack of grease 30 %. A clear line at 74.9 Hz appears with these faults in 90, 2, 5 and 5 % of the cases. Products: 0.360, 0.005, 0.0025, 0.015, sum 0.3825. Outer ring: $0.360/0.3825=94$ %.
>
> Second evidence: temperature is normal. For outer ring 80 %, inner 80 %, cage 60 %, no grease 20 %. New sum: $0.941\cdot0.8+0.013\cdot0.8+0.007\cdot0.6+0.039\cdot0.2=0.775$. Outer ring: $0.753/0.775=97$ %.

## The right to say "I do not know"

A classifier with ten names always gives one of ten names. Add two questions:

1. **Sure enough?** Highest probability above, for example, 0.8.
2. **Near enough?** Distance to the training data below a limit.

If one fails, a person looks. This is called open set recognition: [frontiers](#research-frontiers).

## Show why

A good report has five parts: the name and its probability, the picture with the line marked, the history of the last months, what speaks against it, and what to check at the machine. Without the picture nobody will believe it, and nobody should.

## Check the check

- Does the fault frequency fit within 1 to 2 %?
- Does the line move with the speed?
- Is it stronger at the sensor next to the suspected part?
- Was something changed at the machine last week?
