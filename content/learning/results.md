# Result figures

These are the figures reviewers expect in a fault diagnosis paper. Each one is computed live here, so you can see what makes it trustworthy and what makes it misleading.

## 1. Time, frequency, and both together

Every part in [the atlas](#world-all) and every fault in [3D anatomy](#anatomy-bearing) shows these three graphs.

| Graph | Shows best | Misses |
|---|---|---|
| Time signal | knocks, bursts, clipping | which part it is |
| Spectrum | which frequency, so which part | when it happened |
| Envelope spectrum | repeated impacts of bearings | steady tones |
| Time-frequency map | changes in speed, load or strength | fine frequency detail |

Show healthy and faulty with the **same axes**. Give units, sampling rate and window length in the caption.

## 2. Training curves

Watch a network learn. Start with few windows and many hidden units, and it will learn the training set by heart.

[lab:training]

## 3. Feature maps

A map of the features in two dimensions shows whether the classes separate. t-SNE looks impressive, so it needs care.

[lab:embed]

Draw the map from **test** samples, colour by true class, and state the perplexity and the seed. A pretty t-SNE map is an illustration, not evidence.

## 4. Comparison with other methods

The most important figure. It shows how each method holds up when conditions get harder, with the spread over several runs.

[lab:compare]

## Checklist for every figure

- The axes start where they should. A bar chart starts at zero.
- Colours keep their meaning through the whole paper, and shapes repeat the message for colour-blind readers.
- The caption says what was tested, how many samples, and how many runs.
- Text is at least 8 points at the printed size, and lines are vectors (PDF or SVG).
- The numbers in the text, table and figure are the same.
