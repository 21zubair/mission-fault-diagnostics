# Heat pictures

Everything that is warmer than absolute zero shines. We only do not see it, because at room temperature the light has a wavelength of about 10 µm.

$$ W=\varepsilon\,\sigma\,T^4,\qquad\sigma=5.67\cdot10^{-8}\ \mathrm{W/(m^2K^4)} $$

## The trap: shiny metal

The emissivity $\varepsilon$ says how well a surface shines. What does not shine, **reflects**. The camera sees the sum:

$$ W_{camera}=\varepsilon\,\sigma T^4+(1-\varepsilon)\,\sigma T_{room}^4 $$

[lab:remote kind=thermo]

> **Solved example.** A polished steel shaft ($\varepsilon=0.1$) has 90 °C (363 K), the room 20 °C (293 K). The camera is set to 0.95. It gets $0.1\cdot363^4+0.9\cdot293^4=8.4\cdot10^9$ (without $\sigma$), subtracts what it believes to be the room, and shows **30 °C**. The hot shaft looks cool. A strip of matt tape on it shows 90 °C.

Matt paint, rubber, plastic, oxide, skin and tape: about 0.9 to 0.95. Blank metal: 0.05 to 0.3. So never compare a painted housing with a blank one in the same picture.

## Correct for the load

The heat in a contact grows with the square of the current. A joint is only judged at the load at which you saw it:

$$ \Delta T_{full}\approx\Delta T\left(\frac{I_{full}}{I}\right)^2 $$

> **Solved example.** At 60 percent current a terminal is 12 K warmer than its two neighbours. At full current it would be $12/0.36=33$ K. Harmless on Sunday, a fire risk on Monday.

## What a heat picture finds

| Picture | Likely reason |
|---|---|
| one of three equal terminals warmer | loose contact |
| all three warmer | too much load |
| bearing housing warmer than its twin | grease, load, damage |
| coupling warm, shafts cool | misalignment |
| belt with a warm edge | crooked pulleys |
| cooler half warm, half cold | blocked |
| hot spot on a kiln shell | fallen lining |

Comparing **equal parts at equal load** is worth more than any absolute limit. And heat is late: a bearing gets hot when the damage is already large. For early signs use [vibration](#signals-envelope).
