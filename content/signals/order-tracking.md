# Order tracking

At changing speed, sample the signal at equal shaft angles instead of equal times. Rotation-related lines become sharp again.

[lab:orders]

## The steps

1. Get the shaft angle $\theta(t)$ from an encoder, a tachometer pulse, or an estimate from the signal itself.
2. Find the times $t_k$ at which $\theta(t_k) = k\,\Delta\theta$.
3. Interpolate the vibration at those times.
4. Take the spectrum. The axis is now **order**: events per shaft turn.

The sampling rule changes with it: the highest visible order is half the number of samples per turn, and the resolution in orders is one over the number of turns in the record.

## Without a tachometer

Many field records have no speed channel. **Tacholess** methods follow a strong gear or shaft line through a time-frequency map, smooth it, and integrate it to an angle. This is sensitive to the first guess of the speed and to line crossings. A small error in speed grows into a phase error over time, so check that known lines are really straight afterwards.

## Order spectrum of the envelope

For bearings at changing speed, combine both ideas: filter and take the envelope **in time** (the resonance is fixed in Hz), then resample the envelope **in angle** (the rhythm is fixed in orders). The order matters. Resampling first would smear the resonance.

## Why this matters for learning

Data at 900 and at 1500 rpm look different to a network. After angular resampling, the fault pattern is the same. This cheap step removes a large part of the [domain shift](#learning-transfer) that complicated networks try to learn away.
