# 3. Critical speed

Every shaft has speeds at which it wants to swing. Engineers do not avoid them all. They pass them quickly.

[lab:concept kind=rotating-critical]

## The idea

Shaft and disc are a spring and a mass. Their natural frequency is

$$ \omega_0=\sqrt{\frac{k}{m}} $$

The unbalance pushes once per turn. If the shaft turns with $\omega_0$, each push arrives at the right moment. This speed is the **critical speed**. The swing is

$$ X=e\,\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad r=\frac{\omega}{\omega_0} $$

with $e$ the distance of the centre of mass from the axis and $\zeta$ the damping.

| Region | What happens |
|---|---|
| $r\ll1$ | the shaft hardly bends |
| $r=1$ | swing $e/2\zeta$: with 2% damping 25 times $e$ |
| $r\gg1$ | the disc turns about its centre of mass, the swing becomes $e$ |

The last row surprises everybody: far above the critical speed the rotor **centres itself**. The Swedish engineer Gustaf de Laval used this in 1889 for his steam turbine.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-critical]

## For diagnosis

- Watch the **run-down**: amplitude and phase against speed (Bode plot). At the critical speed the phase turns by 90°.
- A critical speed that has **moved down** means less stiffness: a crack, a loose foot, a worn bearing.

## Check yourself

[lab:ask kind=rotating-critical]

Go deeper: [bending and critical speed, solved](#physics-strength), [order tracking](#signals-order-tracking).
