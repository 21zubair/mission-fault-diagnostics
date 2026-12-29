# Satellites, spacecraft and robots

A satellite cannot visit a workshop, and a robot arm never runs at constant speed. Both are watched by many channels at once.

[lab:fig kind=multi-space]

## Public data

| Data | What it is | Channels | Faults |
|---|---|---|---|
| [ESA Anomaly Dataset](https://doi.org/10.5281/zenodo.12528695) | real telemetry of three ESA missions | 76 and 100 in the two main missions | 842 marked events in total |
| [OPS-SAT AD](https://doi.org/10.5281/zenodo.12588359) | real telemetry of a small ESA satellite, cut into labelled pieces | one at a time | 20 % of the pieces are unusual |
| [NASA SMAP and MSL](https://github.com/khundman/telemanom) | an Earth satellite and the Curiosity rover | 55 and 27 | 105 marked events |
| [voraus-AD](https://github.com/vorausrobotik/voraus-ad-dataset) | a robot arm doing pick and place | motor currents, positions, torques | many kinds of disturbance, 2,122 runs |
| [UR3 CobotOps](https://archive.ics.uci.edu/dataset/963/ur3+cobotops) | a small robot arm at work | 20 | protective stops, lost grip |
| [NIST UR5](https://doi.org/10.18434/M31962) | accuracy of a robot arm over time | joints, forces, positions | slow degradation |

These files are large and stay with their owners; the links lead to them. The [catalogue](#datasets-catalogue) has more, among them drones, trains and ships.

## What turns in a satellite?

**Reaction wheels** turn the satellite by speeding up and slowing down: $J\dot\omega=\tau_{motor}-\tau_{friction}(\omega,T)$. Their bearings must run for years on a few drops of oil. Watch for

- more current at the same speed, which means more friction,
- temperature that rises in steps,
- small jumps of the pointing direction.

From speed $\omega$ and current $i$, estimate the friction by least squares: $K_ti-J\dot\omega=c\,\omega+T_c\,\text{sign}(\omega)$. A slowly rising $c$ is the warning. This is [parameter estimation](#intro-model) in orbit. See also [the machine page](#machine-satellite).

**Others:** solar array drives, pumps of the cooling loop, scanning mirrors, gyroscopes.

## Why space data are hard

1. **Commands look like faults.** A manoeuvre changes all channels. Use the list of commands as an input.
2. **Orbits.** Sun and shadow give a rhythm of about 90 minutes in low orbit.
3. **Gaps.** Data come only during contact with a ground station.
4. **Very rare faults,** and no second machine to compare with.
5. **Low rate.** Often one sample per second or slower, so no bearing frequencies. You see effects, not impacts.

## Robots

A joint has a motor, a gearbox with a large ratio, bearings, a brake and encoders. It moves back and forth, so the ordinary spectrum smears.

**Residual approach.** The motion equation predicts the motor torque:

$$ \tau=M(q)\ddot q+C(q,\dot q)\dot q+g(q)+\tau_{friction} $$

Compare it with the measured current: $r=K_ti-\hat\tau$. Growing friction or play shows up in $r$.

**Repeat approach.** Let the robot do the same test movement every day and compare the signals point by point.

## How to detect

Learn normal behaviour, predict the next value, and watch the error. [Hundman et al. 2018](https://doi.org/10.1145/3219819.3219845) did this with an LSTM for SMAP and MSL. Always compare with a simple method such as [T² and SPE](#multi-monitoring). It can be surprisingly close.

**Judge with care.** A popular way of counting, called *point adjustment*, marks a whole event as found if a single point was hit. It makes even random guesses look good. Count events, false alarms and delay instead.

How a satellite is built, tested and launched: [life of a satellite](#make-satellite), [the launch](#make-launch).
