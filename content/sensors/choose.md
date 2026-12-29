# Which sensor for which fault?

No sensor sees everything. Choose a fault, and the list shows who sees it best.

[lab:sensorfault]

The dots are our judgement from physics and from the literature on this site. They hold for usual machines and good mounting.

## Early or late

A growing bearing fault speaks to the sensors one after the other:

| Order | Sensor | Why |
|---|---|---|
| 1 | Acoustic emission, ultrasound | The crack itself makes waves above 20 kHz |
| 2 | Accelerometer with envelope | The hits excite the housing |
| 3 | Oil debris counter | Pieces have come off |
| 4 | Accelerometer, spectrum | Lines at the fault frequencies |
| 5 | Velocity, whole value | The machine shakes as a whole |
| 6 | Temperature | Friction is high. Little time is left |
| 7 | Ear and hand | Stop |

The order is typical, not a law. Low speed, much grease or a far sensor change it.

## A decision in five questions

1. **What can fail,** and what would it cost? Start with the worst.
2. **Which quantity changes first?** Force, movement, heat, sound, current or particles.
3. **How fast is it?** This gives the frequency range and the [sampling rate](#measure-acquisition).
4. **Can you reach the place?** If not: current, laser, radar, sound.
5. **Who looks at the data?** A sensor without a reader is waste.

## How many sensors?

- One small motor or pump: one accelerometer at the drive end, one temperature.
- Pump train: one accelerometer at each bearing, one pulse per turn, pressure and current.
- Wind turbine gearbox: 6 to 8 accelerometers, speed, oil temperature, debris counter.
- Large turbine with oil film bearings: two gap probes at each bearing, one key phasor, one thrust probe.

Two different sensors that fail for different reasons are better than four equal ones: [joining sensors](#multi-fusion).

> **Worked example.** A sensor finds 90 % of the faults, a second and independent one 80 %. At least one finds $1-0.1\cdot0.2=98$ %. But false alarms add too: with 2 % and 3 %, $1-0.98\cdot0.97=4.9$ %. Ask for both and you get 72 % of the faults and 0.06 % false alarms.
