# Embedded methods

Here the model chooses while it learns. Every weight has a price, and weights that are not worth it go to zero. Move the price.

[lab:selpath]

Left: what the price does to one single weight. Right: all weights of the gear table. At the left end everything is free, at the right end nothing is left.

[lab:selbook kind=embedded]

## Really embedded?

Lists often put permutation importance, SHAP and integrated gradients here. Strictly they are something else: they question a model that is **already trained**. They become a selection only when you cut, train again and test. We keep them here, where people look for them, and say so.

> **Two traps with forests.** The importance that comes free with a forest is counted on the training data and prefers features with many different values. And twins share the credit. Use permutation on held-out recordings, and group the twins first.
