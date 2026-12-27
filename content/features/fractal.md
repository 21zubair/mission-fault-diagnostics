# Fractals, chaos, networks

Entropy asks how unpredictable a signal is. These features ask related questions: how rough is it, does it return to earlier states, and what form does it have as a network?

## The three groups

**1. Fractals: roughness.** Zoom into the curve. Does it look equally rough? The Higuchi dimension measures the length $L(k)$ of the curve with steps of $k$ samples:

$$ L(k)\propto k^{-D} $$

A smooth curve has $D=1$, white noise $D=2$.

> **Worked example.** The measured length falls from 800 to 100 when the step grows from 1 to 4. $D=\ln(800/100)/\ln 4=2.08/1.39=1.5$.

**2. Chaos and recurrence: does the system come back?** Draw a point for each short piece of the signal and mark which points lie close together. Recurrence rate counts the marks; determinism counts how many of them form lines. These need long, clean records and careful settings.

**3. Networks and topology.** Connect two samples when they can "see" each other over the samples between them. The number of links per sample becomes a feature. No threshold is needed for this.

## All features of this group

[lab:ftable kind=entropy-chaos]

## Watch out

- White noise and chaos can give similar numbers. A high dimension is no proof of chaos.
- The Lyapunov exponent and the correlation dimension are easily wrong on short, noisy vibration records. That is why this site shows only their formulas.
- Several of these features say almost the same as entropy. Check with [feature selection](#features-selection) before you add them.
