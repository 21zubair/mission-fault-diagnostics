# 7. From the wave to the lines

The wave at the sensor looks like a scribble. The spectrum turns it into a short list: which frequencies are inside, and how strong. It is the most important tool of the whole course.

[lab:concept kind=course-spectrum]

## The idea

Every turning part adds its own regular wave. The sensor feels only the sum. Joseph Fourier's idea, two hundred years old, was to ask back: *how much of each frequency is in this sum?*

The answer is found by holding a test wave of frequency $f$ against the signal, multiplying point by point and adding up. If the test wave fits, all products are positive and the sum is large. If not, they cancel:

$$ X(f)=\sum_{i} x_i\,e^{-2\pi j f t_i} $$

The **FFT** is only a very fast way to do this for all frequencies at once.

[lab:winding]

## On our machine

| Line | Height when healthy | It is |
|---|---|---|
| 8.04 Hz | 0.4 mm/s | the fan, once per turn |
| 24.5 Hz | 0.45 mm/s | the motor, once per turn |
| 64.3 Hz | 0.2 mm/s | eight blades pass the frame |
| 100 Hz | 0.1 mm/s | the magnetic field of the motor |
| 514.5 Hz | 0.3 mm/s | the teeth |

A healthy machine is not silent. **These lines are its normal voice.** A fault is a line that grows, or a line that was not there before.

## Three things to know when you read a spectrum

- **Fineness.** The lines are $\Delta f=1/T$ apart. Two frequencies that are closer than about $2\Delta f$ melt into one.
- **Leakage.** A frequency between two lines spreads over its neighbours. A *window* (Hann) keeps this in check.
- **No time.** The spectrum says what is inside but not when. One hit in the middle of the record and a steady hum can look alike.

## Worked example

[lab:solved kind=course-spectrum]

## In Python

This is the tested function from our [code library](#code-start). It is short, because the idea is short.

[code:signals.py#spectrum]

## Common mistakes

- Comparing heights that were measured with different windows or lengths.
- Looking only at the highest line. Faults often begin with a small one.
- Searching for a bearing fault in the normal spectrum. It hides there, as the next chapter shows.

## What research works on

[lab:newest kind=spectrum]

## Check yourself

[lab:ask kind=course-spectrum]

Go deeper: [Fourier, with sliders](#signals-fourier), [time and frequency together](#signals-time-frequency).
