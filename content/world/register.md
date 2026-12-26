# Aircraft and ships by name

Machine health is easier to understand with real names. Here are 380 aircraft, drones, rockets, spacecraft, ships and submarines from all over the world, with their engines, and what a health monitoring system watches on each kind.

[view:register]

## Read it like an engineer

Three questions turn a name into a monitoring plan:

1. **What turns, and how fast?** The drive tells you. A geared turbofan has a planetary gearbox that an ordinary one does not have. A pod drive has bearings that nobody can reach at sea.
2. **What happens if it stops?** A helicopter has one main gearbox and no spare. A ship with four shafts can come home on three.
3. **Who can repair it, and when?** An airliner is seen every day. A satellite is never seen again.

> **Worked example.** Ship with a slow two-stroke engine at 80 rpm, coupled directly to a propeller with 5 blades. Shaft frequency: $80/60=1.33$ Hz. Blade passing frequency: $5\cdot1.33=6.7$ Hz. An ordinary accelerometer that starts at 10 Hz sees neither. You need one that measures from below 1 Hz, and records of at least ten turns, which is 7.5 seconds.

## The same fault, three different worlds

| | Airliner | Helicopter | Ship |
|---|---|---|---|
| Most critical turning part | engine disks | main rotor gearbox | engine, shaft line |
| Typical speed | 2,000 to 20,000 rpm | 200 to 40,000 rpm | 60 to 500 rpm |
| Classic sign | metal in the oil, vibration of a spool | chip detector, gear vibration | bearing temperature, cylinder pressure |
| Reserve | second engine | almost none | time and tools on board |

## Limits

- Years are the first flight or launch for aircraft and rockets, the landing or first use for rovers and engines, and the first service for ships.
- The list was written from general knowledge and was **not checked entry by entry**. If you need a value for your work, look it up with the maker or operator. Please [report mistakes](https://github.com/21zubair/mission-fault-diagnostics/issues).
- It is not complete. Thousands of types exist.
- "What is watched" describes the kind of drive in general, not the actual system on board.
