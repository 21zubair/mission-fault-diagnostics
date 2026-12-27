# Mechanical engineering

Mechanics asks two things: does the part hold, and how does it move? For diagnosis the second one matters more, because a sensor on the housing feels only movement.

[lab:eng kind=vib]

## The one equation behind vibration

Mass resists acceleration, the damper resists speed, the spring resists movement:

$$ m\ddot x+c\dot x+kx=F(t) $$

An unbalance gives $F=m_e e\,\omega^2\cos\omega t$. The answer is

$$ X=\frac{m_e e}{m}\cdot\frac{r^2}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\qquad r=\frac{\omega}{\omega_0},\quad \omega_0=\sqrt{k/m} $$

| Speed range | What rules | What a change tells you |
|---|---|---|
| $r\ll1$ | stiffness | looser screws, a crack: the machine becomes softer |
| $r\approx1$ | damping | oil film, joints |
| $r\gg1$ | mass | lost or added material |

> **Solved example.** A fan of 50 kg stands on springs of 700 kN/m. $\omega_0=\sqrt{700{,}000/50}=118.3$ rad/s, that is 18.8 Hz or 1,130 rpm. At 1,500 rpm it runs with $r=1.33$, above resonance: good, but it must pass 1,130 rpm at every start.

## Machine elements

| Element | Its job | Typical first damage |
|---|---|---|
| Shaft | carries torque and bending | crack at a notch or keyway |
| Rolling bearing | lets it turn | spall in the loaded zone |
| Journal bearing | the same with an oil film | wiped metal, oil whirl |
| Gear | changes speed and torque | pitting, root crack |
| Coupling | joins shafts that are not in line | worn elements, 2× line |
| Belt, chain | carries power over a distance | slip, stretch |
| Screw | clamps | loss of preload |
| Spring, damper | holds and calms | crack, leak |
| Seal | keeps oil in and dirt out | wear, hardening |

See all of them [in 3D](#anatomy-tree).

## Fits, tolerances, alignment

A shaft of 50 mm for a bearing is made to a few thousandths of a millimetre. Too loose, and the ring creeps. Too tight, and the clearance inside is gone. Many "bearing faults" are born in the first hour, during mounting.

## What to remember for diagnosis

- The sensor never shows the force. It shows the force **after** it has passed the machine.
- The same fault looks different at another speed, because $r$ has changed.
- A change of a natural frequency is a sign of its own.

Next: [solved problems on strength](#physics-strength) and [rotation](#physics-rotation).
