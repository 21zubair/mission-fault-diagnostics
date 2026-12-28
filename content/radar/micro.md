# Micro-Doppler: blades seen one by one

A whole helicopter moves with one speed. Its blades do not: one tip runs towards the radar, another one away, and all speeds between them belong to the pieces of the blades nearer to the hub. Together they paint a pattern into the time-frequency picture, the **micro-Doppler**.

[lab:remote kind=micro]

## Reading the pattern

For a piece of the blade at radius $r$, turning with $\omega$, seen from the side:

$$ v(t)=\omega\,r\cos(\omega t+\varphi_0),\qquad f_{max}=\frac{2\,\omega L}{\lambda} $$

- The **highest line** gives the tip speed: length times speed of rotation.
- The **flashes** come when a blade stands straight across the beam. Then all its pieces are at the same distance and their echoes add up.
- With an **odd** number of blades $z$ the approaching and the leaving blade flash one after the other: $2z$ flashes per turn. With an **even** number they come together: $z$ per turn.

> **Solved example.** Wind turbine, 3 blades of 40 m, 15 rpm. $\omega=1.57$ rad/s, tip speed $1.57\cdot40=62.8$ m/s. At 3 GHz ($\lambda=0.1$ m): $f_{max}=2\cdot62.8/0.1=1{,}257$ Hz. Flashes: $2\cdot3\cdot15/60=1.5$ a second.

## Faults in the pattern

A healthy rotor repeats itself with every **blade**. A sick one repeats only with every **turn**. So the first test is simple: cut the picture into pieces of one blade period, lay them over each other, and look at the difference.

| Fault | What changes |
|---|---|
| tip lost | one curve stays lower, one flash is weaker |
| blade lags behind (loose hinge, dead damper) | one flash comes too early or too late |
| ice | echoes of all blades change, flashes get wider |
| blade bends in the wind | the curve is no longer a clean cosine |
| crack without change of shape | **nothing**: radar cannot see it |

In practice tower, trees and the angle of view disturb the picture, and the nacelle turns with the wind. Published studies work mostly with models, small rotors or single turbines. It is a good topic for research, but no finished product.

The same picture for vibration: [time-frequency methods](#signals-time-frequency), and tip timing in [blades](#anatomy-blade).
