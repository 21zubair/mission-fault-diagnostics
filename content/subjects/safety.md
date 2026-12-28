# Safety, health and maintenance

Why flying is safe: every failure is studied, and parts are changed before they break. This subject is the bridge to the rest of this website.

## Parts of the subject

| Part | You learn | Worth remembering |
|---|---|---|
| **System safety** | hazard, risk, fault trees, accidents as a system | an accident needs several holes in a row |
| **Failure and fatigue** | cracks, fracture surfaces, damage tolerance | assume that a crack is there, and find it in time |
| **Structural health and tests** | ultrasound, eddy current, sensors that stay on board | look where the load is high and access is poor |
| **Maintenance** | fixed times, by condition, by forecast | repair neither too early nor too late |

## The formulas to know

$$R(t)=e^{-(t/\eta)^\beta}$$

The Weibull law: the share of parts that still works after time $t$. With $\beta<1$ parts fail early, with $\beta=1$ by chance, with $\beta>1$ by wear. $\eta$ is the time after which 63 percent have failed.

## What it has to do with faults

Go on with [prognosis](#prognosis-rul), [real failures](#world-cases) and the [mission game](mission/), where you find the fault under time pressure.

[Play the mission game](mission/)

## Courses

[lab:aerocourses kind=safety]

## Well-known books

- Leveson, *Engineering a Safer World*
- Anderson, *Fracture Mechanics: Fundamentals and Applications*
- Farrar and Worden, *Structural Health Monitoring: A Machine Learning Perspective*

Read on here: [real failures](#world-cases), [predict the remaining life](#prognosis-rul), [all parts, step by step](#anatomy-tree).
