# Presses and valves

They move a little, but with great force or great precision. Their language is **pressure, position and force**.

[lab:plantfam kind=mech]

## Does the valve stick?

A control loop that swings can have three causes. Only one of them needs a mechanic at the valve.

[lab:stiction]

| Cause | Order of the controller | Flow | What to do |
|---|---|---|---|
| Valve sticks | slow ramps, like a saw | jumps, like a square wave | loosen or change the packing, service the valve |
| Controller too nervous | smooth wave | smooth wave | lower the gain |
| Disturbance from outside | smooth wave | smooth wave | look for the loop that swings first |

A simple test on the real plant: set the controller to manual. If the swinging stops, the cause is in this loop. If it goes on, it comes from outside.

## Read the stroke of a press

| Part of the stroke | Healthy | Fault |
|---|---|---|
| Fast down | short, same time each stroke | longer: worn pump, cold oil, slow valve |
| Pressing | pressure rises along the usual curve | other curve: tool, sheet, or air in the oil |
| Holding | pressure stays, ram stands | falls and sinks: seal of the cylinder or a leaking valve |
| Release | smooth | bang: the valve opens too fast |

The law behind it is $F=p\,\dfrac{\pi d^2}{4}$ for the force and $Q=0.62\,A\sqrt{2\Delta p/\rho}$ for a leak. Both can be tried in the [manual of the press](#manual-press).

## Data

[Condition monitoring of hydraulic systems](https://archive.ics.uci.edu/dataset/447/condition+monitoring+of+hydraulic+systems) holds 2,205 load cycles with 17 sensors, and the true state of cooler, valve, pump and accumulator. It is a very good first data set: small, clean, several faults at once.

## New papers

[lab:newplants kind=mech]

More: [new research of all families](#plants-new).
