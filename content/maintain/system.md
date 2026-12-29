# 10. The whole system

Sensor, network and clever program are not yet a system. It works only when the circle closes: from the machine to a decision, and from the repair back to the program.

[lab:concept kind=maintain-system]

## Six layers

ISO 13374 describes condition monitoring as six blocks. Each one takes the result of the one before:

1. **Data acquisition:** the numbers and their time.
2. **Data manipulation:** filters, spectra, features.
3. **State detection:** normal or not?
4. **Health assessment:** which fault, how bad?
5. **Prognostic assessment:** how long still?
6. **Advisory generation:** what should be done, and when?

You know all six now: they were chapters 4 to 9.

## Where to calculate?

**At the machine (edge)** the answer is fast, the network stays free, and it works without internet. **In the cloud** there is room for large models and for comparing many machines. Most systems do both. **Federated learning** lets several plants learn together while the raw data stay at home.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-system]

## Why projects fail

- Nobody defined which decision should become better.
- The model saw only healthy data, and no fault was ever checked.
- Speed and load were not stored with the vibration.
- The mechanics were not asked.
- After a year a sensor fell off, and nobody noticed.

A **digital twin** is the last step: a model of the one real machine, corrected by its sensors every day. With it you can ask "what if we run at 80 percent?" before you do it.

## Check yourself

[lab:ask kind=maintain-system]

Go deeper: [digital twins](#ai-twin), [federated learning](#learning-federated), [remote diagnosis](#remote-chain). Then try the [mission game](mission/): you are the planner.
