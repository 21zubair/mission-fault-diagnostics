# Calibration

A sensor on a shelf ages. One that has fallen on the floor may be wrong by 20 %, and nobody sees it. Calibration compares the sensor with something known. Do it here:

[lab:calib]

## The fit

Give the sensor $n$ known values $x_i$, read $y_i$, and draw the best line $y=S\,x+b$:

$$ S=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad b=\bar y-S\bar x,\qquad s=\sqrt{\frac{\sum(y_i-Sx_i-b)^2}{n-2}} $$

The uncertainty of the slope is $u_S=s/\sqrt{\sum(x_i-\bar x)^2}$. More points, and points far apart, make it smaller. Then turn the equation round to use the sensor: $x=(y-b)/S$.

**Look at the rest.** If the distances from the line scatter without a pattern, the line is right. If they form an arch, the sensor bends.

## The chain of comparisons

Your sensor is compared with a reference in a laboratory, the reference with a better one, and so on up to the national institute, which measures with light. Each step adds its uncertainty:

$$ u=\sqrt{u_1^2+u_2^2+\dots+u_n^2},\qquad U=2u\;\text{ (covers about 95 \%)} $$

> **Worked example.** National standard 0.5 %, laboratory 1 %, your shaker 2 %, scatter 1 %. Together $\sqrt{0.25+1+4+1}=2.5$ %, stated as ±5 % with $k=2$. A better laboratory would hardly help. A better shaker would.

## Three ways for vibration

| Way | How | Uncertainty |
|---|---|---|
| Back to back | Sensor and reference on one shaker | 1 to 3 % |
| Hand calibrator | 1 g at 159.2 Hz | 3 to 5 % |
| Turn over | +1 g and −1 g by gravity, only for sensors that measure 0 Hz | 1 % |

At 159.2 Hz, $2\pi f=1000$. So 10 m/s² is also 10 mm/s and 10 µm: three units with one number.

## Quick checks in the plant

- **Vibration:** hold the hand calibrator to it.
- **Temperature:** ice water, 0 °C.
- **Microphone:** calibrator with 94 dB.
- **Current:** wind the wire ten times through the clamp, ten times the reading.
- **Any sensor:** change it with its neighbour. If the fault moves with the sensor, the sensor is broken.

## How often?

Once a year for limits and contracts, and after every fall. For comparing a machine with itself, a quick check at each round is more useful than a certificate from last year. Write the date and the new sensitivity into the data, not only on the sensor.

## Is it the machine or the sensor?

| In the data | Probably |
|---|---|
| Exactly the same value for hours | frozen, cable broken |
| Jump, then constant | loose, or fallen off |
| Large line at 50 or 60 Hz and its multiples | mains, shield |
| Very large slow waves | temperature shock, loose plug |
| Tops cut flat | outside the range |
| Only this one of eight sensors has changed | the sensor |

[Which signal is wrong?](#tools-checker) tests your own file for these.
