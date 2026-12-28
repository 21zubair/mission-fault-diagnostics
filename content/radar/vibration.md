# Vibration by radar

A machine that vibrates by a hundredth of a millimetre does not change the distance that a radar can resolve. But it turns the **phase** of the echo:

$$ \varphi(t)=\frac{4\pi}{\lambda}\,x(t) $$

[lab:remote kind=vib]

## How small?

> **Solved example.** Radar at 77 GHz, $\lambda=3.89$ mm. A movement of 60 µm turns the phase by $4\pi\cdot0.06/3.89=0.194$ rad, or 11 degrees. With an echo 35 dB above the noise (3,160 times), one sample is uncertain by
> $$ \sigma_x=\frac{\lambda}{4\pi}\cdot\frac{1}{\sqrt{2\,SNR}}=\frac{3890}{12.57}\cdot\frac{1}{79.5}=3.9\ \text{µm} $$
> A spectrum over 4,096 samples pushes the noise in each line down by about $\sqrt{4096}/2=32$ times, to little more than a tenth of a micrometre. So the 2 µm of the bearing in the lab stand out clearly.

## The five steps

1. **Choose the distance.** Take only the range cell in which the machine stands. Everything else, walls and people, is already gone.
2. **Find the middle of the circle.** Echoes of the frame in the same cell shift the circle. Fit a circle to the points and move it back. If you forget this, harmonics appear that the machine does not have.
3. **Take the angle**: $\varphi=\operatorname{atan2}(Q,I)$.
4. **Unwrap it.** When the angle jumps from +180° to −180°, add a turn. This works only if the machine moves less than $\lambda/4$ between two samples.
5. **Multiply** by $\lambda/(4\pi)$, and you have micrometres. From here on it is [ordinary signal processing](#signals-map).

## Good and bad at

A radar measures **movement**, an accelerometer **acceleration**. The difference is $\omega^2$:

| | Radar | Accelerometer |
|---|---|---|
| Slow machines, below 10 Hz | very good | weak |
| Unbalance, misalignment | very good | very good |
| Early bearing fault, 5 kHz | blind | very good |
| Hot, turning, under voltage | very good | difficult |
| Many points at once | yes, one for each distance and direction | one sensor each |

> **Solved example.** An early bearing fault shakes the housing with 1 g at 5,000 Hz. The movement is $x=9.81/(2\pi\cdot5000)^2=10$ nm. That is ten times below the noise of our radar. No clever program brings back what is not there. Studies that find bearing faults by radar (see the papers below) use larger faults, which also change the slow movements and the speed.

## Traps

- The radar itself shakes on its tripod: measure a standing wall as well and subtract.
- It sees only movement **towards** it. Look at the machine from two sides.
- A turning shaft with a keyway makes a strong pattern once per turn, although nothing vibrates (runout).
- Two parts in the same range cell are mixed.
