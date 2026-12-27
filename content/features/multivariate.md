# Multivariate entropy

Several sensors on one gearbox are not independent. Sometimes a fault changes only **how they move together**, while each sensor alone looks normal. Multivariate entropy looks at all sensors at once.

[lab:mvlink]

## Three ways to count together

| Method | How the sensors are combined | Sees their relation? |
|---|---|---|
| [Sample](https://doi.org/10.1103/PhysRevE.84.061918) and [fuzzy](https://doi.org/10.1016/j.physa.2016.07.077) | short pieces of all sensors are joined into one long piece; count how often joined pieces agree | yes |
| [Dispersion](https://doi.org/10.3390/e21090913) | classes of all sensors at the same moment form common patterns | yes |
| [Permutation](https://doi.org/10.3390/e14071186) | patterns are counted in each sensor, then pooled | **no** |

**Up or down?** In the picture dispersion entropy falls when the sensors move together, but sample entropy rises. The second is not a mistake of the picture: the classic method reacts like this to correlated sensors, and a [version of 2018](https://doi.org/10.3390/e20020082) was built so that coupled sensors always give a lower value. So compare with the healthy machine, and never read the direction without knowing the method.

So "multivariate" does not always mean the same thing. Read how the channels are joined before you trust the word.

> **Worked example, joined pieces.** Sensor A: $1,2,\dots$ Sensor B: $5,4,\dots$ With $m=2$ the joined piece is $(1,2,5,4)$. Two such pieces agree when **all four** numbers are closer than $r$.

## The price

With $D$ sensors and pattern length $m$, a joined piece has $D\cdot m$ numbers. The more numbers, the rarer an agreement: use a larger $r$, longer records, or fewer sensors. Counting every joint class pattern would need $c^{Dm}$ boxes: for $c=5$, $m=2$ and three sensors already 15,625. That is why the methods limit what they count.

## Before you calculate

1. The same clock for all sensors. A shift of a few samples destroys the relation.
2. Normalise each sensor, or the loudest one decides alone.
3. Write down the order and the direction of the axes.
4. Compare with the mean of single-sensor values. Only a difference proves that the relation helps.

## Combinations

Multivariate can be joined with [scales](#features-multiscale) or with a [tree](#features-hierarchical), for example multivariate multiscale entropy. The number of values grows fast, so [select](#features-selection) and test on [other machines](#learning-evaluation), not only on other windows.

## All multivariate features

[lab:ftable kind=entropy-multivariate]
