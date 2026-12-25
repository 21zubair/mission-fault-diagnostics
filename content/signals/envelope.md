# Envelope analysis

This is the single most useful method for bearings. The fault does not make a tone at its own frequency; it rings a resonance again and again. The envelope finds out how often.

[lab:envelope]

## The idea

Think of a bell struck 90 times per second. The bell sounds at 3 kHz, so that is where the energy is. The interesting number, 90, is only in the *rhythm*. Filter around 3 kHz, trace the outline of the ringing, and take the spectrum of that outline.

1. **Band-pass** the signal around a resonance.
2. **Envelope** from the analytic signal, using the Hilbert transform $\hat{x}$:

$$a(t) = \sqrt{x(t)^2 + \hat{x}(t)^2}$$

3. **Spectrum** of $a(t)$, often of $a(t)^2$.
4. **Compare** the peaks with the [bearing frequencies](#machines-bearing), their harmonics and sidebands.

## Choosing the band

This is the step that decides success. Options, from simple to advanced:

- Look for a hump in the raw spectrum, or compare with a healthy record.
- **Spectral kurtosis** measures how impulsive each frequency is. The **kurtogram** tries many centres and widths and picks the best. The button in the lab does a small version of this.
- **Squared envelope spectrum with cyclic coherence** looks at all carrier frequencies at once and shows the rhythm on a second axis.

## Common mistakes

- Kurtosis also loves a single random knock. A kurtogram can choose a band with one glitch and no fault.
- A peak at a fault frequency alone is not proof. Look for at least two harmonics.
- Electrical noise from inverters creates its own sidebands. Check for multiples of the supply frequency.
- For a real machine, remove gear tones first. They are strong, regular, and can hide the bearing.

The code folder contains a Python and a MATLAB version of the four steps.
