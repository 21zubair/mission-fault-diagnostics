# Mechatronics and control

Mechatronics joins mechanics, electronics and software: drones, robots, blade angle drives, anti-lock brakes. In the middle sits a loop: measure, compare, act.

[lab:eng kind=pid]

## The loop

$$ u(t)=K_p\,e(t)+K_i\int e\,dt+K_d\,\frac{de}{dt},\qquad e=\text{wish}-\text{reading} $$

| Part | Good for | Too much of it |
|---|---|---|
| P | quick reaction | swings |
| I | removes the constant error | overshoot, swings slowly |
| D | calms quick changes | makes noise louder |

## Why a loop hides faults

A pump wears out. The controller sees less flow and turns it faster. The flow is right again, and nobody notices anything until the motor reaches its limit. So always record **what the controller does**, not only what it reaches.

| Watch | It tells about |
|---|---|
| controlled value (speed, flow) | only large faults |
| control signal (voltage, valve position) | wear, friction, leaks |
| model of the healthy loop minus reality: **residual** | which part has changed |

$$ r(t)=y(t)-\hat y(t) $$

Healthy: $r\approx0$. Several residuals, each blind to one fault, tell you **where** the fault is.

## Faults in a mechatronic system

| Place | Fault | Answer of the system |
|---|---|---|
| Sensor | drift, stuck, lost | compare with a second sensor or a model |
| Actuator | weak, stuck | spread the work over the others |
| Mechanics | play, friction, crack | slower, limits, repair |
| Computer | late or lost data | safe state |

A drone with six rotors can land after one motor stops, because the software gives its work to the other five. This is called **fault-tolerant control**: first notice, then name, then adapt.

> **Solved example.** A blade angle drive should turn 6° per second and needs 8 A for it when new. Now it needs 11 A at the same speed and wind. Torque is proportional to current: friction or load has grown by $11/8-1=37.5\%$. Speed alone would show nothing.

## Robots

Every joint has a motor, a gear with hardly any play (harmonic or cycloidal), an encoder and a bearing. Its path is known and repeats: compare each round with the first healthy one.

Next: [decisions by learning](#ai-reinforcement), [digital twins](#ai-twin).
