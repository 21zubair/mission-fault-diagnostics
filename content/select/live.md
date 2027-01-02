# All methods, one table

Forty-five methods get the same recordings of a gear unit and must choose. We made the table ourselves, so we know the truth. Then fresh recordings judge the choice.

[lab:selarena]

A filled point: a useful feature. A red ring: chance was chosen. Click a method to read why it chose so.

## What the table hides

| Feature | Truth |
|---|---|
| Sidebands, and sensor 2 | useful, and twins of each other |
| Kurtosis | useful, with wild values now and then |
| Heat shift | moves to both sides, so the mean stays the same |
| Load and RMS | the crack shows only when both are known |
| Phase A and phase B | useless alone, useful together |
| Stuck sensor, Noise 1 to 5 | useless. Noise 2 is written in millivolts, so its numbers are large |

## What we saw

Mean of 30 tables with 160 recordings each, six features kept:

| Method | Fresh test | Useless ones among the six | Both phases found |
|---|---|---|---|
| ReliefF | 89 % | 0.0 | 97 % of the tables |
| Genetic algorithm | 89 % | 0.4 | 97 % |
| Backward elimination | 88 % | 0.8 | 100 % |
| JMI | 86 % | 0.3 | 0 % |
| Forward selection | 86 % | 0.8 | 23 % |
| Mutual information | 85 % | 0.7 | 0 % |
| mRMR | 84 % | 1.6 | 7 % |
| LASSO | 81 % | 1.0 | 3 % |
| Fisher score | 78 % | 1.3 | 0 % |

- **Single marks keep both twins** and miss the phases in every table.
- **Linear methods miss the curve** of the heat, but they always find load and RMS.
- **mRMR took noise** when the useful features ran out: noise repeats nothing. Ask it for fewer.
- **Variance fell for the millivolts** in every table.

> **Read this fairly.** The judge is a classifier that asks the five nearest neighbours. It likes curves and pairs, so linear methods look weaker here than with a linear judge. The table is simulated, and another table gives another order. No method is best everywhere.
