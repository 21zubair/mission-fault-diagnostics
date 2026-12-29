# 6. Gears

Gears tell their faults very exactly. You only have to know their teeth.

[lab:concept kind=rotating-gears]

## The idea

Each pair of teeth that meets gives a small push. With $z_1$ teeth at $f_1$ turns a second the **mesh frequency** is

$$ f_m=z_1 f_1=z_2 f_2 $$

Both gears give the same number, because the same teeth meet. Now the important step: **a fault that turns with a gear changes the mesh vibration once per turn of that gear.** In the spectrum this makes sidebands at $f_m\pm k\,f_1$ or $f_m\pm k\,f_2$. Their distance names the sick gear.

| Fault | Sign |
|---|---|
| Even wear | $f_m$ and its multiples grow |
| Gear not centred | strong first sidebands |
| Cracked or broken tooth | many weak sidebands, a hit once per turn |
| Wrong distance of the shafts | $2f_m$ larger than $f_m$ |

## Averaging in time with the shaft

Cut the record into pieces of exactly one turn and take the mean of a hundred of them. Everything that does not belong to this shaft fades. What stays is the picture of this one gear, tooth by tooth. This is **time synchronous averaging**, the best tool for gears.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-gears]

## Check yourself

[lab:ask kind=rotating-gears]

Go deeper: [gear pair in 3D](#machines-gear), [gears in 3D with places of failure](#anatomy-gears).
