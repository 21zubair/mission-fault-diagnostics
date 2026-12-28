# Induction motor in 3D

Cut the housing open, pull the rotor out, and burn a coil.

[lab:anatomy kind=motor]

## The slip is the key

The field of a four-pole motor on 50 Hz turns at 1,500 rpm. The rotor turns at 1,455 rpm, so the slip is

$$ s = \frac{1500-1455}{1500} = 0.03 $$

A broken bar changes torque and current at twice the slip frequency, $2 s f = 3$ Hz. In the current you find it as sidebands at $(1 \pm 2s) f$, here 47 and 53 Hz. Two lines 3 Hz apart need at least 0.7 seconds of recording, whatever the sampling rate. Here one line is often a thousand times weaker than the other, so take several seconds. [Fourier and sampling](#signals-fourier) shows why.

| Switch the power off, and the vibration | The cause is |
|---|---|
| vanishes at once | electrical |
| fades with the speed | mechanical |
