# Preprocessing

Cleaning means: remove what is not the machine, and nothing else. We took a real recording and made it dirty in five ways. Clean it, and compare with the truth.

[lab:clean]

## The six steps

| Step | Why | How it is done here | Danger |
|---|---|---|---|
| 1 Gap | Lost samples break filters | Straight line across the gap | Long gaps: throw the window away |
| 2 Offset and drift | Temperature and electronics move the zero line | Subtract a moving mean of 100 ms | Real slow movement also disappears |
| 3 Spikes | Radio, bad contact, lost bits | Hampel filter: compare with the median of 21 neighbours | **Impacts are spikes too** |
| 4 Hum | Mains field in the cable | Fit sines of 50 and 150 Hz and subtract | A real line at 50 Hz disappears as well |
| 5 Band | Faults ring in a certain band | Keep 2 to 6 kHz | Wrong band, lost fault |
| 6 Normalise | Different sensors and gains | Subtract the mean, divide by the scatter | The size of the vibration is lost |

## The Hampel filter

A sample is replaced by the median $m$ of its neighbours when

$$ |x_i-m|>k\cdot1.4826\cdot\operatorname{median}|x_j-m| $$

The factor 1.4826 makes the right side equal to $k$ standard deviations for normal noise.

> **Try this.** Outer race fault, step 3 on, limit at 3. Look how many samples are "repaired", although only seven were false. The filter did what it was told. It cannot know that short, large values can be the message. Then try the inner race fault.

A real disturbance and a real impact differ: an impact rings for many samples and comes back with a rhythm. A lost bit is one sample long and comes at any time.

## Normalise: with whose numbers?

Subtract the mean and divide by the scatter **of the training data**, and use the same two numbers for the test. If each window is normalised by itself, RMS is 1 everywhere and can no longer say anything.

> **Worked example.** Training data: mean 2.0 g, scatter 0.5 g. A new window with 3.5 g becomes $(3.5-2.0)/0.5=3.0$. It lies three standard deviations away: suspicious.

## Try it

```python
import numpy as np
from mission import recording

x, fs = recording("o3")
x = x[:fs // 2].copy()

def hampel(x, k, h=10):
    w = np.lib.stride_tricks.sliding_window_view(x, 2 * h + 1)
    m = np.median(w, axis=1)
    s = 1.4826 * np.median(np.abs(w - m[:, None]), axis=1)
    bad = np.abs(x[h:-h] - m) > k * s
    y = x.copy(); y[h:-h][bad] = m[bad]
    return y, bad.sum()

kurt = lambda v: np.mean((v - v.mean())**4) / v.var()**2
print("as recorded: kurtosis", round(kurt(x), 1))
for k in (3, 6, 12, 30):
    y, n = hampel(x, k)
    print(f"limit {k:2d}: {n:4d} samples replaced, kurtosis {kurt(y):.1f}")
```

## Limits

The dirt is simulated, the recording below it is real. Real dirt is seldom so polite: gaps come with drift, and hum changes its strength.
