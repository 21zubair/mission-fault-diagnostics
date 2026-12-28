# Acoustic camera

A good mechanic hears that something is wrong. An acoustic camera shows **where**.

## Many ears, one direction

Sound from the side reaches one microphone later than the next one. Delay each microphone by the right time, and add:

$$ \tau_m=\frac{m\,d\sin\theta}{c},\qquad y(t)=\frac1M\sum_m x_m(t+\tau_m) $$

Do it for every direction, paint loud directions, and lay the map over a camera picture. This is delay-and-sum beamforming.

[lab:remote kind=beam]

> **Solved example.** Microphones 40 mm apart, sound from 20° to the side: the neighbour hears it $0.04\cdot\sin20°/343=40$ µs later. With 48,000 samples a second one sample is 21 µs, so the delay must be finer than one sample: interpolate, or work with phases in the spectrum.

> **Solved example.** How close must the microphones be for 3 kHz? $\lambda=343/3000=114$ mm, so at most 57 mm. For low tones the array must be **large**: at 200 Hz ($\lambda=1.7$ m) an array of 0.5 m has a beam of 175° and sees no direction at all. An acoustic camera is therefore blind for hum, and strong for whistling, hissing and grinding.

## Where it helps

| Sound | Source |
|---|---|
| hiss, 20 to 50 kHz | leak of compressed air, steam, vacuum |
| crackle, ultrasound | sparks on high-voltage parts |
| whistle at the blade frequency | fan, gap, sharp edge |
| grinding at one roller of a hundred | bearing in a conveyor: walk along the belt and look |

A leak is quiet to us but loud above 20 kHz, and there the hall is quiet. That is why ultrasound finds leaks beside running machines.

## Traps

- Echoes from walls look like sources behind the wall.
- One loud source hides ten quiet ones; methods such as CLEAN take the loudest away step by step.
- Decibels add up strangely: two equal sources are only 3 dB louder than one.

> **Solved example.** Two fans of 80 dB each: $10\log_{10}(2\cdot10^8)=83$ dB. If one of them gets 6 dB louder, the sum rises from 83.0 to $10\log_{10}(10^{8.6}+10^8)=87.0$ dB.

Sound without direction, for one machine alone, is on the page about [kinds of sensors](#measure-kinds).
