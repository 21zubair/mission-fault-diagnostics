# Aerodynamics

How air pushes on a body: what lifts an aircraft, what holds it back, and what changes near the speed of sound.

## Parts of the subject

| Part | You learn | Worth remembering |
|---|---|---|
| **Wings and bodies** | pressure around a wing section, lift, downwash, induced drag, wind tunnels | lift is half the air density times speed squared times wing area times a lift coefficient |
| **High speed** | Mach number, shock waves, sweep, heating | above Mach 0.8 parts of the flow are faster than sound |
| **Friction and turbulence** | boundary layer, transition, separation, stall | friction lives in a thin layer at the skin |
| **Flow by computer** | meshes, solvers, turbulence models, checking a result | a fine picture is not a proof: compare with a measurement |
| **Noise** | sound of jets, fans, propellers and wind turbines | the tones of a fan sit at blades times speed |

## The formulas to know

$$L=\tfrac12\rho V^2 S\,C_L \qquad D=\tfrac12\rho V^2 S\left(C_{D0}+\frac{C_L^2}{\pi e A}\right)$$

$\rho$ air density, $V$ speed, $S$ wing area, $C_L$ lift coefficient, $C_{D0}$ drag without lift, $A$ aspect ratio, $e$ efficiency of the wing, about 0.8. The second part of the drag falls with speed, the first grows. The speed where both are equal gives the longest glide.

## What it has to do with faults

Ice, dents and eroded blade edges change the flow before anything breaks. A wind turbine with rough blade edges gives less power, and this shows in its [ten-minute data](#remote-scada).

[Fly and watch lift and drag](fly/)

## Courses

[lab:aerocourses kind=aerodynamics]

## Well-known books

- Anderson, *Fundamentals of Aerodynamics*
- Drela, *Flight Vehicle Aerodynamics*
- White, *Viscous Fluid Flow*

Read on here: [aerodynamics](#engineering-aero), [engineering-cfd](#engineering-cfd), [fluid mechanics](#engineering-fluids).
