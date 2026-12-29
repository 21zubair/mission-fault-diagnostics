# 5. Rolling bearings

A bearing with a small damage plays a rhythm. Whoever knows its size can calculate the rhythm before measuring.

[lab:concept kind=rotating-bearing]

## The idea

The balls roll between two rings. When the inner ring turns with $f$, the cage goes round with a little less than half of it. From the geometry, with $z$ balls of diameter $d$ on the pitch circle $D$ and contact angle $\alpha$:

$$ \text{BPFO}=\frac z2 f\Big(1-\frac dD\cos\alpha\Big)\qquad \text{BPFI}=\frac z2 f\Big(1+\frac dD\cos\alpha\Big) $$

$$ \text{BSF}=\frac{D}{2d} f\Big(1-\frac{d^2}{D^2}\cos^2\alpha\Big)\qquad \text{FTF}=\frac f2\Big(1-\frac dD\cos\alpha\Big) $$

BPFO belongs to the **outer** ring, BPFI to the **inner** ring, BSF to the **ball**, FTF to the **cage**.

## Why you do not see them at once

A hit is very short. It makes the housing ring at some kilohertz, like a finger on a glass. The spectrum shows the ringing, not the rhythm. The **envelope** follows the size of the ringing, and its spectrum shows the rhythm:

1. Find the band in which it rings (kurtogram).
2. Filter this band.
3. Take the envelope.
4. Look at its spectrum for the four frequencies.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-bearing]

## The four stages of a bearing

First only ultrasound. Then ringing at natural frequencies. Then the fault lines with multiples and sidebands. At the end the lines drown in noise and the RMS climbs: change it **now**.

## Check yourself

[lab:ask kind=rotating-bearing]

Go deeper: [bearing in 3D with fault frequencies](#machines-bearing), [envelope analysis](#signals-envelope), [real recordings](#real-files).
