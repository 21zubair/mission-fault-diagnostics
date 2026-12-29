# 4. Measure: from the machine to numbers

No method can find what the measurement has lost. This chapter follows the signal from the bearing to the computer.

[lab:concept kind=maintain-measure]

## The chain

1. **Sensor.** For bearings and gears an accelerometer, for shafts in oil films a proximity probe, for motors also the current.
2. **Place.** Close to the bearing, on stiff metal, screwed or glued. Every joint on the way takes something away.
3. **Filter.** It removes everything above half the sampling rate.
4. **Converter.** It reads the voltage $f_s$ times a second with 16 or 24 bits.
5. **Record.** Long enough to separate the lines you need.

## The two rules that you must know by heart

$$ f_s \ge 2.56\,f_{max}\qquad\qquad \Delta f=\frac{1}{T} $$

The first says how **fast** you must read, the second how **long**. A sampling rate that is too low cannot be repaired. A record that is too short can be made again tomorrow.

How high is $f_{max}$? For unbalance and misalignment ten times the shaft speed is enough. For gears take three to four times the mesh frequency. For the first hits of a bearing go to 10 kHz and more, because they make the housing ring at its own high frequencies.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-measure]

## Write it down

A number without its story is worth little. Note the speed, the load, the sensor, its place and direction, the sampling rate and the time. Most open datasets that are hard to use lack one of these.

## Check yourself

[lab:ask kind=maintain-measure]

Go deeper: [measuring, eight pages with exercises](#measure-idea), [mounting](#measure-mounting), [sampling and Fourier](#signals-fourier).
