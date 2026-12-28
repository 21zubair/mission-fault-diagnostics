# Gears

A gear is a chain of levers. Each tooth pushes for a moment, then the next one takes over. The flanks are involutes, a curve with one great advantage: the ratio stays constant even if the distance of the shafts is not exact.

## Ratio, torque, force

$$ i=\frac{n_1}{n_2}=\frac{z_2}{z_1},\qquad M_2=\eta\,i\,M_1,\qquad F_t=\frac{2M_1}{d_1},\quad F_r=F_t\tan\alpha,\quad F_a=F_t\tan\beta $$

$F_t$ turns, $F_r$ pushes the shafts apart, $F_a$ pushes them lengthwise (only helical gears).

> **Solved example.** 45 kW at 1,480 rpm (290 N m) on a pinion with 21 teeth of module 3 mm. $d_1=63$ mm, $F_t=2\cdot290/0.063=9.2$ kN, and with $\alpha=20°$ the bearings feel $F_r=3.4$ kN in addition. The bending stress at the root of a tooth 40 mm wide, with form factor 0.33, is $\sigma=F_t/(b\,m\,Y)=9220/(40\cdot3\cdot0.33)=233$ MPa.

## Planet gears

Three or more planets share the load, so the box is small. But the axes move, and three wheels have three speeds. The equation of Willis puts you on the carrier, where everything looks like an ordinary gear:

$$ \frac{n_s-n_c}{n_r-n_c}=-\frac{z_r}{z_s} $$

With a standing ring: $n_c=n_s/(1+z_r/z_s)$, and the teeth meet with $f_z=z_r\,n_c$.

[lab:mech kind=planet]

> **Solved example.** Sun 21, ring 99, sun at 1,480 rpm. $i=1+99/21=5.71$, the carrier turns with 259 rpm (4.32 Hz), $f_z=99\cdot4.32=427$ Hz. A planet has $(99-21)/2=39$ teeth.

A sensor on the housing hears each planet come and go, so even a **healthy** planet gear shows sidebands. See [planetary gearboxes](#machines-planetary).

## Other mechanisms

| Type | How it works | Where |
|---|---|---|
| Helical | teeth slide in little by little, so it is quiet; pushes along the shaft | cars, turbines |
| Bevel | two cones roll on each other, shafts cross | helicopters, ship drives |
| Worm | a screw turns a wheel; high ratio, much sliding, often cannot be driven backwards | lifts, tilting drives |
| Strain wave | an oval bearing bends a thin toothed ring into a stiff one with two teeth more: one turn moves it by two teeth | robots, spacecraft |
| Cycloidal | a disc rolls in a ring of pins, moved by an eccentric | robots |

[lab:sums kind=mesh+tooth+harm]

## What to watch

| Sign | Likely reason |
|---|---|
| $f_z$ and harmonics grow together | wear, too much load |
| sidebands at the speed of one wheel | this wheel has a damaged tooth or runs out of round |
| one knock per turn in the time signal | broken tooth |
| $2f_z$ or $3f_z$ stronger than $f_z$ | misalignment, wear |
| particles in the oil, vibration still normal | pitting has begun |

[Gear types in 3D](#types-gears), [gear signals](#machines-gear).
