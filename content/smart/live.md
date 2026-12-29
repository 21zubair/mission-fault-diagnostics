# The pipeline live

One bearing, 180 days, one measurement every second day. On day 70 a small spall begins to grow. Move the day and look at each step. All values are calculated here from simulated signals.

[lab:mline]

## Try this

1. Day 90 to 130, step 3. Which feature leaves the healthy range first?
2. Noise "Much". How many days later does the alarm come?
3. Day 110 and day 150, step 5. How does the interval change?
4. Step 6: raise the cost of a failure from 2 to 20. The best day moves forward.
5. Spare part 40 days, day 150. What does the computer say?

## What is calculated

| Step | Exactly |
|---|---|
| 1 Signal | 8,192 values at 12,000 Hz: hits at the fault rate that ring at 3,400 Hz, shaft lines, noise |
| 2 Envelope spectrum | band-pass 2.2 to 4.8 kHz, Hilbert transform, FFT |
| 3 Features | RMS, kurtosis, mean height of the first two fault lines, each as distance from the first 42 days |
| Alarm | logarithm of the line above $\mu_0+4\sigma_0$ in three of five measurements |
| 4 Which fault | heights at the three fault rates, turned into probabilities by a softmax with a class "none of these" |
| 5 Forecast | straight line through the logarithm of the last 20 values since the alarm, extended to the end level |
| 6 Decision | $K(t)=c_p+(c_f-c_p)F(t)+v\cdot\max(0,RUL-t)$, with 25 per day of thrown away life |

The damage grows by 2.8 % per day, and the load makes it scatter by 12 %. The end level is the height of the line at a damage of size 3. Real bearings are less polite: they can pause for weeks and then jump. That is why step 5 is repeated with every new measurement.

> The 80 % interval covers the scatter of the points and of the line. It does not cover that the law of growth itself may change.
