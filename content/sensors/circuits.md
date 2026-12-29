# Circuits behind the sensor

A strain gauge changes its resistance by one part in a thousand. A piezo crystal gives some millionths of a millionth of a coulomb. This page shows how instruments make a clean voltage from that.

[lab:bridge]

## The bridge

Four resistors, supply $U_0$ between top and bottom, output between the middle points:

$$ \frac U{U_0}=\frac{R_1}{R_1+R_2}-\frac{R_4}{R_3+R_4}\approx\frac k4\left(\varepsilon_1-\varepsilon_2+\varepsilon_3-\varepsilon_4\right) $$

Neighbours subtract, opposite arms add. So heat, which stretches all four alike, disappears.

> **Worked example.** 400 µm/m, $k=2$, 5 V. One gauge: $5\cdot2\cdot400\cdot10^{-6}/4=1.0$ mV. Four gauges: 4.0 mV. One gauge that gets 10 °C warmer, with 12 µm/m per degree, shows 120 µm/m that are not there.

## IEPE: supply and signal on one cable

The recorder sends a constant current of 2 to 10 mA into the sensor. The electronics in the sensor hold the line at a bias of about 11 V, and the vibration rides on top.

| Bias voltage | Meaning |
|---|---|
| 8 to 14 V | healthy |
| near 0 V | short circuit in the cable |
| near 24 V | cable broken |

The recorder removes the bias with a capacitor. The current also sets how long the cable may be: it has to charge the capacitance $C$ of the cable fast enough.

$$ f_{max}\approx\frac{I-1\,\mathrm{mA}}{2\pi\,C\,U_{peak}} $$

> **Worked example.** 100 m of cable with 100 pF per metre: 10 nF. 4 mA, signal peaks of 5 V: $f_{max}=0.003/(2\pi\cdot10^{-8}\cdot5)=9.5$ kHz.

## Charge amplifier

For hot places the crystal has no electronics inside. The amplifier outside collects its charge on a capacitor: $U=-Q/C_f$. The length of the cable then does not change the value, but a moving cable makes charge of its own. Fix it.

## 4 to 20 mA

Slow quantities travel as a current, because a current is the same at both ends of a long cable. 4 mA is zero, 20 mA is full scale. Anything below 3.6 mA means: broken.

$$ x=\frac{I-4}{16}\,(x_{max}-x_{min})+x_{min} $$

## Two inputs against one disturbance

A **differential amplifier** takes the difference of two lines. Mains hum lies on both and cancels. How well is told by the common mode rejection, for example 100 dB: 1 V of hum becomes 10 µV.

## Filter before the converter

Everything above half the sampling rate must go before the numbers are taken. Afterwards it is too late. See [from voltage to numbers](#measure-acquisition).

## Six rules for cables

1. Shield connected at one end only, or you build a loop that catches 50 Hz.
2. Sensor cables cross motor cables at a right angle, never side by side.
3. Twist the pairs.
4. Fix the cable close to the sensor.
5. Leave a drip loop below the plug.
6. Give each cable the same name at both ends.
