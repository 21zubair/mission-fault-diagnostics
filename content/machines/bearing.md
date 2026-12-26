# Rolling bearings

Most rotating machines rest on rolling bearings, and most of what we know about vibration diagnosis was learned on them. Choose where the defect sits and watch when it is hit.

[lab:bearing]

[See this bearing in 3D](3d/#bearing) and take it apart with your hands.

## The four parts

A rolling bearing has an **outer ring** (usually fixed in the housing), an **inner ring** (usually turning with the shaft), **rolling elements** (balls or rollers) and a **cage** that keeps them apart. Fatigue starts below the surface where the contact stress is highest. After enough load cycles a flake breaks out and leaves a small pit, called a spall. From then on, every rolling element that crosses the pit gives the structure a tiny hammer blow.

## Where the frequencies come from

Let $f_r$ be the shaft speed in turns per second, $n$ the number of rolling elements, $d$ their diameter, $D$ the pitch diameter and $\phi$ the contact angle.

$$f_{\text{BPFO}} = \frac{n f_r}{2}\left(1-\frac{d}{D}\cos\phi\right) \qquad f_{\text{BPFI}} = \frac{n f_r}{2}\left(1+\frac{d}{D}\cos\phi\right)$$

$$f_{\text{BSF}} = \frac{D f_r}{2d}\left(1-\left(\frac{d}{D}\cos\phi\right)^2\right) \qquad f_{\text{FTF}} = \frac{f_r}{2}\left(1-\frac{d}{D}\cos\phi\right)$$

| Name | Meaning | What you see |
|---|---|---|
| BPFO | elements passing a point on the outer race | even impacts, clean harmonics |
| BPFI | elements passing a point on the inner race | impacts that swell and fade once per turn, sidebands at $f_r$ |
| 2 × BSF | a ball defect striking both races | impacts that follow the cage, sidebands at FTF |
| FTF | rotation of the cage | very low frequency, cage damage |

Two quick checks: BPFO + BPFI always equals $n f_r$, and for many common bearings BPFO is close to $0.4\,n f_r$ and BPFI to $0.6\,n f_r$.

## What real bearings do differently

- **Slip.** Elements slide a little, so real frequencies sit one or two percent away from the formulas, and impacts are not perfectly periodic. High harmonics smear for that reason.
- **Resonance.** Each blow rings the housing at some kHz. The fault frequency itself is almost invisible in the plain spectrum. That is why [envelope analysis](#signals-envelope) exists.
- **Two moving rings.** In an [aircraft engine](#machines-aero-engine) the inter-shaft bearing turns on both sides, and $f_r$ becomes the difference between two shaft speeds.
- **Damage grows.** A spall gets longer, its edges round off, and debris roughens everything. Impacts that were sharp become noise.

> **Check yourself.** Set 9 balls, a ratio of 0.205 and 1770 rpm. Why is the inner-race signal weaker on average, even though the defect has the same size?

> **See it in 3D.** [Take this component apart](#anatomy-bearing) and look at each fault up close.
