# Electric motors and generators

Current in a magnetic field feels a force. Arrange the coils so that the field runs in a circle, and the rotor follows. Turn the rotor by force, and the same machine gives current back: a generator.

## The field that turns

Three coils, 120° apart, carry three currents, each a third of a period later. Their sum is a field of constant strength that turns with

$$ n_s=\frac{120\,f}{p}\qquad(p=\text{number of poles}) $$

| Poles | 50 Hz | 60 Hz |
|---|---|---|
| 2 | 3,000 rpm | 3,600 rpm |
| 4 | 1,500 | 1,800 |
| 6 | 1,000 | 1,200 |
| 8 | 750 | 900 |

## Induction motor: slower on purpose

The rotor has only bars, no magnets. Current flows in them only if the field overtakes them. So the rotor is always a little late: slip $s=(n_s-n)/n_s$. Of the power that crosses the air gap, the part $s$ heats the bars:

$$ P_{bars}=s\,P_{gap} $$

> **Solved example.** 45 kW at 1,480 rpm, field 1,500 rpm: $s=1.33$ percent. $P_{gap}=45/(1-0.0133)=45.6$ kW, so 0.6 kW heats the bars. When the motor is stuck, $s=1$: **all** power heats the bars, and the motor is damaged within tens of seconds if nothing switches it off.

A broken bar disturbs the current once per slip period. The mains current gets sidebands at $f(1\pm2s)$: here 48.7 and 51.3 Hz. They stand very close to 50 Hz, so a long measurement is needed: 10 s and more, under load.

## Magnet motor: exactly in step

Magnets in the rotor lock onto the field. There is no slip, and the electronics must know the angle of the rotor at every moment. The torque follows the current across the magnets:

$$ M=\tfrac32\,p_p\,\psi\,i_q $$

> **Solved example.** 4 pole **pairs**, magnet flux 0.08 V s, current 300 A: $M=1.5\cdot4\cdot0.08\cdot300=144$ N m, a small electric car. The voltage grows with the speed. Where it reaches the battery voltage, the field must be weakened, and from there on the power stays constant.

[lab:sums kind=slip+inv+torque]

## What the converter adds

It switches the voltage thousands of times a second. That gives any speed, but also a whistle, extra heat, and small voltages between shaft and housing. They discharge through the bearing: sparks burn a pattern of fine stripes into the rings. Ceramic balls or a grounding brush stop them.

## What to watch

| Sign | Likely reason |
|---|---|
| sidebands $f(1\pm2s)$ in the current | broken rotor bar |
| vibration at $2f$, gone at switch-off | uneven air gap, winding |
| one phase carries more current | winding, bad contact |
| $f_i$, $f_o$ of the bearing | as in every machine; most common of all |

[Motor types in 3D](#types-motors), [electrical basics](#engineering-electrical).
