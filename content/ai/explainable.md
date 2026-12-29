# Explainable AI

"Outer race fault, 98 %." Would you stop a turbine for that? Only if you can see why. Explainable AI, or XAI, shows which part of the input led to the answer.

[lab:shap]

Each bar says how much one feature pushed the answer up or down. The bars add up exactly to the result.

## Shapley values

The idea comes from game theory: how do you share a prize fairly among players who worked together? Here the players are features. The value of feature $j$ is its average contribution over all possible orders:

$$ \phi_j=\sum_{S\subseteq F\setminus\{j\}}\frac{|S|!\,(|F|-|S|-1)!}{|F|!}\Bigl[v(S\cup\{j\})-v(S)\Bigr],\qquad \sum_j\phi_j=f(x)-\mathbb E[f] $$

$v(S)$ is the mean output when only the features in $S$ are known. With six features there are $2^6=64$ groups, and the lab calculates all of them. With hundreds of features you need an approximation such as SHAP.

## Four families of explanations

| Family | Idea | Methods | Good for |
|---|---|---|---|
| Perturb | change the input and watch the output | Shapley values, LIME, occlusion | any model |
| Gradient | how sensitive is the output? | saliency, integrated gradients | networks |
| Activation | where did the network look? | Grad-CAM | convolutional networks |
| Built in | the model itself is readable | LDA weights, trees, physical layers | new designs |

**LIME** fits a simple linear model close to one sample ([Ribeiro et al. 2016](https://doi.org/10.1145/2939672.2939778)):
$\xi=\arg\min_{g}\mathcal L(f,g,\pi_x)+\Omega(g)$.

**Grad-CAM** weights the feature maps $A^k$ of the last layer by their mean gradient ([Selvaraju et al. 2017](https://doi.org/10.1109/iccv.2017.74)):

$$ \alpha_k=\frac1Z\sum_i\frac{\partial y^c}{\partial A_i^k},\qquad L=\text{ReLU}\Bigl(\sum_k\alpha_kA^k\Bigr) $$

**Built-in physics.** WaveletKernelNet replaces the first filters by wavelets whose scale and position are learned, so the filters can be read ([Li et al. 2022](https://doi.org/10.1109/tsmc.2020.3048950)).

## In fault diagnosis

An explanation is useful when it matches physics. If the network looks at the lines at BPFO and its harmonics, trust grows. If it looks at 50 Hz, the mains frequency, it has learned the rig. [Brito et al. 2022](https://doi.org/10.1016/j.ymssp.2021.108105) use explanations of an anomaly detector to find out which feature is unusual, without any fault labels.

## Take care

- Explanations describe the **model**, not the machine. A wrong model gets a clear explanation of its error.
- Two methods can give two different explanations for one answer.
- Features that depend on each other share or shift the credit.
- Test an explanation: remove the marked part of the signal. If the answer does not change, the explanation was wrong.

## What new methods have done so far

[lab:progress kind=trust]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps).
