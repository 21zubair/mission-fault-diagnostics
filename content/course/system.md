# 36. The whole system

Sensor, network and clever program are not yet a system. It works only when the circle closes: from the machine to a decision, and from the repair back to the program.

[lab:concept kind=course-system]

## Six blocks

The standard ISO 13374 describes condition monitoring as six blocks. Each one takes the result of the one before. You know them all by now:

| Block | Its question | Chapter |
|---|---|---|
| 1. Data acquisition | what are the numbers, and when? | 6 |
| 2. Data manipulation | filters, spectra, features | 7 to 10 |
| 3. State detection | normal or not? | 23 |
| 4. Health assessment | which fault, how bad? | 11 to 22, 24 to 28 |
| 5. Prognostic assessment | how long still? | 29 to 33 |
| 6. Advisory generation | what should be done, and when? | 34 |

## Where to calculate?

**At the machine (edge):** the answer is fast, the network stays free, and it works without internet. **In the cloud:** there is room for large models and for comparing many machines. Most systems do both: features at the machine, comparison in the cloud.

**Federated learning** lets several plants learn together while the raw data stay at home. Only the changes of the model travel.

## Worked example: how much data?

[lab:solved kind=course-system]

## The digital twin

A model of the one real machine, corrected by its sensors every day. With it you can ask "what if we run at 80%?" before you do it. It is the idea of chapter [32](#course-update) for a whole machine.

## Why projects fail

- Nobody defined which decision should become better.
- The model saw only healthy data, and no fault was ever checked.
- Speed and load were not stored with the vibration.
- The mechanics were not asked. They often know the answer.
- After a year a sensor fell off, and nobody noticed.

## A plan for the first year

1. Choose **five** machines, not five hundred. Those whose failure hurts most.
2. Measure by hand once a week for three months. Learn what is normal.
3. Install sensors where the hand measurements showed something.
4. Begin with RMS, kurtosis and envelope. Add learning when labels exist.
5. After each repair: open, photograph, write down, correct the limits.

## What research works on

[lab:newest kind=system]

## Check yourself

[lab:ask kind=course-system]

Go deeper: [digital twins](#ai-twin), [federated learning](#learning-federated), [remote diagnosis](#remote-chain).
