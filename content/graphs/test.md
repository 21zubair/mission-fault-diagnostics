# Does the graph help?

Papers on graph networks often report that they win. Here is a test you can repeat, and in it the graph **loses**.

[lab:graphtest]

## The task

A small drone with four arms flies 28 times, each time with other damaged propellers. Every arm carries one sensor unit. From two seconds of flight, name every damaged propeller. The recordings are the public [PADRE data](https://github.com/AeroLabPUT/UAV_measurement_data) ([Puchalski et al. 2024](https://doi.org/10.1007/s10846-024-02101-7)).

Each arm is a node, with the energy in 9 frequency bands of its 6 signals. All six networks have two layers, get the same training and are tested on a **whole flight they have never seen**. Only the connections change.

## What came out

- **Each arm alone is best:** about 88% for one propeller.
- **Every graph is worse,** by about 5 points, whichever way it is built.
- **Neighbours from a wrong moment do no harm.** They are useless, so the network learns to ignore them.
- One plain network that sees all sensors at once is worst.

## Why does it lose?

The likely reason: the sensor on an arm already hears its own propeller well. Its neighbours add little about this arm, but they reveal **which flight it is**. With only 27 training flights the network can remember the combinations instead of the damage. In a new flight this memory is wrong. The same happens with bearings when windows of one recording are in training and test.

## When a graph can win

- The faulty part has **no sensor of its own**, so its neighbours must tell.
- Sensors fail or are missing.
- There are many machines and many combinations of faults to learn from.

## What this test does not show

One drone, one set of propellers, small networks, and the same settings for all of them. It does not prove that graphs are bad. It shows why **"each sensor alone"** and **"wrong neighbours"** belong in every paper about graphs. Some flights with one lightly damaged propeller are missed by all six networks.

The complete test is one file: [`tools/graph_test.py`](https://github.com/21zubair/mission-fault-diagnostics/blob/main/tools/graph_test.py). The recordings have no open licence, so this website stores only the results.
