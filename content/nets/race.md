# Train them all

Eighteen networks, the same real recordings, the same test. Everything happens in your browser: choose a network, press Train, and watch the error fall.

[lab:nettrain]

## How the test works

- **Real bearings:** nine recordings of the MFPT rig, three for each state. Six recordings train, three test. No window of a test recording is seen before.
- **Simulated gearbox:** three sensors, so that the graph networks have real nodes. With one sensor they use eight frequency bands as nodes instead.
- All networks are small, with a few thousand weights, and get the same number of rounds.

## What to look for

1. **Training near 100 percent, test much lower?** The network has learned the recordings by heart. More data, fewer weights or [other splits](#learning-evaluation) help.
2. **Change the start value.** The differences between seeds are often as large as those between networks. A paper needs at least five seeds, with mean and spread.
3. **Compare with the simple one.** The first line of every table should be a classifier on good features.

Your own recordings: the [workbench](#tools-workbench) has the same networks.
