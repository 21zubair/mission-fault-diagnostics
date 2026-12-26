# Place and mounting

The best sensor gives a poor signal when it is held loosely or sits in the wrong place. Change the mounting and the frequency, and watch how the sensor follows the surface.

[lab:mount]

## Why a mount resonates

Sensor and mount form a mass on a spring. With mass $m$ and stiffness $k$:

$$ f_r=\frac1{2\pi}\sqrt{\frac km},\qquad \frac{\text{reading}}{\text{truth}}\approx\frac1{1-(f/f_r)^2}\quad\text{for } f<f_r $$

> **Worked example.** A sensor of 25 g on a mount with $k=10^7$ N/m: $f_r=\frac1{2\pi}\sqrt{10^7/0.025}=3183$ Hz. At a third of this, about 1060 Hz, it already reads $1/(1-1/9)=1.125$ times the truth, 12.5 % too much.

A softer mount or a heavier sensor lowers the resonance. The international standard for this is [ISO 5348](https://www.iso.org/standard/78160.html).

| Mounting | Strength | Weakness |
|---|---|---|
| Screwed on a flat, clean surface | Widest range, repeatable | Needs a threaded hole |
| Glued | Nearly as good, no hole | Clean surface, removal |
| Magnet | Fast, good for rounds | Curved or painted surfaces, only on steel |
| Held by hand | Always possible | Only low frequencies, never twice the same |

## The right place

1. **Close to the bearing**, on solid metal. A thin cover rings by itself and hides the bearing.
2. **In the load zone.** With a horizontal shaft the weight presses down, so the lower half of the outer race carries the load.
3. **Few joints on the way.** Every joint between fault and sensor swallows high frequencies.
4. **In three directions** when you can: vertical, horizontal and along the shaft. Misalignment often shows along the shaft.
5. **Always the same place.** A trend is only a trend if nothing else changed. Mark the spot with paint.

## A mounted sensor also changes the machine

A sensor of mass $m_s$ on a light part of mass $m$ lowers the frequencies of that part by the factor $\sqrt{m/(m+m_s)}$.

> **Worked example.** 10 g on a blade section that moves like 90 g: $\sqrt{90/100}=0.949$. The blade now vibrates about 5 % lower than without the sensor. For light parts, use a tiny sensor or a laser.

## Limits

The curves use one mass, one spring and example values. Real mounts have several resonances. Before an important measurement, check the mount with a small tap next to the sensor and look at the spectrum.
