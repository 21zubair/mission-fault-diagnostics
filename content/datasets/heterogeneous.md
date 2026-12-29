# Heterogeneous data

Every laboratory uses its own sensors, rates, speeds and labels. Joining datasets is now a central problem, because large models need them all.

[lab:ratemap]

## Six ways in which datasets differ

| Difference | Example | What to do |
|---|---|---|
| Sampling rate | 5 against 200 kHz | filter, then resample to a common rate or to equal samples per turn |
| Speed and load | 100 against 30,000 rpm | [order domain](#signals-order-tracking), windows of equal turns |
| Sensor and unit | g, m/s², mm/s, volts | convert; otherwise scale by a healthy record |
| Signal type | vibration, sound, current, SCADA | one encoder per type, then fuse |
| Fault types and names | "OR", "outer", "B021" | one label table, several labels at once for compound faults |
| Fault origin | machined, natural, simulated | keep it as metadata and test across it |

## What the public sets contain

[view:makeup]

Most sets hold vibration with faults made on purpose, recorded in laboratories. Data from machines in service is rare. A model trained on all public data is therefore still a laboratory model.

## The window trap

A window of 1024 samples is a habit, not a rule. Compare what it means in two datasets:

[lab:window]

A better recipe is to decide on the number of shaft turns, for example 8, and the number of samples per turn, for example 256. Each window then holds 2048 points in every dataset, and position 256 always means one full turn.

## Joining different sensors

- **Early fusion**: stack channels at the input. Needs a common clock and rate.
- **Feature fusion**: extract features per sensor, then join them. The usual choice.
- **Decision fusion**: one model per sensor, then vote. Works even when a sensor is missing.

Vibration and SCADA differ by a factor of about ten million in rate. Join them at the level of features per ten minutes.

## A minimum record of facts

If you publish data, give at least: rate, unit, sensor type and place, speed, load, geometry, a number for **each physical unit**, how the fault was made and its size, the date of each record, and a licence.

## Sets in the catalogue

[lab:dkind kind=heterogeneous+sets]

Papers: [data that do not fit together](#research-heterogeneous). Four words that are often mixed up: [the table](#datasets-fusion).
