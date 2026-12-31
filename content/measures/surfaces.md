# Surfaces

One setting makes a curve, two settings make a surface. It shows at a glance whether the chosen value stands on a wide hill or on a lonely peak. All surfaces here are real results on public data, calculated once with the programs in the folder `tools/params`.

[lab:surface3]

## How to read a surface

- **A wide hill**: the method forgives. A setting from its middle will also work next year.
- **A narrow ridge**: two settings hang together, for example $C$ and gamma of a vector machine, or centre and width of a filter. Changing one of them alone finds only a slice of the ridge.
- **A lonely peak**: often luck. Of thirty cells, one is always the highest, even when all are equally good.

## Luck of the best cell

If $m$ settings are equally good and each score scatters by $\sigma$, the best one still looks better, by about

$$E[\max]-\mu\approx\sigma\sqrt{2\ln m}$$

(the formula is an upper estimate). With $\sigma=0.03$ and $m=30$ cells that is up to 0.08, nearly eight points out of nothing. So choose the settings on one part of the data and report the score on another part. More on that page: [How deep?](#params-depth)

## Table, columns or cloth?

| Show as | Strong at | Weak at |
|---|---|---|
| Table with colours (2D) | exact values, print | feeling for steep and flat |
| Columns (3D) | settings that are steps, such as 3, 5, 7 | back rows can be hidden; turn the picture |
| Cloth (3D) | settings that are smooth, such as a frequency | the eye believes values between the points |

A printed surface cannot be turned. For paper, take the table, or two views. A surface with a third setting, for example noise, becomes a row of small surfaces.
