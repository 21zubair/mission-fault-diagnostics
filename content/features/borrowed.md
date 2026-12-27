# Features from other sciences

A vibration signal is a time series like a brain wave, a heartbeat, a voice, a stock price or a spectrum in chemistry. Each of these fields has found its own numbers to describe it. Here are 45 of them, translated to machines.

[lab:borrowed]

## Why this is worth trying

- **Brain research** separates rhythms from the sloping background. A gearbox has both: tones and noise.
- **Cardiology** reads illness from small changes between beats. A rolling bearing with a spall also beats, with a slip of one or two percent.
- **Chemistry** removes the baseline and measures the width of peaks before it names a substance.
- **Materials science** counts load cycles. The same count tells how hard a vibration works on a part.
- **Earthquake research** finds the first small shock in noise, in real time.
- **Ecology** measures diversity. Frequency bands can be the species.

## Test before you believe

A new feature is only useful if it adds something to the old ones. In the [workbench](#tools-workbench):

1. Choose time and frequency features, run, and note the result.
2. Add one of the families "From brain, heart and speech", "From chemistry and materials" or "From earthquakes, finance, ecology, genetics".
3. Run the ablation study. If "without" is as good as "with", leave the family out.

Methods for the selection are on [feature selection](#features-selection), and the way to your own feature on [feature engineering](#features-engineering).
