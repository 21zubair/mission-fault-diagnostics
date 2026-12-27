# Analyse your own signal

Load a recording and look at it from five sides. The file is read and calculated **in this browser**. It is not uploaded anywhere.

[lab:ownsignal]

**No shaft speed?** Leave the field empty. Only the fault lines need it. For classes, channels, networks and an ablation study use the [workbench](#tools-workbench).

## What can be loaded

- **CSV, TXT and files without an ending**, with commas, semicolons, tabs or spaces, and with decimal points or commas. A time column gives the sampling rate.
- **MATLAB** files saved with version 5 to 7, also with structures. Speed and sampling rate are read if they are inside. Newer 7.3 files must be saved again with `-v7`.
- **WAV** and **NPY**.

Try the files of [CWRU, MFPT, Paderborn, IMS and many others](#datasets-catalogue) as they are.

## A good order

1. **Waveform.** Cut-off peaks, missing parts, a drift? Then stop and fix the measurement.
2. **Spectrum.** Is the shaft speed where you expect it? If not, the sampling rate or the speed is wrong.
3. **Time-frequency.** Does the speed change? Then use [order tracking](#signals-order-tracking).
4. **Envelope.** Choose the bearing, enter the speed and look for [fault lines](#signals-envelope).
5. **Features.** Save them as a table, or send them to the [benchmark](#tools-benchmark).

## How the evidence is judged

For each fault the tool compares the line at the calculated frequency (±1.5%, because balls slip) with the middle value of its surroundings, for the first two harmonics. Above 5 it speaks of evidence, above 3.5 of weak signs. These limits are our choice for teaching. Real monitoring compares with the same machine when it was healthy.

> The bearing numbers can often be found on the maker's website. If you only know the number of rolling elements $n$, a rough guess is BPFO $\approx0.4\,n$ and BPFI $\approx0.6\,n$ times the shaft speed.
