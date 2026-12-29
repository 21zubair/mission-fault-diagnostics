# Smart and wireless sensors

A modern sensor has its own computer, its own battery and its own radio. It measures, calculates and sends only the answer. This page shows what that saves and what it costs.

[lab:fig kind=sensors-smart]

## What happens inside

| Part | Task | Power |
|---|---|---|
| MEMS chip | feels the vibration | 1 to 10 mW |
| Small processor | filter, FFT, features | 10 to 100 mW, for a second |
| Radio | sends | 50 to 200 mW, for milliseconds |
| Sleep | waits | 5 to 50 µW, almost always |

## Raw data or features?

$$ \text{raw}=f_s\cdot T\cdot b\cdot c,\qquad \text{features}=n\cdot b $$

> **Worked example.** 3 channels, 25,600 Hz, 2 s, 16 bits: 2.46 million bits, 307 kB. A low power radio with 5 kbit/s needs 8 minutes for this. 20 features with 16 bits are 40 bytes: a tenth of a second. So the sensor sends features every hour and the raw signal once a week, or when something looks strange.

## How long does the battery last?

$$ t=\frac{E}{P_{sleep}+\frac{E_{measure}+E_{send}}{T_{cycle}}} $$

> **Worked example.** Battery 2.6 Ah at 3.6 V: 33,700 J, of which 80 % can be used, 27,000 J. Sleep 20 µW, one measurement 0.25 J, sending 0.05 J, every hour. Mean power $20+0.30/3600\cdot10^6=103$ µW. $t=27{,}000/0.000103=2.6\cdot10^8$ s, 8.3 years on paper. Batteries lose charge by themselves, so five years is realistic.

Energy from the machine helps: from heat (thermoelectric), from vibration (piezo or coil), from light.

## One clock for all

Two wireless sensors with their own clocks drift apart by 20 µs each second. After a minute this is 1.2 ms: at 50 Hz a phase error of 22 degrees. For orbits, phase and fusion the clocks must be set to each other by radio, or all channels need one converter.

## Sensors that do not exist

A **virtual sensor** calculates what cannot be measured. From speed, current and oil temperature a model estimates the temperature in the middle of the winding. A Kalman filter does it step by step:

$$ \hat x_k=\hat x_k^-+K_k\,(z_k-H\hat x_k^-) $$

The first term is the forecast of the model, the second corrects it by what the real sensors say.

## Learning in the sensor

Small networks run in chips with 256 kB of memory. Three tricks make them small: numbers with 8 bits instead of 32, leaving out weights near zero, and training with a large teacher. The healthy state is learned on the machine itself, no fault data needed: [monitoring without fault data](#multi-monitoring).

## Safety

A sensor with a radio is a door. Change the first password, use encrypted links, keep machine control and monitoring in separate networks. A monitoring sensor should never be able to stop a machine without a person or a safety system in between.
