# Challenges

Two kinds: contests in which you can take part, and problems that nobody has solved well.

## Contests

| Contest | Task | State |
|---|---|---|
| [HUMS 2027](https://www.dst.defence.gov.au/our-technologies/hums-2027-data-challenge) of the Australian defence research | find a fault early in data that are more than 20 years old and that known methods could not read convincingly | results can be sent from 1 December 2026 to 15 January 2027 |
| [PHM Society, North America](https://data.phmsociety.org/phm-north-america-2026-conference-data-challenge/) | 2026: life of parts with growing cracks | finished in August 2026; a new one usually starts in spring |
| [PHM Society, Europe](https://data.phmsociety.org/phm-europe-2026-conference-data-challenge/) | 2026: remaining life of a door drive | finished; data can still be downloaded |

Dates are from the official pages as we found them on 29 December 2026. Only those pages count. More contests, for all kinds of machines, are under [competitions](#live-compete), calls for papers under [research](#research-calls).

The teams of old contests have written down their ways, and the data stay open. Repeating an old contest is one of the best exercises: you know what is possible.

## Open problems

| Problem | Why it is hard | What would count as a success |
|---|---|---|
| **New machine, no faults known** | the model has learned the old machine | a test on a machine that nobody had seen, without labels |
| **Rare and unknown faults** | the network always chooses one of the names it knows | it says "unknown" at the right moment |
| **Two faults together** | one hides the other | both named, trained only on single faults |
| **Changing speed and load** | the change is larger than the fault | the same quality in all states |
| **Doubt** | networks are too sure of themselves | when it says 80 percent, it is right in 80 of 100 cases |
| **Reasons** | a coloured picture is no reason | an engineer finds the same cause with the explanation |
| **From simulation to reality** | a model leaves things out | trained on simulated data only, tested on a real machine |
| **Small computers** | the sensor has a coin cell | one year of work with one battery |

## Your own little challenge

1. Take one recording set from the [catalogue](#datasets-catalogue).
2. Lock one bearing or one machine away.
3. Try a simple method first and write its result down.
4. Only then try the network.
5. Open the locked data once. Publish that number, whatever it is.

## Look for a gap of your own

[32 research gaps](#research-gaps), each with why it matters, what is missing, how to begin and which data fit.
