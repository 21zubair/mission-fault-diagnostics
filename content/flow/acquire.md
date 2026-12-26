# Acquisition

The sensor gives a voltage that never stops. The computer keeps single values of it. Choose a rate and a window length and watch what remains of the signal.

[lab:acquire]

## Three numbers decide

$$ f_{\max}\approx\frac{f_s}{2.56},\qquad T=\frac N{f_s},\qquad \Delta f=\frac{f_s}N=\frac1T $$

- **Rate $f_s$** decides which frequencies you can see.
- **Length $N$** decides how close two lines may be.
- Both together decide how many shaft turns are in one window.

> **Worked example.** $f_s=24\,414$ Hz, $N=4096$. One window lasts 168 ms, which is 4.2 turns at 25 Hz. A ball strikes an outer race fault 81 times per second, so the window holds 13 or 14 impacts. The inner race fault in the picture strikes 119 times per second: about 20 impacts. Lines are 5.96 Hz apart: enough to separate BPFO (81.1 Hz) from BPFI (118.9 Hz).

## Which window length?

| Purpose | Rule of thumb |
|---|---|
| Statistical features | At least 3 to 5 turns, so that each window sees every part |
| Envelope lines | At least 10 impacts |
| Sidebands of gears | $T\ge 2/f_{\text{shaft}}$ with a Hann window, better five times more |
| Networks on raw signals | At least one or two turns, often 1024 to 4096 samples |

## Overlap

With an overlap of $p$ the number of windows is

$$ M=1+\left\lfloor\frac{L-N}{N(1-p)}\right\rfloor $$

> **Worked example.** $L=48\,828$ samples, $N=4096$: without overlap 11 windows, with 50 % 22, with 75 % 44. The information has not become four times larger. Neighbours share most of their samples.

## Before the recording

Sensor choice, mounting, range and filter are explained in the chapter [Measurement](#measure-idea). Mistakes made there cannot be repaired here.
