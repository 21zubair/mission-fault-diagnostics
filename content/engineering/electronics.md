# Electronics

Between the sensor and the number stands a small chain of electronics. If it is wrong, no algorithm can repair the data.

[lab:eng kind=rc]

## The chain and its parts

| Stage | Part | What to watch |
|---|---|---|
| Supply | current source of 2 to 20 mA for IEPE sensors | is the bias voltage in the middle? |
| Gain | operational amplifier | clipping, drift |
| Filter | R, C, or a chip | steep enough before the converter |
| Converter | successive approximation or sigma-delta | bits, speed, same moment for all channels |
| Processor | microcontroller, DSP, FPGA | memory, time for each block |
| Link | cable bus or radio | lost packets, clocks that drift |

## Four formulas

$$ f_c=\frac1{2\pi RC},\quad G=1+\frac{R_2}{R_1},\quad q=\frac{U_{range}}{2^{bits}},\quad u_n=\sqrt{4k_BTR\,\Delta f} $$

> **Solved example.** Resistor 10 kΩ, capacitor 22 nF: $f_c=1/(2\pi\cdot10^4\cdot22\cdot10^{-9})=723$ Hz.

> **Solved example.** Noise of a 100 kΩ resistor at 300 K in a band of 10 kHz: $\sqrt{4\cdot1.38\cdot10^{-23}\cdot300\cdot10^5\cdot10^4}=4.1$ µV. A sensor signal of 10 µV would nearly drown in it.

## Digital electronics in a sensor

| Chip | Strong side | In diagnosis |
|---|---|---|
| Microcontroller | cheap, sleeps for years | RMS, peaks, small networks |
| DSP | quick filters | envelope, order tracking |
| FPGA | everything at the same time | many channels, blade tip timing |
| GPU | learning | training, digital twins |

> **Solved example.** One channel, 25,600 samples per second, 24 bits: 77 kB per second, 6.6 GB per day. By radio this empties a battery at once. A sensor that sends ten features every ten minutes sends 144 · 10 · 4 = 5.8 kB per day: a million times less.

## When electronics fail

| Sign in the data | Likely cause |
|---|---|
| constant value | broken cable, dead channel |
| flat tops | gain too high |
| 50 Hz and its multiples | bad shield, ground loop |
| slow wave without a machine reason | heat changes the sensor, wrong bias |
| single huge peaks | loose plug |
| two channels exactly alike | cable crosstalk or a mistake in the software |

More: [data acquisition](#measure-acquisition), [solve it yourself](#measure-exercises).
