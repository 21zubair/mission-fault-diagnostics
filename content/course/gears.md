# 16. Gears

Gears tell their faults very exactly. You only have to know the number of their teeth.

[lab:concept kind=course-gears]

## The idea

Each pair of teeth that meets gives a small push. With $z_1$ teeth at $f_1$ turns a second the **mesh frequency** is

$$ f_m=z_1 f_1=z_2 f_2 $$

Both gears give the same number, because the same teeth meet. Now the important step: **a fault that turns with a gear changes the mesh vibration once per turn of that gear.** In the spectrum this makes sidebands at $f_m\pm k\,f_1$ or $f_m\pm k\,f_2$. Their distance names the sick gear.

## On our machine

$f_m=21\cdot24.5=514.5$ Hz. Now look at the lines beside it:

| Distance of the sidebands | Sick gear |
|---|---|
| 24.5 Hz | the pinion with 21 teeth, on the motor side |
| 8.04 Hz | the wheel with 64 teeth, on the fan side |

To see 8 Hz clearly beside 514 Hz, the record must last at least a second.

| Fault | Sign |
|---|---|
| Even wear | $f_m$ and its multiples grow |
| Gear not centred | strong first sidebands |
| Cracked or broken tooth | many weak sidebands, a hit once per turn |
| Wrong distance of the shafts | $2f_m$ larger than $f_m$ |

## Try it

[lab:gear]

## The best tool: averaging with the shaft

Cut the record into pieces of exactly one turn and take the mean of a hundred of them. Everything that does not belong to this shaft fades. What stays is the portrait of this one gear, tooth by tooth. A cracked tooth is a dent in the portrait, and you can count which tooth it is. This is **time synchronous averaging**.

[code:signals.py#synchronous_average]

## Worked example

[lab:solved kind=course-gears]

## Why 21 and 64?

They have no common divisor. So each tooth of the pinion meets every tooth of the wheel before it meets the first one again, after 64 turns or 2.6 s. Wear spreads evenly. With 20 and 60 the same three partners would meet for ever, and a bad tooth would mark them.

## Common mistakes

- Judging a gear by the height of $f_m$ alone. It changes with the load more than with wear.
- Forgetting the second stage. A gearbox with three stages has three mesh frequencies.

## What research works on

[lab:newest kind=gear]

## Check yourself

[lab:ask kind=course-gears]

Go deeper: [gear pair in 3D](#machines-gear), [places of failure](#anatomy-gears), [kinds of gears](#types-gears).
