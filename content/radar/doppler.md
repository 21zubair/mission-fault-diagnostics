# Doppler and FMCW

A moving target compresses the wave or stretches it. The change of the tone tells the speed:

$$ f_d=\frac{2v}{\lambda} $$

The factor 2 is there because the wave is changed twice: on the way to the target and on the way back.

> **Solved example.** A conveyor belt at 1.5 m/s, radar at 77 GHz ($\lambda=3.9$ mm): $f_d=2\cdot1.5/0.0039=770$ Hz. You could hear this tone.

## A radar that whistles upwards

Short strong pulses are hard to make in a small chip. So small radars send a weak tone all the time, and let its frequency rise like a whistle: FMCW, frequency modulated continuous wave. An echo is a little late, so it is still at a lower tone when it arrives. The **difference** of the two tones is the distance:

$$ f_b=\frac{B}{T}\cdot\frac{2R}{c} $$

[lab:remote kind=fmcw]

> **Solved example.** A sweep of 1 GHz in 0.2 ms, target at 3 m. The echo is 20 ns late. In this time the tone has risen by $f_b=10^9/(2\cdot10^{-4})\cdot2\cdot10^{-8}=100$ kHz. An ordinary converter can sample that, although the radar works at 77 GHz. This is the trick that made radar cheap.

## Distance and speed at once

One Fourier transform over each sweep sorts the echoes by distance. A second one, over many sweeps, looks how the phase of each distance turns from sweep to sweep, and sorts by speed. The result is the **range-Doppler map** in the lab.

| Want | Formula | Lever |
|---|---|---|
| finer distance | $\Delta R=c/(2B)$ | more bandwidth |
| finer speed | $\Delta v=\lambda/(2MT)$ | more sweeps $M$, look longer |
| highest speed | $v_{max}=\lambda/(4T)$ | shorter sweeps |

Faster targets fold over to the other side of the map, just like [aliasing](#measure-acquisition) in any sampled signal. The housing of a machine stands at speed zero, and what turns or moves appears beside it: so a radar separates the fan from its frame.
