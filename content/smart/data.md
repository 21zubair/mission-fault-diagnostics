# Data: from the sensor to the screen

Between sensor and decision the data pass six stations. Each can lose or spoil them.

[lab:fig kind=smart-data]

| Station | Task | Typical numbers |
|---|---|---|
| Sensor and recorder | sample, filter | 25,600 Hz, 24 bits |
| Edge computer at the machine | check, features, first alarm | 250 kB in, 200 bytes out |
| Network | carry | from 5 kbit/s by radio to 1 Gbit/s by cable |
| Store | keep features for ever, raw data by choice | 370 MB per point and year |
| Models | diagnose, forecast | once per hour or when an alarm comes |
| Screen and work order | tell a person what to do | one line and one picture |

## What to calculate where?

Send features always, raw data only when needed. Edge or cloud?

- **Edge:** quick, works without network, data stay in the plant.
- **Cloud:** many machines compared, large models, easy to update.
- **Both:** alarm at the edge, learning in the cloud. This is the usual answer.

## A recording without these is worth little

Machine, point and direction; date and time with time zone; speed; load; temperature; sampling rate; sensitivity and unit; sensor number; what was repaired last, and when.

## Six layers of a standard

ISO 13374 orders the work in six blocks. Every system has them, whatever it calls them:

1. **Data acquisition:** from sensor to number
2. **Data manipulation:** from number to feature
3. **State detection:** is it normal?
4. **Health assessment:** which fault, how bad?
5. **Prognostic assessment:** how long?
6. **Advisory generation:** what to do?

Other standards along the way: ISO 17359 (how to set up monitoring), ISO 13379 (diagnosis), ISO 13381 (prognosis), ISO 20816 (limits for vibration), ISO 14224 (names for failures), OPC UA and MQTT (how machines talk). Linked on the [resources page](#university-resources).

## Data quality in numbers

$$ Q=\text{complete}\times\text{correct}\times\text{on time} $$

> **Worked example.** 96 % of the recordings are there, 98 % of them pass the [checks](#tools-checker), 95 % arrive within the hour: $0.96\cdot0.98\cdot0.95=0.89$. One in nine is missing for the decision. Before you try a better model, repair this.

## Keep machine and office apart

The monitoring system reads. It does not switch. Control network, monitoring network and office network are separate, with one guarded door between them.
