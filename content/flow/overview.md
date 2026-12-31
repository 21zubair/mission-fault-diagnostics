# Walk the pipeline

From the raw signal to the repair in eight steps. Choose an example first: gear pair, rotor, electric motor, pump, wind turbine rotor, belt drive, piston engine or ball bearing, each with three faults of its own. Then choose a step: it lights up, the others step back, and its kinds appear. Choose a kind to see what it is good for and what is new in it. Every picture and every number moves with the machine that you set.

[lab:pipewalk]

## Three things to try

1. **Find the twin.** Step 5: the program leaves out a good feature. Why? It says the same as another one.
2. **Make it fail.** Set a small damage and much noise. At which noise does step 6 give the wrong answer, and how sure is it then?
3. **Look for the rhythm.** Choose the gear pair and stay at step 3. A broken tooth knocks once in a turn. A wheel off centre presses once in a turn of the *large* wheel, so its line stands lower. Then take the bearing: the inner ring is hit more often than the outer one.
4. **See cleaning do harm.** Choose the pump with cavitation and go to step 2. The bursting bubbles look like errors of the recording, and the program cuts some of them away.

## The same steps, other machines

| Example | Signal | Look for | Special care |
|---|---|---|---|
| Gear pair | vibration | teeth × turns, and lines beside it | the healthy tone of the teeth is loud |
| Rotor | vibration | one, two and half times the speed | needs no trick, only a clean spectrum |
| Electric motor | current | beats around the supply frequency | long windows, because the beat is slow |
| Pump | vibration | vanes × turns, hiss, slow surge | cavitation is noise with a rhythm |
| Wind turbine rotor | slow vibration | one and two per turn | one window lasts half a minute |
| Belt drive | vibration | rhythm of the belt, below the shaft speed | belt and shaft turn at different speeds |
| Piston engine | vibration | half a turn: one cycle takes two turns | every healthy stroke is already a knock |
| Ball bearing | vibration | rhythm of the balls in the outline | hidden in high tones, so use the envelope |

> **What is real here?** The machines, their noise and the false spikes are simulated in a simple way: the rates are right, the heights are chosen for teaching. The cleaning, the spectra, the features, the selection and the answers are calculated from that signal while you watch. A simulated machine is much more regular than a real one, so the answers here are better than in a plant.

## The same with a real recording

The next picture uses real vibration from a test rig, window by window.

[lab:pipeline]

## The first five steps in words

| Step | Question | Typical result here | Page |
|---|---|---|---|
| 1 Acquire | What do I record, how fast, how long? | 24 414 samples per second | [Acquisition](#flow-acquire) |
| 2 Clean | What in this signal is not the machine? | Offset, hum and spikes removed | [Preprocessing](#flow-clean) |
| 3 Extract | Which numbers describe the condition? | 29 features per window | [Extraction](#flow-extract) |
| 4 Select | Which of them are needed? | 3 to 6 features | [Selection](#flow-select) |
| 5 Decide | Healthy or not, and what is damaged? | A class with a probability | [Pattern recognition](#learning-pattern) |

## How much is thrown away

One window has 4096 numbers and leaves the pipeline as four.

> **Worked example.** One hour at 24 414 Hz has $24\,414\cdot3600=87.9$ million samples, or 176 MB with 16 bits. Windows of 4096 samples with 50 % overlap give $87.9\cdot10^6/2048\approx42\,900$ rows. With four features of 4 bytes this is 0.69 MB: 256 times less. This is why small sensors send features instead of signals.

## The order matters

- **Clean before you cut**, or every window starts and ends with a filter error.
- **Split before you select.** Choosing features with the test data is the most frequent way to a result that is too good. [Honest evaluation](#learning-evaluation) shows how large the error is.
- **Look before you calculate.** Plot ten windows of every recording first.

## Try it

```python
import numpy as np
from mission import recording, feature_table

X, y, info = feature_table()
print(X.shape, "windows and features")
x, fs = recording("o1")
print(len(x), "samples became", X.shape[1], "numbers per window")
```

## Limits

The real recordings come from one test rig at one speed, with damage made on purpose. The pipeline is general, the best settings are not.
