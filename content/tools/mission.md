# Mission profiles

A machine in service does not run at one speed. This lab flies a whole mission with a damaged bearing. **All signals are simulated**, and the profiles are typical shapes, not data of a real aircraft.

[lab:mission]

## What to see

**The fault line bends.** Its frequency is a fixed multiple of the shaft speed, so in hertz it follows the throttle. Counted per shaft turn it is straight again. That is [order tracking](#signals-order-tracking).

**The fault is loudest under load.** At takeoff it is easy to see, in descent it nearly disappears. So compare takeoff with takeoff. Aircraft engine monitoring does this: it takes snapshots at the same phases of every flight.

**A fixed limit fails.** Vibration grows with speed even in a healthy machine. A limit that is right for cruise gives a false alarm at takeoff; one that is right for takeoff misses the fault in cruise.

## Three ways out

1. **Same condition only.** Use windows from one phase of the mission.
2. **A limit for each condition.** Learn the healthy value for each speed and load: [operating conditions](#multi-regimes).
3. **A feature that ignores the condition.** For example a line at a fault order, divided by the mean of the envelope, as in method 2 of the lab.

## Real data with changing conditions

[N-CMAPSS](#prognosis-engines) uses recorded flight profiles with simulated faults. For real vibration at changing speed look for *Transfer between loads or speeds* in the [dataset checker](#tools-checker).
