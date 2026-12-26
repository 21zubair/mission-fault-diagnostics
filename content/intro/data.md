# Data-driven diagnosis

Instead of writing down rules or equations, let recorded data show what healthy and faulty look like.

## The chain

| Step | Question | Learn more |
|---|---|---|
| 1. Measure | Which sensor, where, how fast? | [Fourier and sampling](#signals-fourier) |
| 2. Clean | Speed changes, spikes, drift | [Order tracking](#signals-order-tracking) |
| 3. Cut into windows | How long is one sample? | [Heterogeneous data](#datasets-heterogeneous) |
| 4. Describe | Which numbers carry the fault? | [Feature library](#features-list) |
| 5. Select | Which numbers can go? | [Feature selection](#features-selection) |
| 6. Learn | Which rule separates the classes? | [Pattern recognition](#learning-pattern) |
| 7. Test | Does it work on a machine it has never seen? | [Honest evaluation](#learning-evaluation) |

In formulas: a window $x\in\mathbb R^N$ becomes features $\phi(x)\in\mathbb R^d$, and a classifier with parameters $\theta$ gives $\hat y=\arg\max_k p_\theta(k\mid\phi(x))$. Training minimises the average loss

$$ \min_\theta\ \frac1n\sum_{i=1}^n \ell\bigl(p_\theta(\cdot\mid\phi(x_i)),y_i\bigr)+\lambda\|\theta\|^2 $$

**Deep learning** learns $\phi$ as well.

## Try it with real recordings

The same eight classifiers, the same bearings. Change only how the data are split.

[lab:loadshift]

This lab holds the main lesson of data-driven diagnosis. With a random split nearly everything looks perfect. Test at another load and many methods lose their footing. The fault lines of the envelope survive, because they come from physics.

## Three kinds of learning

- **Supervised:** examples with labels. Gives a diagnosis, but labels are rare.
- **Unsupervised:** only healthy data, or no labels. Gives detection. Methods: [PCA with T² and SPE](#multi-monitoring), autoencoders, one-class classifiers, clustering.
- **Semi-supervised and self-supervised:** much unlabelled and little labelled data. See [advanced architectures](#ai-architectures).

## When it goes wrong

1. **Leakage:** parts of one recording in training and test. See [honest evaluation](#learning-evaluation).
2. **Shift:** another load, speed, sensor position or machine. See [transfer](#learning-transfer).
3. **Imbalance:** thousands of healthy hours, a few faulty ones. See [metrics](#learning-metrics).
4. **Shortcuts:** the model learns the rig, not the fault. In our data the healthy bearing was recorded with another sampling rate than some of the faulty ones. We resampled everything, but a hidden difference can remain. Always ask what else differs between your classes.
