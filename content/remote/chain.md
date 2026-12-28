# From the machine to the decision

A wind turbine in the sea, a pump in the desert, an engine over the ocean: the expert is never there. **Remote diagnosis** means that the machine tells enough, early enough, over a thin and unsafe link, so that somebody far away can decide.

## Six steps

The standard ISO 13374 names six blocks. The question is always: which of them happen at the machine, and which far away?

| Block | What it does | Where |
|---|---|---|
| 1. Data acquisition | sensors, converter, clock | machine |
| 2. Data manipulation | filter, spectrum, features | machine (edge) |
| 3. State detection | normal or not? alarm | machine and centre |
| 4. Health assessment | which fault, how bad? | centre, with the fleet |
| 5. Prognosis | how long still? | centre |
| 6. Advice | what to do, when, with which part | person |

## Why not send everything?

[lab:remote kind=data]

Because of three limits: the **link** cannot carry it, the **battery** cannot pay for it (sending one bit costs far more energy than calculating with it), and **nobody** looks at it. But never send only alarms either. Whoever has only the alarm cannot check it.

A good compromise that many systems use:

- every hour: 20 to 50 features for each sensor
- once a day: one short raw recording, always at the same speed and load
- at an alarm: raw data from **before** and after, out of a ring memory
- always: speed, load, temperature, and the health of the sensor itself

## Edge, gateway, centre

| | Edge (at the machine) | Centre |
|---|---|---|
| Strength | sees raw data, answers in milliseconds, works without a link | sees all machines and years, has experts |
| Weakness | small, hard to update, knows only itself | late, sees only what was sent |
| Right task | protection, features, simple alarm | cause, prognosis, comparison, learning |

**Protection never depends on the link.** The trip that saves the machine sits beside the machine. See [speed control and protection](#manual-m-control).

## The first question of the centre

Not "which fault?" but **"machine or measurement?"** A jump at one sensor alone, at night, with perfect neighbours, is usually a cable. A centre that sends a ship to a broken cable twice will not be believed the third time.
