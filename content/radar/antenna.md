# Antennas and beams

One antenna element hears in all directions. A row of them hears in **one**, and which one is decided by arithmetic, not by turning. The same law holds for radio waves, sound and ultrasound.

[lab:remote kind=beam]

## Why a row makes a beam

A wave from the angle $\theta$ reaches the neighbour later by the way $d\sin\theta$. Delay each signal so that they all fit again, add them up, and the wanted direction grows while the others cancel. The phase from element to element:

$$ \Delta\varphi=\frac{2\pi d}{\lambda}\sin\theta,\qquad |A(\theta)|=\left|\frac{\sin(M\Delta\varphi/2)}{M\sin(\Delta\varphi/2)}\right| $$

> **Solved example.** To look 20° to the side with half a wavelength between the elements: $\Delta\varphi=180°\cdot\sin20°=61.6°$. Element 1 gets 0°, element 2 gets 61.6°, element 3 gets 123.1°, and so on. No motor moves, and the beam jumps in microseconds.

## Three rules

| Rule | Formula | Meaning |
|---|---|---|
| Width | $\theta_{3dB}\approx51°\,\lambda/L$ | twice the length, half the width |
| Spacing | $d\le\lambda/2$ | wider spacing makes ghosts |
| Far field | $R>2L^2/\lambda$ | nearer than this the waves are still curved |

> **Solved example.** 16 elements at 10 GHz, 15 mm apart: $L=0.24$ m, width $51\cdot0.03/0.24=6.4°$. At 100 m this is a spot of 11 m: a machine hall, not a machine. A radar at 77 GHz with the same length has 0.83°, and at 10 m a spot of 14 cm.

## Virtual antennas

With 3 senders and 4 receivers, each pair works like one element in the middle between them: $3\cdot4=12$ virtual elements from 7 real ones (MIMO). That is how a chip as small as a thumbnail sees directions.

For sound, the same picture is the [acoustic camera](#sensing-sound).
