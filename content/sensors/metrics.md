# The words of a data sheet

Two sensors, one price, twenty numbers. This page explains each number with a picture and an equation. Choose a word and pull the slider.

[lab:metric]

## Metrics for a value that stands still

| Metric | Meaning | Equation | Good for an accelerometer |
|---|---|---|---|
| Range | Largest value that is still shown correctly | $\pm x_{max}$ | ±50 g |
| Sensitivity | Output for one unit | $S=\Delta U/\Delta x$ | 100 mV/g |
| Offset | Output without input | $U_0=U(x=0)$ | none, constant part is blocked |
| Linearity | Largest distance from the straight line, as a share of the range | $\max\lvert U-U_{line}\rvert/U_{range}$ | 1 % |
| Hysteresis | Difference between way up and way down | $\max\lvert U_{up}-U_{down}\rvert/U_{range}$ | below 1 % |
| Resolution | Smallest step that you can see | $\Delta x_{min}$ | 0.0005 g |
| Accuracy | Distance of the mean from the truth | $\lvert\bar x-x_{true}\rvert$ | ±5 % |
| Precision | Scatter of repeated readings | $s=\sqrt{\tfrac{1}{n-1}\sum(x_i-\bar x)^2}$ | 0.5 % |
| Drift | Slow movement of the zero with time or heat | $\Delta U_0/\Delta T$ | 0.05 % per °C |
| Cross sensitivity | Answer to movement from the side | $S_\perp/S$ | below 5 % |

## Metrics for a value that moves

| Metric | Meaning | Equation |
|---|---|---|
| Frequency range | Where the sensitivity stays within 5 % (or 3 dB) | $\lvert H(f)-1\rvert\le0.05$ |
| Resonance | Where the sensor itself rings | $f_0=\tfrac1{2\pi}\sqrt{k/m}$ |
| Time constant | Time to 63 % of a step | $\tau$ |
| Noise density | Noise in each hertz of bandwidth | $x_{noise}=n\sqrt{B}$ |
| Signal to noise | How far the signal stands above the noise | $20\log_{10}(x_{rms}/n_{rms})$ dB |
| Dynamic range | Largest against smallest value | $20\log_{10}(x_{max}/x_{min})$ dB |

How a sensor follows fast changes has [its own page](#sensors-response).

> **Worked example.** A MEMS sensor has a noise of 100 µg per √Hz. You record up to 2,000 Hz. The noise is $100\cdot\sqrt{2000}=4{,}470$ µg, or 4.5 mg. An early bearing fault makes hits of about 50 mg. $20\log_{10}(50/4.5)=21$ dB: enough. At 10 mg it would be 7 dB: too little.

## Accurate or precise?

Averaging $n$ readings makes the scatter smaller, but never the wrong centre:

$$ s_{\bar x}=\frac{s}{\sqrt n},\qquad u=\sqrt{s_{\bar x}^2+u_{cal}^2} $$

For fault diagnosis precision is often more important. You compare the machine with itself, so a constant error of 5 % cancels. For [limits from a standard](#course-alarm) you need accuracy.

## Read a data sheet in one minute

1. **Range:** at least three times the largest value that you expect. Damaged gears hit hard.
2. **Frequencies:** up to the highest line you look for, and three times more for the [envelope](#signals-envelope).
3. **Noise:** at least ten times below the smallest value you must see.
4. **Temperature:** the hottest place, not the average.
5. **Weight and size:** below a tenth of the part.
6. **Output:** does it fit your recorder?

> A sensor with the largest range is not the best one. Its noise is larger too.
