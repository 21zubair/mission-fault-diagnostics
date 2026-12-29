# What the gauges say

A gauge alone says little. Two gauges together tell a story: temperature **with** load, pressure **with** flow, current **with** speed.

[lab:fig kind=manual-gauges]

| Gauge | Normal | Rises slowly | Falls slowly | Jumps |
|---|---|---|---|---|
| Vibration (mm/s) | constant at equal speed and load | wear, dirt, growing unbalance | loose sensor | lost blade, broken part |
| Bearing temperature | 20 to 40 K above the room | too much load, old grease, blocked cooling | less load | no oil: stop |
| Oil pressure | constant with speed | cold oil, blocked pipe after the sensor | worn bearing, thin oil, tired pump | leak: stop |
| Pressure drop of a filter | small | filter fills with particles | bypass open or filter torn | change of flow |
| Motor current | follows the load | more friction or more flow | belt slips, pump sucks air | jam |
| Flow at equal speed | constant | valve open too far | wear of the wheel, blocked screen | burst pipe |
| Exhaust temperature | follows the power | dirty compressor, worn turbine | sensor aged | flame out, stuck valve |

## Correct for the load first

A bearing at 70 °C can be healthy in summer and ill in winter. Compare the **difference** to the surrounding, and at equal load. Friction heat grows with speed and load, so

$$ T_{bearing}-T_{room}=\frac{\dot Q}{hA}=\frac{M_f\,\omega}{hA} $$

> **Solved example.** At 1,480 rpm and full load a bearing is 35 K above the room. After grease change it is 47 K. The heat path $hA$ is the same, so the friction torque has risen to $47/35=1.34$ times. If it falls back within a day, the grease has only spread itself. If it stays, there is too much of it.

## How strong is too strong?

ISO 20816-3 (before: ISO 10816-3) gives values for the vibration speed on the bearing housings of industrial machines, as effective value in mm/s. For machines from 15 to 300 kW:

| Border between | Stiff foundation | Soft foundation |
|---|---|---|
| A (like new) and B (fine for long operation) | 1.4 | 2.3 |
| B and C (only for a limited time) | 2.8 | 4.5 |
| C and D (dangerous) | 4.5 | 7.1 |

An alarm that uses only these borders comes late for a machine that is normally very calm. A common rule from the same family of standards: alarm = usual value of **this** machine plus a quarter of the B/C border.

> **Solved example.** A pump on a stiff foundation usually runs at 1.2 mm/s. Alarm at $1.2+0.25\cdot2.8=1.9$ mm/s, long before the border of 2.8.

These values see unbalance and misalignment well. An early bearing fault hides far below them: use the [envelope](#signals-envelope) for it.

## Is the sensor lying?

Before you trust an alarm, ask four questions. Does a second sensor agree? Is the value physically possible, or did it jump in one sample? Does it follow the speed as it should? Did someone work there yesterday? A loose cable is more common than a broken shaft.
