# Envelope and fault lines

These are the features that know the machine. A damaged spot is hit again and again at a rate that the geometry predicts. Here the features look for exactly that rate.

[lab:envread]

## The three groups

**1. Lines at fault frequencies.** Take the [envelope](#signals-envelope), calculate its spectrum, read the height of the line at BPFO, BPFI, 2×BSF or FTF, and divide by the floor:

$$ \phi=\frac{|E(f_{fault})|}{\bar e} $$

Such a number can be checked by an engineer, and it names the part. It needs the geometry of the bearing and the speed.

**2. Repetition.** Shift the envelope by one fault period and compare it with itself. A high value means the hits come back in time. Real bearings slip by one or two percent, so search a small range around the period.

**3. Sparsity.** Is the energy in few short moments? This group needs **no geometry**, so it works when you do not know the bearing. The price: it says that there are impacts, not where they come from.

> **Worked example, Gini index.** Four samples with energy 0, 0, 0, 1: all energy in one place, Gini 0.75, the maximum for four samples. Four times 0.25: Gini 0.

## All features of this category

[lab:ftable kind=env]

## Watch out

- Read the line in a window around the calculated frequency, not at one point.
- One wrong bearing number in the maintenance system makes all of these features useless. Check with the harmonics: a real fault shows 2× and 3×.
- When damage covers the whole track, the hits lose their rhythm and the lines sink again.
