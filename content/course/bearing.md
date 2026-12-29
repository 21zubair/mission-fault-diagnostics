# 15. Rolling bearings

A bearing with a small damage plays a rhythm. Whoever knows its size can calculate the rhythm before measuring. This is the best-known piece of machine diagnosis, and the most studied.

[lab:concept kind=course-bearing]

## The idea

The balls roll between two rings. When the inner ring turns with $f$, the cage goes round with a little less than half of it. From the geometry, with $z$ balls of diameter $d$ on the pitch circle $D$ and contact angle $\alpha$:

$$ \text{BPFO}=\frac z2 f\Big(1-\frac dD\cos\alpha\Big)\qquad \text{BPFI}=\frac z2 f\Big(1+\frac dD\cos\alpha\Big) $$

$$ \text{BSF}=\frac{D}{2d} f\Big(1-\frac{d^2}{D^2}\cos^2\alpha\Big)\qquad \text{FTF}=\frac f2\Big(1-\frac dD\cos\alpha\Big) $$

BPFO belongs to the **outer** ring, BPFI to the **inner** ring, BSF to the **ball**, FTF to the **cage**. A quick check that always works: BPFO + BPFI $=z\cdot f$.

## On our machine

The 6205 has 9 balls of 7.94 mm on a pitch circle of 39.04 mm. At 24.5 Hz:

| Part | Frequency | Sidebands? |
|---|---|---|
| Outer ring | 87.8 Hz | none, it stands still in the load |
| Inner ring | 132.7 Hz | yes, ±24.5 Hz: it turns in and out of the load |
| Ball | 57.7 Hz, hits both rings: 115.5 Hz | yes, ±9.8 Hz from the cage |
| Cage | 9.8 Hz | – |

The sidebands are your second witness. If the lines fit and the sidebands fit too, the name is safe.

## Try it

[lab:bearing]

## Why the lines are not exact

The balls do not roll perfectly, they slip a little. So a measured line lies up to one or two percent beside the calculated one, and it is a bit blurred. **An "outer ring" line that is exactly a multiple of the speed is not from the bearing.**

## The four stages

First only ultrasound. Then ringing at natural frequencies. Then the fault lines with multiples and sidebands. At the end the lines drown in noise and the RMS climbs: change it **now**.

## Worked example

[lab:solved kind=course-bearing]

## Real recordings

Everything above also holds outside the textbook. The page [real recordings](#real-files) has a bearing of the same type, measured at Case Western Reserve University. Load it, take the envelope and find the lines yourself.

## In Python

[code:signals.py#bearing_frequencies]

## Common mistakes

- Taking the frequencies of another maker. The type is the same, the number of balls may differ.
- Changing the bearing and not asking why it died. Too little grease, current and misalignment kill the next one, too.

## What research works on

[lab:newest kind=bearing]

## Check yourself

[lab:ask kind=course-bearing]

Go deeper: [bearing in 3D](#machines-bearing), [all kinds of bearings](#types-bearings), [datasets of bearings](#datasets-catalogue).
