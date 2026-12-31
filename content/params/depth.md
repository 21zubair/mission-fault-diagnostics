# How deep should a parameter study go?

Twenty settings, one training each, take the best: this is how many studies choose. Set the true effect to zero, so that all settings are equally good, and see what happens.

[lab:depth3]

## Five levels of depth

| Level | What is done | Trainings, 3 settings with 5 values | Answers |
|---|---|---|---|
| 1 One at a time | change one setting, keep the rest | 15 | Is it sensitive at all? |
| 2 With repeats | each value with 5 to 10 splits | 75 to 150 | Is the difference real? |
| 3 Grid of pairs | two settings together | 125 to 1,250 | Do settings hang together? |
| 4 Other conditions | the same for noise, load, machine | × 3 to 5 | Does the best value travel? |
| 5 Shares of the variance | many random settings at once | 500 and more | Which settings matter, also through others? |

Level 5 splits the variance of the score ([Sobol indices](#params-design)):

$$S_i=\frac{\operatorname{Var}_{x_i}\bigl(E[y\mid x_i]\bigr)}{\operatorname{Var}(y)},\qquad S_{T,i}=1-\frac{\operatorname{Var}_{x_{\sim i}}\bigl(E[y\mid x_{\sim i}]\bigr)}{\operatorname{Var}(y)}$$

A large $S_{T,i}$ with a small $S_i$ means: this setting matters only together with others.

## Choose on one part, report on another

1. **Outer loop:** keep some machines apart for the test.
2. **Inner loop:** split the rest again and choose the settings there.
3. Train with the chosen settings on the whole rest, test once.

The spread of the chosen settings over the outer loops is a result too. If every loop chooses another value, the setting does not matter, or you have too little data.

## How deep is deep enough?

- A **new feature or method**: level 3 for its own settings, level 2 for the rest.
- A **comparison**: level 2 for every rival, with the same effort.
- A **claim that it works in general**: level 4 on at least two kinds of machines.
- Money or time is short: repeats before finer grids. Five values with ten repeats say more than fifty values once.

Real surfaces of two settings: [Surfaces](#measures-surfaces).
