# Attention, by hand

To understand "it is hot", you must know what "it" is. Attention is the step in which each word looks at all the others and takes something from those that matter. BERT, GPT and the transformers for vibration signals are all built from it.

[lab:attcalc]

## Three roles for each word

Every word is turned into three vectors by three learned matrices:

- **Query** $q$: what am I looking for?
- **Key** $k$: what do I offer?
- **Value** $v$: what do I hand over?

$$ \text{Attention}(Q,K,V)=\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d}}\right)V $$

> **Worked example.** $d=2$, query $q=(1,0)$, keys $k_1=(1,0)$, $k_2=(0,1)$, $k_3=(1,1)$. Scores: 1, 0, 1. Divided by $\sqrt2$: 0.707, 0, 0.707. Exponentials: 2.03, 1, 2.03, sum 5.06. Shares: **40 %, 20 %, 40 %**. If the values are 10, 20 and 30, the result is $0.4\cdot10+0.2\cdot20+0.4\cdot30=20$.

**Why divide by $\sqrt d$?** With many dimensions the scores become large, softmax becomes a hard choice, and the slopes vanish. The division keeps learning alive.

## From attention to a transformer

One block has two parts, each with a shortcut around it and a normalisation:

1. **Several heads.** Four or twelve attentions side by side, each with its own matrices. One may follow grammar, another the subject.
2. **A small network** at every position, the same for all.

Attention does not know the order of its input. So a **position** is added to each word. For signals, a time or a shaft angle can take this place.

| | Looks at | Used for |
|---|---|---|
| Encoder ([BERT](#language-bert)) | all words, both directions | understand, sort, search |
| Decoder ([GPT](#language-llm)) | only the words before | write |
| Encoder and decoder | input fully, output backwards | translate, signal to text |

## Transformers for signals

A window of 4,096 samples is cut into pieces of, for example, 64 samples. Each piece is a "word". For pictures such as spectrograms, tiles take this role (vision transformer). A **conformer** mixes convolution, which is good at the ringing inside one piece, with attention, which sees that hits repeat across pieces.

**Cost.** Every piece looks at every other: 64 pieces need $64^2=4096$ comparisons, 4,096 single samples would need 16.8 million. This is why signals are cut into pieces.

## Try it

```python
import numpy as np
def softmax(s): e = np.exp(s - s.max(-1, keepdims=True)); return e / e.sum(-1, keepdims=True)
Q = np.array([[1., 0]]); K = np.array([[1., 0], [0, 1], [1, 1]]); V = np.array([[10.], [20], [30]])
A = softmax(Q @ K.T / np.sqrt(K.shape[1])); print("shares", A.round(3), "answer", (A @ V).round(2))

# the same on a real signal: which pieces of a window are alike?
from mission import recording
x, fs = recording("ov3"); x = x[8192:8192 + 2048]; P = np.abs(np.fft.rfft(x.reshape(-1, 64) * np.hanning(64)))
P = (P - P.mean(0)) / P.std(0); A = softmax(P @ P.T / np.sqrt(P.shape[1]))
i = np.abs(x).reshape(-1, 64).max(1).argmax(); print("piece with the hardest hit:", i, "looks at pieces", np.argsort(-A[i])[:5])
```

## Limits

A strong attention link is a hint, not a proof that this word was the reason. See [explainable AI](#ai-explainable).
