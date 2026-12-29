# Gearbox: from a steel bar to service

A gearbox trades speed for torque. The power stays nearly the same: what the shaft loses in turns it gains in force.

[lab:schem kind=gearbox]

## What it must do

Example: 30 kW from a motor at 1,480 rpm must drive a slow conveyor. The first pair has 21 and 83 teeth, module 3 mm, width 45 mm. The **module** is the size of a tooth: diameter divided by the number of teeth.

A tooth must do two things that contradict each other. Its surface must be hard, or it wears. Its root must be tough, or it breaks. The answer is a tooth with two materials in one piece: hard outside, tough inside.

## The gears

[lab:fig kind=make-gear-shape]

The cutting tool, the **hob**, looks like a screw with cutting edges. Tool and wheel turn together as if they were already a pair of gears. So the right curve of the tooth, the involute, appears by itself.

[lab:fig kind=make-gear-hard]

Carbon moves into the red-hot steel, faster at first, then slower. The depth grows with the square root of the time:

$$ d\approx0.63\sqrt t\qquad(d\text{ in mm},\ t\text{ in hours, about }930\ °C) $$

> **Worked example.** Wanted: 1.2 mm. $t=(1.2/0.63)^2=3.6$ hours. For twice the depth, 2.4 mm, it takes four times as long: 14.5 hours. This is why large gears stand in the furnace for days.

> **What goes wrong here.** Too little carbon: soft flanks, pits. Too much: brittle corners that chip. Cooling too fast on one side: the wheel is bent, and later you see it as a line at its shaft speed. Grinding burn: soft spots, then pits in one place.

## Shafts, housing, bearings

[lab:fig kind=make-gear-house]

The holes for the shafts are bored in one go on one machine. If two shafts are not parallel by only 0.05 mm over the tooth width, one end of each tooth carries nearly everything.

## Assembly and test

[lab:fig kind=make-gear-build]

**Backlash** is the small free play between the teeth. Without it the teeth would jam as soon as they get warm. With too much, they rattle.

Blue paint on the teeth shows after some turns where they touch. The pattern should lie in the middle of the flank. A photo of it belongs to the papers: it is the healthy state to compare with later.

## Transport and first start

- Oil is often drained for transport. **The most expensive mistake is to start without oil.**
- The housing must lie flat. A foot in the air bends the housing when the bolt is tightened.
- Run with a quarter of the load for some hours. High spots smooth each other. Then change the oil: it is full of fine metal, and that is normal once.
- Now record the first vibration at full load. It is the reference for its whole life.

## How it works: force on one tooth

$$ T=\frac{P}{2\pi n},\qquad F=\frac{2T}{d},\qquad \sigma\approx\frac{F}{b\,m}\,Y $$

> **Worked example.** Torque $T=\frac{30{,}000}{2\pi\cdot1{,}480/60}=194$ N·m. Pinion diameter $d=3\cdot21=63$ mm. Force $F=\frac{2\cdot194}{0.063}=6{,}150$ N, the weight of a small car's front half. Stress at the root with the shape factor $Y=2.5$: $\frac{6{,}150}{0.045\cdot0.003}\cdot2.5=114$ MPa. Hard gears stand 400 MPa and more, and the rest is safety for shocks.

> **Which line in the spectrum?** Mesh frequency $z\cdot n=21\cdot1{,}480/60=518$ Hz. Slow shaft: $1{,}480\cdot21/83=374$ rpm, 6.24 Hz. A broken tooth on the wheel hits 6.24 times a second and puts side lines at 518 ± 6.24 Hz.

[lab:mkcalc kind=gearbox]

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Forging | fold | broken tooth | side lines, time signal averaged per turn |
| Hobbing | wrong pitch | tone from the first day | order spectrum |
| Hardening | thin case | pits, then breakage | oil particles, side lines |
| Grinding | burn, notch at the root | crack at the root | averaging per turn |
| Boring | shafts not parallel | wear at one end of the teeth | paint pattern, second harmonic of the mesh |
| Assembly | bearing play wrong | noise, heat | temperature |
| First start | no oil | scuffed flanks in minutes | noise, colour |
| Operation | shock, dirty oil | wear, pits, cracks | oil, vibration, current |

## Watching, ending

Look at the oil first: particles come before the noise. Vibration then tells which wheel. More: [gears in 3D](#anatomy-gears), [gear types](#types-gears), [planetary gears](#anatomy-planetary), [chapter 12 of the course](#university-courses).

A worn gearbox is often worth a second life: housing and large wheels stay, bearings, seals and the pinion are new.

## Problems

[lab:probs kind=gearbox]
