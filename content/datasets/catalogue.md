# Dataset catalogue

Public data for rotating machines from around the world, with links to the original source. Recommended sets come first.

[lab:newdatashort]

[view:catalogue]

> **About this list.** Facts on most bearing sets come from Victor Bauler's *awesome-bearing-dataset* and *BearingDatasets* (MIT licence), which were checked in September 2026; gearbox, wind turbine and engine sets were added here. No list is ever complete. "Bearing-wise split" says whether several physical bearings per class exist, so that a [fair test](#learning-evaluation) is possible. Where no licence is stated, ask the authors before you redistribute or use the data commercially.

## Load many of them with one tool

```bash
pip install bearing-datasets
bearing-datasets root D:\datasets
bearing-datasets build cwru
```

```python
import bearing_datasets as bd
ds = bd.open("cwru")
meta = ds.metadata()          # one row per signal: fault, speed, load, bearing_id
x = ds.signal(meta.signal_id.iloc[0])
```
