# From voltage to numbers

Data acquisition means: measure a voltage at fixed moments and store it as whole numbers. Four decisions are made before the first recording, and none of them can be repaired later.

## Decision 1: How many steps?

A converter with $b$ bits divides its range $\pm U$ into $2^b$ steps.

[lab:converter]

$$ \Delta=\frac{2U}{2^b},\qquad \text{signal to error}=6.02\,b+1.76\ \text{dB} $$

The second formula holds for a sine that fills the whole range.

> **Worked example.** ±10 V and 16 bits: $\Delta=20/65\,536=0.305$ mV. The imbalance from the [sensor page](#measure-contact) gives 2.5 mV to each side, which is only about 16 steps from top to bottom. With a gain of 100 it uses 1600 steps.

Leave room for impacts. A bearing signal can have peaks ten times higher than its RMS value.

## Decision 2: How fast?

Sample at more than twice the highest frequency **present** in the signal, not the highest you care about. Everything above $f_s/2$ folds down:

$$ f_{\text{seen}}=\left|f-f_s\cdot\text{round}\!\left(\frac f{f_s}\right)\right| $$

[lab:sampling]

> **Worked example.** A tone at 1300 Hz, sampled at 1000 Hz: $|1300-1000|=300$ Hz. The spectrum shows a clean line at 300 Hz that does not exist.

Therefore an **analogue** low-pass filter stands before the converter. A digital filter afterwards comes too late. Real filters need some space, and so analysers use the factor 2.56 instead of 2.

## Decision 3: How long?

Two lines $\Delta f$ apart need, with a Hann window, a record of about $T=2/\Delta f$. For a machine at 25 Hz and lines 2 Hz apart that is one second, or 25 turns. At least ten turns of the slowest part is a good start. In a wind turbine the main shaft needs five seconds or so for a single turn.

> **Worked example.** Highest frequency 10 kHz, lines 1 Hz apart. Rate: $2.56\cdot10\,000=25\,600$ Hz. Time: 2 s. Samples: 51 200 per channel. With 3 channels of 16 bits: $51\,200\cdot3\cdot2=307$ kB for each recording.

## Decision 4: All channels at the same moment?

Cheap converters visit the channels one after the other. A delay of $\tau$ between two channels turns the phase by $360^\circ f\tau$.

> **Worked example.** 20 µs at 1000 Hz: $360\cdot1000\cdot2\cdot10^{-5}=7.2^\circ$. For orbits, for [several sensors together](#multi-overview) and for order tracking you need simultaneous sampling.

## Try it

```python
import numpy as np

fmax, df, channels, bits = 10_000, 1.0, 3, 16
fs = 2.56 * fmax
T = 2 / df
n = int(fs * T)
print(f"rate {fs:.0f} Hz, time {T:.1f} s, {n} samples per channel")
print(f"{n * channels * bits / 8 / 1000:.0f} kB per recording")

t = np.arange(1000) / 1000                 # 1000 Hz, no filter
x = np.sin(2 * np.pi * 1300 * t)
print("line seen at", np.argmax(np.abs(np.fft.rfft(x))), "Hz instead of 1300 Hz")
```

## A public example

The bearings in our real data come from [MFPT](#real-load). The healthy bearing was recorded at 97 656 Hz for 6 s, most damaged ones at 48 828 Hz for 3 s. A program that ignores this difference finds a "fault" that is only a different sampling rate. The [dataset checker](#tools-checker) looks for such traps.
