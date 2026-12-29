# State of the art

Where the field stands at the end of 2026, what is still open, and where to begin reading. This is our reading of the papers in the library, not a formal survey.

[lab:fig kind=research-frontiers]

## Seven directions

| Direction | What is new | What is still open |
|---|---|---|
| [Foundation models](#learning-foundation-models) | pretraining over many public sets, simulated fault signals | small and one-sided data, fair tests |
| [Language models and agents](#learning-foundation-models) | agents that call signal tools, rule checks, written reports | invented explanations, real added value over rules |
| [Generalisation to unseen conditions](#learning-transfer) | open-set and universal settings, purified features | results often vanish on new physical units |
| [Honest evaluation](#learning-evaluation) | splits by bearing, leakage-safe benchmarks | most older results were never repeated this way |
| Physics inside learning | learnable filters, envelope layers, digital twins | systematic comparison with plain signal processing |
| [Federated learning](#learning-federated) | clients that differ in memory, data and presence | few tests with really different machines |
| [New sensing](#sensing-map) | sound, laser, [radar](#radar-vibration), video, phones, drive signals | far less public data than for vibration |

## New features today

New variants still appear every month: entropies, fractal measures, cyclostationary indicators, learned and graph-based features, for one channel and for many. Reviewers can fairly ask harder questions. Is the gain larger than the scatter between bearings? Does it hold with the same number of features? What does it cost per window? What does the number mean physically? A paper that answers these stands out more than one more variant.

## Under-explored topics

- Slow bearings: pitch, yaw and main bearings of wind turbines.
- Two faults at once, with labels that allow for it.
- Knowing when the model does not know, with calibrated uncertainty.
- Planetary gearboxes run to failure. New public data arrived in December 2026.
- Joining vibration with sound or motor current when one of them is missing.
- Methods that work on a small battery-powered sensor.

Each of them, and 26 more, explained one by one with what is missing and how to begin: [research gaps](#research-gaps). What the steps before have reached: [progress of the methods](#research-progress).

> **Turning a direction into a paper.** Write one sentence: "It is not known whether … because …". If you cannot finish it, read three more papers.
