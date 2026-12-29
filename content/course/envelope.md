# 8. The envelope: hearing small hits

A young bearing fault makes almost no energy. In a normal spectrum it is invisible beside the unbalance. Envelope analysis finds it weeks earlier, and it is still the first method to try.

[lab:concept kind=course-envelope]

## The idea

When a ball rolls over a pit, it gives a hit that lasts less than a millisecond. The housing answers like a glass that is touched with a spoon: it rings at its own natural frequency, some kilohertz, and falls silent before the next hit comes.

So there are **two** frequencies, and beginners mix them up:

| | What it is | On our machine |
|---|---|---|
| Carrier | the ringing of the housing | about 3,500 Hz, tells nothing about the fault |
| Rhythm | how often the hits come | **87.8 Hz, names the outer ring** |

The spectrum shows the carrier. We want the rhythm. It is the same task that a radio solves: the music sits in the *changes* of a fast wave.

## Four steps

1. **Find the band** in which it rings. By eye in the spectrum, or with the *kurtogram*, which tries many bands and takes the one with the sharpest hits.
2. **Filter** this band. Unbalance and teeth are gone.
3. **Envelope.** Take the size of the filtered wave, with the Hilbert transform: $e(t)=\sqrt{x^2(t)+\hat x^2(t)}$.
4. **Spectrum of the envelope.** Compare its lines with the four frequencies of the bearing.

## On our machine

Hits come every $1/87.8=11.4$ ms. With 4% damping the ringing at 3,500 Hz falls to a third within $1.1$ ms. So each hit has long died when the next one comes, and the rhythm is clear.

## Try it

Change the fault and the band, and watch the lines come and go.

[lab:envelope]

## Worked example: choose the band

[lab:solved kind=course-envelope]

## In Python

[code:signals.py#envelope_spectrum]

## Common mistakes

- **The band of last year.** After a repair the housing may ring elsewhere.
- **Too narrow a band.** The multiples of the fault line are cut off, and with them your best witness.
- **Every line is a fault.** The envelope spectrum also shows 1× of the motor. One turn is a rhythm too.

## What research works on

[lab:newest kind=envelope]

## Check yourself

[lab:ask kind=course-envelope]

Go deeper: [envelope analysis in detail](#signals-envelope), [the same on real recordings](#real-files).
