# Files and licences

Some labs on this website calculate with real recordings. Here is what they are, where they come from, and what you may do with them.

[lab:fig kind=real-files]

## What is included

| File | Content | Origin | Licence |
|---|---|---|---|
| `data/real/mfpt/*.wav` | 20 recordings of a bearing, 2 s each, 24,414 Hz | MFPT Society, provided by Eric Bechhoefer, via [MathWorks on GitHub](https://github.com/mathworks/RollingElementBearingFaultDiagnosis-Data) | CC BY-NC-SA 4.0 |
| `data/real/mfpt.json` | 29 features of 448 windows | calculated from the above | CC BY-NC-SA 4.0 |
| `data/real/wind.json` | 25 features and the envelope spectrum of 50 days | wind turbine bearing, Green Power Monitoring Systems, via [MathWorks on GitHub](https://github.com/mathworks/WindTurbineHighSpeedBearingPrognosis-Data) | CC BY-NC-SA 4.0 |
| `data/real/cmapss.json` | 14 sensors, 100 engines of FD001 and 40 of FD002 | [NASA C-MAPSS](https://data.nasa.gov/dataset/simulating-degradation-data-for-prognostic-algorithm-development), simulated | provided by NASA for public use; cite [Saxena et al. 2008](https://doi.org/10.1109/PHM.2008.4711414) |

**CC BY-NC-SA** means: name the source, do not use it commercially, and share changed versions under the same licence. The code of this website has its own, more open licence.

## What was changed

- **Bearing recordings.** The originals have 97,656 or 48,828 samples per second and last 3 to 6 seconds. We filtered and resampled all of them to 24,414 per second, took 2 seconds, and stored 16-bit sound files. Multiply by the factor `scale` in the JSON file to get acceleration in g.
- **Wind turbine.** The original has 6 seconds per day at 97,656 per second, together 220 MB. We store features and order-tracked envelope spectra only.
- **Engines.** Stored as 16-bit whole numbers between the smallest and the largest value of each sensor.

> For research, always download the originals. These copies are made for teaching.

## Real or simulated? How to tell

Each lab says it in the line below the controls. *Real* means measured on a machine. Animations of machines and all 3D models use simulated signals. The engines of C-MAPSS are simulated by NASA.

## Use them in Python

```python
import json, wave, numpy as np
info = {r["id"]: r for r in json.load(open("data/real/mfpt.json"))["records"]}
w = wave.open("data/real/mfpt/ov7.wav")
x = np.frombuffer(w.readframes(w.getnframes()), "<i2") * info["ov7"]["scale"]   # g
print(w.getframerate(), len(x), info["ov7"])
```

## The other data sets

The [catalogue](#datasets-catalogue) links to data from many countries. We do not copy them, because most are large and some do not state a licence.
