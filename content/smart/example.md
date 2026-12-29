# One case by hand

From volt to money with a pocket calculator. Cooling water pump, 1,480 rpm, bearing with 8 balls of 17.46 mm on a circle of 72.5 mm. The case is invented, the arithmetic is real.

[lab:fig kind=smart-example]

## 1. Which frequencies do we look for?

$f_r=1480/60=24.67$ Hz, $d/D=0.2408$.

- Outer ring: $4\cdot24.67\cdot(1-0.2408)=74.9$ Hz
- Inner ring: $4\cdot24.67\cdot(1+0.2408)=122.4$ Hz
- Ball, twice per turn: $\frac{1}{0.2408}\cdot24.67\cdot(1-0.2408^2)=96.5$ Hz
- Cage: $12.33\cdot(1-0.2408)=9.4$ Hz

## 2. How do we record?

Ringing up to 10 kHz: $f_s=2.56\cdot10{,}000=25{,}600$ Hz. To separate 74.9 from $3f_r=74.0$ Hz we need better than 0.9 Hz. With a Hann window $T=2/0.4=5$ s. That is 128,000 values.

**This is a trap that many miss:** with only one second the bearing line and three times the speed are one hill.

## 3. From volt to g

The largest value in the file is 0.19 V, sensor 100 mV/g: 1.9 g. RMS 31 mV: 0.31 g. Range ±50 g: far from the limit, nothing is cut off.

## 4. Is the machine different from before?

Height of the line at 74.9 Hz in the envelope spectrum, first 30 days: mean 0.0042 g, scatter 0.0008 g. Limit $0.0042+4\cdot0.0008=0.0074$ g. Today 0.021 g.

$$ z=\frac{0.021-0.0042}{0.0008}=21 $$

Five values in a row above the limit. Alarm.

## 5. Which fault?

Lines at 74.9, 149.8 and 224.7 Hz, none at 122.4 Hz, no sidebands. They fit the calculated outer ring exactly. $3f_r$ would be 74.0 Hz, 1.2 % away: with a resolution of 0.4 Hz this is excluded. With Bayes 94 % outer ring ([calculation](#smart-diagnose)).

## 6. How bad?

Three bearings of this kind were changed earlier at 0.12 g, with spalls of 15 to 25 mm. $D=(0.021-0.0042)/(0.12-0.0042)=0.15$.

## 7. How long?

Slope of the logarithm in the last weeks: 0.058 per day.

$$ RUL=\frac{\ln(0.12/0.021)}{0.058}=\frac{1.743}{0.058}=30\text{ days} $$

Doubt from the scatter: $\sigma=6$ days. 80 % interval: $30\pm7.7$, from 22 to 38 days.

## 8. What do we do?

The part needs 12 days, the next stop is in 18 days.

$$ F(18)=\Phi\left(\frac{18-30}6\right)=\Phi(-2)=2.3\,\% $$

Expected cost $2{,}500+0.023\cdot9{,}500=2{,}720$. Now it would be 4,300. We order the bearing today and change it at the stop. Until then we measure every hour instead of four times a day. If the slope doubles, we stop earlier.

## 9. What did we find?

A spall of 4 mm in the outer ring. Coupling out of line by 0.4 mm. After the change the line has 0.0040 g, below $0.0042+2\cdot0.0008=0.0058$ g. Passed.

## 10. What did we learn?

- The alarm was right: 9 of 11.
- 4 mm of spall and 0.021 g belong together. This point goes into the table for the next forecast.
- The alignment of the other nine pumps is checked. Two are bad. **This is worth more than the bearing.**
- Saved: a failure of 12,000 for 2,500.

Now with moving pictures: [the pipeline live](#smart-live). With other numbers: [exercises](#smart-exercises).
