# EntropyHub, function by function

EntropyHub is a free toolkit with dozens of entropy functions for MATLAB, Python and Julia. This guide explains each one in simple words, with its formula and what it is good for on a machine. The explanations are ours; the reference is the [EntropyHub documentation](https://www.entropyhub.xyz/matlab/EHmatlab.html).

[lab:fig kind=code-entropyhub]

## Install

| Language | How |
|---|---|
| MATLAB | Home, Add-Ons, search for *EntropyHub*, add it. Or download `EntropyHub.mltbx` from [GitHub](https://github.com/MattWillFlood/EntropyHub) and open it. Release 2016a or newer is recommended |
| Python | `pip install EntropyHub` |
| Julia | `add EntropyHub` in the package mode |

The names are the same in all three. In MATLAB:

```matlab
x = randn(1, 2000);                       % your signal, one row or column
Samp = SampEn(x, 'm', 2, 'r', 0.2*std(x));  % values for m = 0, 1, 2
Disp = DispEn(x, 'c', 4, 'Norm', true);
help DispEn                                % all options
```

In Python:

```python
import numpy as np
import EntropyHub as EH
x = np.random.randn(2000)
Samp, A, B = EH.SampEn(x, m=2)             # Samp[-1] is the value for m = 2
Disp, RDE = EH.DispEn(x, c=4, Norm=True)
```

## Settings that return everywhere

| Name | Meaning | Advice |
|---|---|---|
| `m` | how many samples form one piece | 2 or 3, up to 6 for permutation entropy |
| `tau` | distance between these samples | 1; larger values skip high frequencies |
| `r` | how close is close enough | 0.15 to 0.25 of the standard deviation |
| `c` | number of symbols | 3 to 6 |
| `Logx` | base of the logarithm | it only changes the unit, but keep it the same in all comparisons |
| `Norm` | divide by the largest possible value | switch it on when you compare different `m` or `c` |

Defaults of the logarithm differ between functions: some use base 2, most use the natural one.

## 1. Base entropies: one signal

Reference: [Base Entropies](https://www.entropyhub.xyz/matlab/Functions/matBase.html).

### `ApEn` Approximate entropy

How likely are pieces that look alike for $m$ points to look alike for one more? Every piece also counts itself, so the value is always defined but leans towards "regular".

**Formula.** $\Phi_m(r)-\Phi_{m+1}(r)$

**Defaults.** m=2, tau=1, r=0.2·SD

**On a machine.** Historic reference. Use sample entropy instead unless you must compare with old papers.

### `SampEn` Sample entropy

The same question without counting a piece against itself.

**Formula.** $-\ln(A/B)$

**Defaults.** m=2, tau=1, r=0.2·SD

**On a machine.** Falls when regular knocks appear. Can be undefined for short windows, and needs time that grows with $N^2$.

### `FuzzEn` Fuzzy entropy

Replaces the yes-or-no limit by a smooth weight, so small changes give small effects.

**Formula.** $\ln(\phi_m/\phi_{m+1})$

**Defaults.** m=2, tau=1, r=(0.2, 2)

**On a machine.** Steadier than sample entropy on short records. `r` holds two values: width and power. Scale the signal first, because the width is not multiplied by the standard deviation.

### `K2En` Kolmogorov entropy K2

How fast do two close paths of a dynamic system drift apart? Estimated from correlation integrals $C_m(r)$.

**Formula.** $\frac1\tau\ln\frac{C_m(r)}{C_{m+1}(r)}$

**Defaults.** m=2, tau=1, r=0.2·SD

**On a machine.** For rotor motion that may be chaotic, such as rub or oil whirl. Needs long, clean records.

### `PermEn` Permutation entropy

Counts the order patterns of $m$ neighbours. Variants add amplitude weights, handle equal values or use finer patterns (`Typex`).

**Formula.** $-\sum p(\pi)\log p(\pi)$

**Defaults.** m=2, tau=1

**On a machine.** Fast and robust against gain. Blind to the size of a knock. The second output divides by $m-1$; divide by $\log m!$ yourself if you want a value from 0 to 1.

### `CondEn` Corrected conditional entropy

How much new information does one more sample bring, given the last ones? A correction punishes patterns that occur only once.

**Formula.** $H_{m+1}-H_m+\text{correction}$

**Defaults.** m=2, tau=1, c=6

**On a machine.** Works on short windows where pattern counts run out.

### `DistEn` Distribution entropy

Takes the distances between all pieces and measures the entropy of their histogram.

**Formula.** $-\sum p_b\log p_b$ over distance bins

**Defaults.** m=2, tau=1, bins by Sturges

**On a machine.** No limit $r$ to choose. Good for very short records.

### `SpecEn` Spectral entropy

Is the power spread over many frequencies or packed into a few lines?

**Formula.** $-\sum P_k\log P_k$

**Defaults.** N=2·length+1, band 0 to 1

**On a machine.** A healthy, tonal gearbox is low; broad noise from wear is high. `Freqs` limits it to a band, for example the resonance.

### `DispEn` Dispersion entropy

Maps amplitudes to $c$ classes and counts patterns of classes.

**Formula.** $-\sum p(\pi)\ln p(\pi)$, $c^m$ patterns

**Defaults.** m=2, tau=1, c=3

**On a machine.** Fast, and it sees size and order. `Fluct=true` gives the fluctuation version, the second output is reverse dispersion entropy. Keep $c^m$ far below the window length.

### `SyDyEn` Symbolic dynamic entropy

Turns the signal into symbols with equal use of each symbol, then measures states and the steps between them.

**Formula.** $-\sum P(q)\ln P(q)-\sum P(q,\sigma)\ln P(q)P(\sigma|q)$

**Defaults.** m=2, tau=1, c=3

**On a machine.** Popular in bearing and planetary gearbox papers because it is fast and keeps the transitions.

### `IncrEn` Increment entropy

Codes each step between samples by its sign and by its size in $R$ levels.

**Formula.** $-\sum p(w)\log_2 p(w)$

**Defaults.** m=2, tau=1, R=4

**On a machine.** Reacts to sudden jumps without needing a tolerance.

### `CoSiEn` Cosine similarity entropy

Compares the angle between pieces instead of their distance.

**Formula.** $-[B\log_2 B+(1-B)\log_2(1-B)]$

**Defaults.** m=2, tau=1, r=0.1

**On a machine.** Insensitive to gain, useful when sensors are mounted differently.

### `PhasEn` Phase entropy

Plots each step against the next one and asks in which direction the points of this picture lie.

**Formula.** $-\sum p_k\ln p_k$ over $K$ sectors

**Defaults.** K=4, tau=1

**On a machine.** Shows changes in the shape of the motion, for example asymmetry after a rub.

### `SlopEn` Slope entropy

Sorts the slope between neighbours into classes: steep up, up, flat, down, steep down.

**Formula.** $-\sum p\log_2 p$ over slope patterns

**Defaults.** m=2, tau=1, 5° and 45°

**On a machine.** Keeps some amplitude information that permutation entropy drops. The angles depend on the units, so scale the signal first.

### `BubbEn` Bubble entropy

Counts how many swaps bubble sort needs to order each piece, and measures the entropy of these counts.

**Formula.** $\frac{H_2(m+1)-H_2(m)}{\ln\frac{m+1}{m-1}}$

**Defaults.** m=2, tau=1

**On a machine.** Almost free of parameters and steady for larger $m$.

### `GridEn` Gridded distribution entropy

Draws $x_{i+\tau}$ against $x_i$, lays a grid of $m\times m$ cells over it and measures how the points spread.

**Formula.** $-\sum p_{ij}\ln p_{ij}$

**Defaults.** m=3, tau=1

**On a machine.** A quick look at the shape of the orbit. Also returns measures of asymmetry.

### `EnofEn` Entropy of entropy

Computes the entropy of each short window, then the entropy of these values.

**Formula.** $H(\{H_1,\dots,H_n\})$

**Defaults.** window 10, S=10 slices

**On a machine.** High when calm and lively moments alternate, as with an inner race fault that passes through the load zone.

### `AttnEn` Attention entropy

Looks only at the peaks and valleys and at the time between them.

**Formula.** mean of four Shannon entropies

**Defaults.** no parameters

**On a machine.** No setting to tune. The time between peaks is what a fault frequency changes.

### `RangEn` Range entropy

Sample or approximate entropy with a distance that is scaled between 0 and 1.

**Formula.** $d=\frac{\max|a-b|-\min|a-b|}{\max|a-b|+\min|a-b|}$

**Defaults.** m=2, tau=1, r=0.2

**On a machine.** Not disturbed by changes of level or gain.

### `DivEn` Diversity entropy

Compares each piece with the next one by cosine similarity and measures how varied the similarities are.

**Formula.** $-\frac{1}{\ln r}\sum p_b\ln p_b$

**Defaults.** m=2, tau=1, r=5 bins

**On a machine.** Proposed for rotating machinery: fast and steady on short windows.


### All twenty on the same signals

Simulated bearings, healthy and with three faults, all settings at their defaults:

[code:entropyhub_tour.py]

[out:entropyhub_tour]

Three lessons from this table. The functions do **not** agree on a direction: sample entropy falls with a fault, slope entropy rises. Some hardly move at all at default settings, such as dispersion and symbolic entropy with only 9 patterns. And the spread between repeated signals is not shown here, so test a difference before you believe it.

## 2. Cross-entropies: two signals

Reference: [Cross-Entropies](https://www.entropyhub.xyz/matlab/Functions/matCross.html). They compare the pieces of one signal with those of another. Low means that both follow the same patterns.

| Function | Based on | Use on a machine |
|---|---|---|
| `XApEn`, `XSampEn` | approximate and sample entropy | do two bearings of one shaft move alike? |
| `XFuzzEn` | fuzzy entropy | the same, smoother on short windows |
| `XK2En` | Kolmogorov entropy | coupling of two dynamic systems |
| `XPermEn` | order patterns | coupling that survives different gains |
| `XCondEn` | conditional entropy | does one channel help to predict the other? |
| `XDistEn` | distances | short windows |
| `XSpecEn` | cross spectrum | shared frequency content, for example motor and pump |

`XApEn` and a few others change when you swap the signals, so state which one comes first.

## 3. Multivariate entropies: many channels

Reference: [Multivariate Entropies](https://www.entropyhub.xyz/matlab/Functions/matMultivariate.html). All channels are embedded together, so links between them count.

| Function | What it does | Note |
|---|---|---|
| `MvSampEn` | sample entropy in the joint space | slow with many channels |
| `MvFuzzEn` | the same with smooth weights | slow, steadier |
| `MvDispEn` | patterns of classes over all channels | `Methodx` chooses how patterns are formed; one way needs $c^{mD}$ patterns, which explodes with $D$ channels |
| `MvPermEn` | order patterns over channels | fast |
| `MvCoSiEn` | angles in the joint space | not disturbed by gain |

Scale every channel first. Otherwise the loudest sensor decides alone.

## 4. Bidimensional entropies: images

Reference: [Bidimensional Entropies](https://www.entropyhub.xyz/matlab/Functions/matBidimensional.html). Pieces are small squares instead of short runs. The image can be a time-frequency map, a thermal picture or a photo of a worn tooth.

| Function | Idea |
|---|---|
| `SampEn2D`, `FuzzEn2D` | do similar squares stay similar when they grow? |
| `DispEn2D` | patterns of grey classes |
| `PermEn2D` | order patterns inside each square |
| `DistEn2D` | distances between squares |
| `EspEn2D` | share of similar pixels, needs few settings |

Cost grows quickly, so shrink the image first. `Lock` stops you from passing a very large matrix by mistake.

## 5. Multiscale entropies: from fast to slow

Reference: [Multiscale](https://www.entropyhub.xyz/matlab/Functions/matMultiscale.html), [Multiscale Cross](https://www.entropyhub.xyz/matlab/Functions/matMultiscaleCross.html) and [Multivariate Multiscale](https://www.entropyhub.xyz/matlab/Functions/matMultivariateMultiscale.html). First make a description of the entropy with `MSobject`, then hand it to one of these:

| Function | Way to get the scales |
|---|---|
| `MSEn` | averages over 1, 2, 3 ... samples; `Methodx` offers other ways, such as a moving average or decomposition |
| `cMSEn` | averages over all starting points; `Refined` pools the counts first. Less scatter at large scales |
| `rMSEn` | a low-pass filter instead of plain averages, so less aliasing |
| `hMSEn` | hierarchical tree that keeps slow **and** fast parts |
| `XMSEn`, `cXMSEn`, `rXMSEn`, `hXMSEn` | the same for two signals |
| `MvMSEn`, `cMvMSEn` | the same for many channels |

```matlab
Mobj = MSobject('DispEn', 'c', 4, 'Norm', true);
[MSx, CI] = cMSEn(x, Mobj, 'Scales', 10, 'Refined', true);
```

`MSx` is the curve over scales, `CI` its sum, called complexity index. Remember that scale $s$ leaves only $N/s$ samples. Bearing knocks live at high frequencies, which averaging removes, so look at the hierarchical version as well.

## 6. Helpers

Reference: [Other Functions](https://www.entropyhub.xyz/matlab/Functions/matOther.html).

- `ExampleData` loads test signals and images.
- `WindowData` cuts a long record into windows, with overlap if you wish. Split into training and test **before** you cut.

## Which one should I try first?

None is best everywhere. Start with one from each family and compare them on the same windows:

| Your situation | Families to try |
|---|---|
| Long windows, many of them | patterns: permutation, slope, symbolic dynamic, dispersion. Their time grows only with $N$ |
| Short windows | repetitions with a soft limit (fuzzy), distances (distribution) |
| A cheap first look | energy shares: spectral entropy |
| Slow and fast faults together | the same entropy, [multiscale](#features-multiscale) or [hierarchical](#features-hierarchical) |
| Several sensors | a [multivariate](#features-multivariate) version, once single channels work |

Compare them on your own data with an honest split. Trying twenty functions and reporting the best one is a search, so choose on validation data and report on test data.

## Check against our code

Our own [entropy code](#code-entropy) gives the same values as EntropyHub for sample, approximate, permutation and dispersion entropy; the test runs with the site. One hint: EntropyHub 2.0 for Python still uses `np.NaN`, which NumPy 2 removed. The second line in the code above repairs that.

## Cite EntropyHub

If you use the toolkit, cite its authors: M. W. Flood and B. Grimm, *EntropyHub: An open-source toolkit for entropic time series analysis*, PLoS ONE 16(11), e0259448, 2021, and the original paper of each entropy. EntropyHub is published under the Apache License 2.0.
