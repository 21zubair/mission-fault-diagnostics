# 8. Electric motors

The motor is a machine and a sensor at once: its current feels what the shaft feels.

[lab:concept kind=rotating-motor]

## The idea

Three coils with three phases make a field that turns with

$$ n_s=\frac{60 f}{p} $$

for $p$ pole pairs. The bars of the rotor are cut by the field, currents flow, and the rotor follows. It must stay a little behind. The **slip** is $s=(n_s-n)/n_s$, a few percent at full load.

## Faults and where to look

| Fault | Vibration | Current |
|---|---|---|
| Broken rotor bar | 1× with sidebands at pole passing | $f(1\pm2s)$ |
| Short circuit in the coils | $2f$, heat | uneven phases |
| Rotor not in the centre | $2f$ | $f\pm f_r$ |
| Current through the bearing | bearing lines, grooves like a washboard | – |

**The switch-off test:** if a line dies in the same moment as the power, it is electrical. If it fades slowly with the speed, it is mechanical.

## Converters

A frequency converter saves energy, but its fast pulses let small currents flow through the bearings. They burn craters. An insulated bearing or a grounding brush stops them.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-motor]

## Check yourself

[lab:ask kind=rotating-motor]

Go deeper: [electrical engineering](#engineering-electrical), [transformer, inverter and breaker](#plants-electrical).
