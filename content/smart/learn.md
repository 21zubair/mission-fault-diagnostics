# Learning from each repair

The most valuable minute comes when the old bearing lies on the table. Was the computer right? Without this answer no system becomes better.

[lab:fig kind=smart-learn]

## The feedback form: five questions

1. Was there a fault? yes / no
2. Was it the named part? yes / no, it was …
3. How large? mm, photo
4. What was the cause?
5. Could it have waited, or was it nearly too late?

It must take less than two minutes, or nobody fills it in.

## Count

| Number | Equation | Good to know |
|---|---|---|
| Right alarms | $TP/(TP+FP)$ | below 50 % people stop looking |
| Found faults | $TP/(TP+FN)$ | what was missed counts double |
| Warning time | failure date minus alarm date | must be longer than the supply time |
| Mean time between failures | $MTBF=\frac{\text{running time}}{\text{failures}}$ | goes up if causes are removed |
| Mean time to repair | $MTTR$ | goes down if parts are ready |
| Availability | $\frac{MTBF}{MTBF+MTTR}$ | |
| Planned work | planned hours / all hours | above 80 % in good plants |
| Overall effectiveness | $OEE=A\cdot L\cdot Q$ | availability, performance, quality |

> **Worked example.** Before: MTBF 900 h, MTTR 20 h: availability 97.8 %. After: 1,500 h and 6 h: 99.6 %. That is 156 hours more per year. OEE: $0.996\cdot0.92\cdot0.98=0.90$.

## Trust as a number

Begin with a belief and let each case move it. After $a$ hits and $b$ misses the expected hit rate is $a/(a+b)$, and the next case changes it a little:

$$ \hat p=\frac{a+k}{a+b+n} $$

8 of 10, then a hit: 9 of 11, 82 %. The 90 % interval is still wide, about 60 to 95 %. Ten cases prove little.

## Models get old

New sensor, new product, new season: the data move away from the training. Watch it:

$$ PSI=\sum_i(q_i-p_i)\ln\frac{q_i}{p_i} $$

$p_i$ is the share of the training values in bin $i$, $q_i$ the share today. Below 0.1: calm. Above 0.2: look. Then:

1. Is it the sensor? Repair it.
2. Is it a new way of running? Add healthy data from it.
3. Is it a new fault? Good that you looked.
4. Train again, **test on old and new cases**, then change over. Keep the old model for a month beside it.

## Remove the cause

A forecast that is right for the third time at the same pump is not a success. Ask "why?" five times: The bearing failed. Why? Overload. Why? Misaligned. Why? The feet moved. Why? The base is cracked. Why? It was cast too thin. Repair the base.
