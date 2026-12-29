# 12. Critical speed

Every shaft has speeds at which it wants to swing. Engineers do not avoid them all. They pass them quickly, and read the passage like a medical test.

[lab:concept kind=course-critical]

## The idea

Shaft and disc are a spring and a mass, as in chapter [4](#course-vibration). Their natural frequency is $\omega_0=\sqrt{k/m}$. The unbalance pushes once per turn. If the shaft turns with just $\omega_0$, each push arrives at the right moment. This is the **critical speed**. The swing is

$$ X=e\,\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad r=\frac{\omega}{\omega_0} $$

with $e$ the distance of the centre of mass from the axis and $\zeta$ the damping.

| Region | What happens |
|---|---|
| $r\ll1$ | the shaft hardly bends |
| $r=1$ | swing $e/2\zeta$: with 2% damping 25 times $e$ |
| $r\gg1$ | the disc turns about its centre of mass, the swing becomes $e$ |

The last row surprises everybody: far above the critical speed the rotor **centres itself**. The Swedish engineer Gustaf de Laval used this in 1889 for his steam turbine.

## Reading a run-down

Switch the machine off and record while it slows down. Draw the height and the phase of 1× against the speed. This is the **Bode plot**.

| What you see | What it means |
|---|---|
| a peak, and the phase turns by 90° there | the critical speed |
| a sharp, high peak | little damping |
| a low, wide peak | much damping, for example a good oil film |
| the peak has moved **down** since last year | less stiffness: a crack, a loose foot, a worn bearing |

## Try it

[lab:runup]

## Worked example

[lab:solved kind=course-critical]

## In practice

- Keep the running speed at least 20% away from a critical one.
- Never wait at the critical speed "to have a look".
- If a machine shakes after a new foundation or a new frequency converter, the fault is often no fault at all but a resonance at the new speed.

## Check yourself

[lab:ask kind=course-critical]

Go deeper: [bending and critical speed, solved](#physics-strength), [order tracking](#signals-order-tracking).
