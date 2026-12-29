# Transfer and generalisation

A model trained on one machine meets another speed, load, sensor or gearbox, and fails. Move the slider to see it happen.

[lab:shift]

## Name the problem first

| Setting | What you have from the new machine |
|---|---|
| Fine-tuning, few-shot | a few labelled examples |
| Domain adaptation | unlabelled data only |
| Partial, open-set, universal adaptation | unlabelled data with missing or unknown fault types |
| Domain generalisation | nothing at all |
| Zero-shot | a description of the fault, no examples |

Many papers call their method "generalisation" although target data was used in training. Check this before you compare numbers.

## How adaptation works

Learn features that work for the source task **and** look alike in both domains:

$$\mathcal{L} = \mathcal{L}_{\text{source task}} + \lambda\,\mathcal{D}(\text{source features}, \text{target features})$$

The distance $\mathcal{D}$ can be the difference of means and covariances (CORAL), a kernel distance (MMD), or a second network that tries to tell the domains apart (adversarial, DANN).

## When it goes wrong

Set the lab to *Mostly healthy*. In a real plant the new data is nearly all healthy, so forcing the two clouds together moves healthy points onto fault classes. This is **negative transfer**. Remedies: weight classes, align only confident samples, allow an "unknown" class, and always report the result without adaptation.

## Try the cheap steps first

1. [Resample to equal shaft angles](#signals-order-tracking).
2. Normalise each machine by its own healthy period.
3. Use features without units.
4. Mix many speeds, loads and noise levels in training.

If these four close most of the gap, say so. It is a useful result.

## What new methods have done so far

[lab:progress kind=transfer]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps).
