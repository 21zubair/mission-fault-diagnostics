# Selection or new axes?

Selection **keeps** columns: RMS stays RMS. The methods on this page **mix** columns into new ones. Both make the table smaller. They are not the same.

| Question | Selection | New axes |
|---|---|---|
| Can I explain the result? | yes, each number has a name | hardly |
| Can I save a sensor? | yes | no: all features are still needed |
| What happens to twins? | one of them stays | their noise is averaged, which is good |
| Does it need labels? | mostly | only LDA |

[lab:selbook kind=axes]

> **Pictures are not features.** t-SNE and UMAP draw maps for the eye. The distance between two heaps and the size of a heap mean little there. Heaps in a picture are no proof that a method works. Measure the separation in the original numbers.

Turn the cloud yourself: [matrices and axes](#maths-linear).
