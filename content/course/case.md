# 37. A case from start to end

Everything comes together: one bearing, eighteen weeks, from a quiet machine to the old ring on the table. Afterwards you are in charge yourself.

[lab:concept kind=course-case]

## The diary

The numbers of this case are made up, in the way in which such faults usually go.

**Week 1 to 9. Learn what is normal.** RMS $1.10\pm0.07$ mm/s, kurtosis $3.0\pm0.2$. Limits: 1.31 mm/s and 3.6. *Chapters [6](#course-measure), [9](#course-features), [23](#course-alarm).*

**Week 10. Something is wrong.** The kurtosis reads 4.4, then 5.8, then 6.1. The RMS has not moved. Three in a row: yellow. Nobody hears anything yet.

**Week 11. What is it?** A record of 10 s at 25.6 kHz. The normal spectrum looks as always. The housing rings at 3.5 kHz, so we filter from 3.1 to 3.9 kHz and take the envelope. Lines at 87.9, 175.8 and 263.7 Hz. The outer ring should give 87.8. No sidebands, as it must be for a ring that stands still. *Chapters [8](#course-envelope), [15](#course-bearing).*

**Is it true?** Only two motors in a hundred have a bearing fault at a given moment. A single test would leave doubt, chapter [24](#course-truth). But three signs that do not depend on each other agree: the kurtosis, the address and the missing sidebands. We write "very probable".

**Week 12. The part.** A new 6205 is ordered the same day. It costs little, and it takes two weeks.

**Week 15. How long still?** The RMS begins to rise: 1.35, 1.44, 1.58. Above the healthy level this is 0.25, 0.34, 0.48: it doubles in about two weeks. To the limit of 7.1 mm/s, 6 above healthy, it needs $\log_2(6/0.48)\cdot2.1=7.7$ weeks. With the scatter we say **5 to 9 weeks**. *Chapters [31](#course-rul), [32](#course-update).*

**The decision.** The plant stands still in three weeks, on a Sunday. The chance of a failure before that is a few percent, below the turning point of 9% from chapter [34](#course-decide). We wait, and measure twice a week.

**Week 18. Repair.** Bearing warmed to 100 °C, right grease, clean place. First hour: RMS 1.05, kurtosis 3.0. *Chapter [35](#course-repair).*

**On the table.** A pit of four millimetres in the load zone of the outer ring, and grooves like a washboard beside it. The diagnosis was right, but it was not complete: **current** has flowed through the bearing. The motor gets a grounding brush. Without the look at the old ring, the new bearing would have died in the same way.

## What was it worth?

[lab:solved kind=course-case]

## Now you are in charge

One year, one machine, one reading a week. Nobody tells you whether a fault will come. Try to stay below 10 k€.

[lab:year]

> **Tips.** Look at the kurtosis first. Measure in detail when it has been high three times. Show the forecast only when the RMS rises. And do not repair a healthy machine because you are nervous.

## Check yourself

[lab:ask kind=course-case]

Go deeper: [real failures with their reports](#world-cases), [the mission game](mission/), [your own data in the workbench](#tools-workbench).
