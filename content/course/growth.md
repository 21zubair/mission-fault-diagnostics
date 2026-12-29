# 30. How damage grows

To say how long something lasts, you must know how it gets worse. For a crack there is a law, and it is one of the most useful curves in engineering.

[lab:concept kind=course-growth]

## The idea

Stress crowds together at the tip of a crack. How much is told by the **stress intensity**

$$ \Delta K = Y\,\Delta\sigma\,\sqrt{\pi a} $$

with the changing stress $\Delta\sigma$, the length $a$ and a number $Y$ for the shape, 1.12 at an edge. Paul Paris found around 1960 that the growth in each cycle follows it:

$$ \frac{da}{dN}=C\,(\Delta K)^m,\qquad m\approx3\ \text{for steel} $$

A longer crack has more $\Delta K$, so it grows faster, so it becomes longer. That is why damage curves are flat for ages and then shoot up. **Remember this shape: you will meet it in every prognosis.**

## Three zones

| Zone | $\Delta K$ | What happens |
|---|---|---|
| Threshold | below about 5 MPa√m in steel | the crack rests or hardly moves |
| Paris | in between | steady growth, the law holds |
| End | near the toughness of the steel | breaks within a few cycles |

## On our machine

A tooth of the pinion is loaded 24.5 times a second, a tooth of the wheel only 8 times. With the same crack and the same stress **the pinion dies three times sooner**. So check the small gear first.

## Try it

[lab:crackgrowth]

## Worked example

[lab:solved kind=course-growth]

## Other damage, other laws

| Damage | Grows like | Main cause |
|---|---|---|
| Crack | $\Delta\sigma^{3}$, faster with length | changing stress |
| Rolling fatigue | load$^{3}$ | pressure under the ball |
| Rubbing wear | load × distance (Archard) | no oil film, dirt |
| Ageing of insulation | doubles for each 10 K or so | heat |
| Creep | strongly with temperature | heat and load together |

## In Python

[code:prognosis.py#paris_life]

## Physics or data?

Physics knows the shape of the curve. Data know this one part. The best forecasts join them: the law gives the shape, the measurements correct its numbers day by day, chapter [32](#course-update). Networks that obey a physical law while they learn are a young branch of this.

## Common mistakes

- Taking the constant from a book for certain. Between two samples of the same steel, life can differ by a factor of two.
- Forgetting single large loads. One hard start can count more than a day of running.

## What research works on

[lab:newest kind=physics]

## Check yourself

[lab:ask kind=course-growth]

Go deeper: [fatigue and cracks, solved](#physics-strength), [networks that know physics](#ai-physics).
