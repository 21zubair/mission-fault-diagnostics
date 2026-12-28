# Flight mechanics and control

How an aircraft moves, why it stays stable, and how a computer helps the pilot.

## Parts of the subject

| Part | You learn | Worth remembering |
|---|---|---|
| **Flying qualities and simulation** | trim, stability, speed limits, climb and turn, simulators | an aircraft is stable by itself when its centre of gravity lies ahead of the neutral point |
| **Control** | feedback, autopilot, fly by wire, robust and optimal control | feedback makes a poor aircraft fly well, and a good one shake if it is set wrongly |
| **Estimation and signals** | sensors, noise, Kalman filter | the best guess joins a model and a measurement |

## The formulas to know

$$n=\frac{L}{W}=\frac{1}{\cos\varphi} \qquad V_{stall}=\sqrt{\frac{2W}{\rho S\,C_{L,max}}}$$

In a level turn with bank angle $\varphi$ the wing must carry $n$ times the weight. At 60 degrees that is twice the weight, and the stall speed grows by 41 percent.

## What it has to do with faults

A Kalman filter that compares model and measurement is also a fault detector: when the difference grows, a sensor or an actuator fails. See [parameter methods and residuals](#ai-twin).

[Try stall, turn and climb](fly/)

## Courses

[lab:aerocourses kind=control]

## Well-known books

- Etkin and Reid, *Dynamics of Flight*
- Stevens, Lewis and Johnson, *Aircraft Control and Simulation*
- Nelson, *Flight Stability and Automatic Control*

Read on here: [mechatronics and control](#engineering-control), [speed control and protection](#manual-m-control), [all steps, all kinds](#signals-map).
