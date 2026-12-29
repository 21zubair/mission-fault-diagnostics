# Parameter studies

Every method has settings. This part shows what each one does, which values are usual, and how the result changes when you turn it. The numbers were calculated for this website on public recordings.

[lab:knobs]

## The studies

| Stage | Question | Page |
|---|---|---|
| Recording | How fast and how long must I record? | [Recording](#params-acquisition) |
| Preparation | Which band shows the fault? | [Preparation](#params-clean) |
| Features | Which feature holds in noise and in short windows? | [Features](#params-features) |
| Selection | How many features, and chosen how? | [Selection](#params-selection) |
| Models | How should SVM, trees and others be set? | [Classical models](#params-models) |
| Networks | What do learning rate, filter width and depth do? | [Networks](#params-networks) |
| Remaining life | How far back should the model look? | [Remaining life](#params-prognosis) |
| Your own study | How is it done fairly? | [Do it yourself](#params-design) |

## How we calculated

- **Recordings.** 20 public bearing recordings of 2 seconds (MFPT): 3 healthy, 10 with a damaged outer race, 7 with a damaged inner race. For the remaining life: 100 simulated engines (NASA C-MAPSS).
- **Fair test.** Whole recordings, or whole engines, are kept apart. No window of a test recording is ever seen in the training.
- **Added noise.** Clean recordings are too easy, so white noise was added where the page says so. "5 dB below" means that the noise is about three times as strong as the signal in energy.
- **The code** is in the folder [tools/params](https://github.com/21zubair/mission-fault-diagnostics/tree/main/tools/params). Everybody can repeat it.

> **What these numbers cannot do.** Three healthy recordings of one bearing type are few. Take the direction of an effect from here, not the exact value, and repeat the study on your own machine.
