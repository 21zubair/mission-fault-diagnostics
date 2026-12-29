# 19. Electric motors

The motor is a machine and a sensor at once: its current feels what the shaft feels.

[lab:concept kind=course-motor]

## The idea

Three coils with three phases make a field that turns with

$$ n_s=\frac{60 f}{p} $$

for $p$ pole pairs. The bars of the rotor are cut by the field, currents flow, and the rotor follows. It must stay a little behind, otherwise no current would flow. The **slip** is $s=(n_s-n)/n_s$, a few percent at full load.

## On our machine

50 Hz and two pole pairs give 1,500 rpm. The motor runs at 1,470: a slip of 2%. A broken rotor bar would make sidebands in the current at $50\,(1\pm2\cdot0.02)$: **48 and 52 Hz**. Note how close they are. The record must last ten seconds or more, and the motor must be loaded, because without load there is no slip and no sign.

| Fault | Vibration | Current |
|---|---|---|
| Broken rotor bar | 1× with sidebands at pole passing | $f(1\pm2s)$ |
| Short circuit in the coils | $2f$, heat | uneven phases |
| Rotor not in the centre | $2f$ | $f\pm f_r$ |
| Current through the bearing | bearing lines, grooves like a washboard | – |

As a rule, a sideband 54 dB or more below the 50 Hz line is healthy, and 45 dB or less is serious.

## The switch-off test

Is a line at 100 Hz electrical, or the neighbour 4× at 98 Hz? Switch the power off while you measure. **If the line dies in the same moment, it is electrical. If it fades slowly with the speed, it is mechanical.** It costs nothing and is hardly ever wrong.

## Converters and currents

A frequency converter saves energy, but its fast pulses let small currents flow through the bearings. They burn tiny craters, and after some months the raceway looks like a washboard. An insulated bearing or a grounding brush stops it. If the third bearing in two years dies on the same motor, think of this.

## Worked example

[lab:solved kind=course-motor]

## What research works on

[lab:newest kind=motor]

## Check yourself

[lab:ask kind=course-motor]

Go deeper: [electrical engineering](#engineering-electrical), [transformer, inverter and breaker](#plants-electrical).
