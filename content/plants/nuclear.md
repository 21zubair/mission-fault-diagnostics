# Nuclear

In this field diagnosis has a special rule: **an answer without a reason does not count.** A licensed person decides, and must be able to check every step.

[lab:plantfam kind=atom]

## A loose screw in the water

A lost part is carried along and knocks against the wall. Microphones on the outside hear it. The difference in arrival time tells the place.

$$ x=\frac{L+c\,\Delta t}{2} $$

[lab:knock]

This works in the same way for leaks in water pipes and for cracks that grow in a bridge.

## Heat that cannot be switched off

One hour after the stop the fuel still gives about one percent of its full power. For a large station this is more than 30 megawatts. Try the numbers in the [manual of the reactor](#manual-pwr). All diagnosis of pumps, valves and current supply has this reason: cooling must never end.

## Few faults, few data

| Problem | Way out |
|---|---|
| Real accidents are, happily, very rare | simulators, for example the open set [NPPAD](https://doi.org/10.1038/s41597-022-01879-1) |
| A simulator is not the station | test with the noise and drift of real sensors |
| Unknown faults | the model must be able to say "I do not know this" |
| Rules ask for proof | tests on known flaws, count both missed flaws and false calls |

The tubes of steam generators are examined with a coil that is pushed through each of them. Programs screen the signals, and people decide. How good this is has been [tested on mock-ups](https://www.nrc.gov/reading-rm/doc-collections/nuregs/contract/cr7217).

These pages stay at the level of a textbook on power stations.

## New papers

[lab:newplants kind=atom]

More: [new research of all families](#plants-new).
