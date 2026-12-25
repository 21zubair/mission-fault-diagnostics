# Mode decomposition

A gearbox signal is a mixture. Decomposition methods split it into parts that each have one centre frequency, without fixing the bands beforehand.

[lab:vmd]

## The family

| Method | Idea | Known weakness |
|---|---|---|
| EMD (1998) | peel off the fastest oscillation again and again | mode mixing, no mathematical optimum |
| EEMD, CEEMDAN | average over many copies with added noise | slow, more parameters |
| LMD, ITD | envelope-based relatives of EMD | end effects |
| VMD (2014) | find $K$ narrow bands together by optimisation | you must choose $K$ and $\alpha$ |
| EWT | build wavelets on the measured spectrum | needs a clear spectrum |
| Multivariate VMD | common centre frequencies over all channels | cost grows with channels |

## VMD in one line

$$\min_{\{u_k\},\{\omega_k\}} \sum_k \left\| \partial_t\!\left[\left(\delta(t)+\tfrac{j}{\pi t}\right) * u_k(t)\right] e^{-j\omega_k t}\right\|_2^2 \quad \text{with} \quad \sum_k u_k = x$$

In words: find modes that add up to the signal, each as narrow as possible around its own centre. The parameter $\alpha$ sets how narrow. The lab runs the real algorithm in your browser.

## Choosing the parameters

Many papers let an optimiser (particle swarm, whale, sparrow and so on) pick $K$ and $\alpha$ by minimising envelope entropy or maximising kurtosis. Three cautions:

- Tune on training data only. Tuning on the test records is a form of [leakage](#learning-evaluation).
- Report the search range, the cost and the variation over repeated runs.
- Include a plain band-pass filter as a baseline. It is often close.
