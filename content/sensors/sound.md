# Sound sensors

A crack clicks, a leak hisses, a dry bearing sings. Four sensors listen, from 20 Hz to a million hertz.

[lab:sensorbook kind=sound]

## Three worlds of sound

| World | Frequencies | Travels in | Tells about |
|---|---|---|---|
| Hearing | 20 Hz to 20 kHz | air | fans, engines, gears |
| Ultrasound in air | 20 to 100 kHz | air, short ways | leaks, sparks, missing grease |
| Acoustic emission | 100 kHz to 1 MHz | metal only | cracks, rubbing, slow bearings |

## Decibels

$$ L=20\log_{10}\frac p{20\,\mu\mathrm{Pa}},\qquad L_{sum}=10\log_{10}\sum_i10^{L_i/10} $$

Twice the pressure is 6 dB more. Two equal machines together are 3 dB louder. At twice the distance in the open, a small source is 6 dB quieter.

> **Worked example.** Machine 85 dB, hall 80 dB. Together $10\log_{10}(10^{8.5}+10^{8.0})=86.2$ dB. If the machine is switched off and the hall alone has 80 dB, you can calculate back to the 85.

## Acoustic emission: counting hits

A hit begins when the wave crosses a threshold, for example 40 dB. For each hit you store its height, length, energy, number of crossings and rise time. The sum of hits over time grows faster when a crack grows.

Two sensors find the place. With the speed of the wave $c$ and the distance $D$ between the sensors, the source lies

$$ d=\frac{D-c\,\Delta t}2 $$

from the sensor that hears it first. In steel, $c$ is about 3,000 m/s for surface waves: 100 µs mean 0.3 m.

## The problem of all microphones

They hear everything. Four remedies: go closer, use an [array](#sensing-sound), record the hall without the machine, or train a model on healthy sounds only: [DCASE data](#datasets-catalogue).

Listen to real faults on the [sounds page](#tools-sounds).
