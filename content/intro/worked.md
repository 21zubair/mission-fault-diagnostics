# A diagnosis, step by step

Three real bearings, one of them healthy. Work through the five steps and make your own decision before you look at the answer.

[lab:diagnose]

## Step 1: What do we know about the bearing?

The recordings come from the MFPT data set. The bearing has $n=8$ rollers of diameter $d=0.235$ in on a pitch circle of $D=1.245$ in, with contact angle $\phi=0$. The shaft turns at $f_r=25$ Hz.

## Step 2: Calculate the fault frequencies

$$ \gamma=\frac{d}{D}\cos\phi=\frac{0.235}{1.245}=0.1888 $$

$$ f_{BPFO}=\frac n2 f_r(1-\gamma)=4\cdot25\cdot0.8112=81.1\ \text{Hz} $$

$$ f_{BPFI}=\frac n2 f_r(1+\gamma)=4\cdot25\cdot1.1888=118.9\ \text{Hz} $$

$$ f_{FTF}=\frac{f_r}2(1-\gamma)=10.1\ \text{Hz},\qquad f_{BSF}=\frac{D f_r}{2d}(1-\gamma^2)=63.9\ \text{Hz} $$

Do this **before** you look at the spectrum. A line only counts if you predicted it.

## Step 3: From the signal to the envelope

1. Remove the mean and choose the band where impacts make the structure ring, here 2 to 6 kHz: $x_b(t)$.
2. Build the analytic signal with the Hilbert transform, $z(t)=x_b(t)+j\,\mathcal H\{x_b\}(t)$.
3. Take its size, the envelope $e(t)=|z(t)|$, and subtract the mean.
4. Compute the spectrum of $e(t)$.

[Envelope analysis](#signals-envelope) explains each step. The method goes back to work summarised by [Randall and Antoni 2011](https://doi.org/10.1016/j.ymssp.2010.07.017).

## Step 4: Decide, and say how sure you are

| You see | Diagnosis |
|---|---|
| Line at BPFO with harmonics | outer race |
| Line at BPFI with neighbours at $\pm f_r$ | inner race |
| Line at 2×BSF with neighbours at $\pm f_{FTF}$ | rolling element |
| Nothing, kurtosis near 3 | healthy, or hidden |

Allow a small difference: rollers slip a little, so real lines lie one or two percent away from the calculated value.

## What this example does not show

One sensor, one speed, one rig, and faults that were made on purpose. In a wind turbine the same spall sits behind gears, changing wind and a long signal path. [The real wind turbine bearing](#prognosis-indicators) is the next step.
