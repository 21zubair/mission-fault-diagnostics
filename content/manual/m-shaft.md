# Shafts and rotors

A shaft carries **torque** along itself and **weight** across itself. It twists, it bends, and it has speeds at which it sings.

## Twisting

The outer fibres carry most. For a solid shaft of diameter $d$ under torque $M$:

$$ \tau=\frac{16M}{\pi d^3},\qquad \varphi=\frac{M\,l}{G\,I_p},\quad I_p=\frac{\pi d^4}{32} $$

A tube of the same weight is stiffer than a solid bar, because the material in the middle does almost nothing.

> **Solved example.** 45 kW at 1,480 rpm: $M=9550\cdot45/1480=290$ N m. In a shaft of 45 mm the stress is $\tau=16\cdot290/(\pi\cdot0.045^3)=16.2$ MPa, far below what steel bears. It twists by $\varphi=290/(80\cdot10^9\cdot4.03\cdot10^{-7})=0.009$ rad, about half a degree on each metre. This half degree can be measured, and that is how torque sensors work.

## Bending that turns

The weight always pulls down, but the shaft turns. So each fibre is pulled at the bottom and pressed at the top, once per turn:

$$ \sigma(t)=\frac{32M_b}{\pi d^3}\cos\omega t $$

> **Solved example.** A wheel of 100 kg sits in the middle of a shaft, 1 m between the bearings. $M_b=F l/4=981\cdot1/4=245$ N m, $\sigma=32\cdot245/(\pi\cdot0.045^3)=27$ MPa. Small, but at 1,480 rpm it changes its sign 2.1 million times a day. A sharp groove triples it, and there the crack begins.

## Critical speed

A rotor of mass $m$ on a shaft of stiffness $k$, whose centre of mass lies $e$ beside the axis, moves in a circle of radius

$$ r=e\,\frac{(\omega/\omega_0)^2}{\sqrt{\left(1-(\omega/\omega_0)^2\right)^2+(2\zeta\,\omega/\omega_0)^2}} $$

- **Below** $\omega_0$ the heavy side points outwards.
- **At** $\omega_0$ it is a quarter turn ahead, and only damping limits the movement.
- **Above** it the rotor turns around its own centre of mass, and $r\to e$: the machine runs calmer again. Turbines live here.

[lab:sums kind=crit+shear]

## What a crack changes

A crack opens at the bottom and closes at the top. The shaft is softer once per turn, so weight makes it nod **twice** per turn: a line at 2× speed appears, strongest when the machine passes **half** its critical speed. The critical speed itself moves down a little. Watch both at every run-down.

## What to watch

| Sign | Likely reason |
|---|---|
| 1× grows, phase steady | unbalance: dirt, lost weight |
| 1× and 2×, high along the shaft | misalignment, bent shaft |
| 2× grows over weeks, also at run-down | crack: check soon |
| 1× changes with temperature | bow of a hot rotor |

Next: the [unbalance and rotation problems](#physics-rotation), and every shaft fault [in 3D](#anatomy-rotor).
