# Multivariate datasets

Several channels of the same kind that run on one clock: two accelerometers on a bearing, eight on a gearbox, 21 sensors of an engine.

[lab:dkind kind=multivariate+sets]

## What is special

- **The link between the channels is information.** A crack changes not only one signal but how two move together.
- **The place of a fault** can be found: which sensor feels it first and strongest?
- **Neighbours repeat each other.** Twenty channels are not twenty independent measurements.

## Three ways to use them

| Way | What it does | Try it |
|---|---|---|
| Watch the pattern | learn how healthy channels belong together, ring when it breaks | [T² and SPE](#multi-monitoring) |
| Features over all channels | one number for the joint behaviour | [multivariate features](#features-multivariate) |
| Graph of the channels | each sensor is a point, lines are links | [graph networks](#graphs-build) |

## Check first

1. Do all channels have the same clock and the same length?
2. Which channel is which, and where does it sit?
3. Scale each channel for itself, with the training part.
4. Always report the best **single** channel beside the joint result.

Papers: [multivariate methods](#research-multivariate). Four words that are often mixed up: [the table](#datasets-fusion).
