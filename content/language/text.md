# Texts from maintenance

Half of what people know about a machine is written in words: work orders, inspection reports, manuals. "Brg noisy, changed, ok now" holds the label that your vibration data needs. This page turns words into numbers.

[lab:textclass]

## From words to numbers in four steps

**1. Tokens.** Cut the text into words or pieces of words. Clean spelling and abbreviations: *brg*, *bearing* and *bearng* are one thing. In real work orders this step takes the most time.

**2. Counts.** One column per word, one row per text: the *bag of words*. The order is lost.

**3. Weights.** "The" is everywhere and says nothing. TF-IDF multiplies the count by the rarity:

$$ w(t,d)=\text{count}(t,d)\cdot\ln\frac{N}{n_t} $$

with $N$ texts, of which $n_t$ contain the word.

> **Worked example.** 1,000 work orders. "Bearing" is in 100 of them, "replaced" in 500. A note contains each once. "Bearing": $\ln10=2.30$. "Replaced": $\ln2=0.69$. The first word counts more than three times as much.

**4. Decide.** *Naive Bayes*, as in the lab, multiplies the chance of each word in each class. A linear model or a forest works as well. For short texts and a few hundred examples these are hard to beat.

## Words with a meaning: vectors

Counting cannot know that "noisy" and "loud" are related. **Word vectors** can: a model learns numbers for each word so that words with similar neighbours get similar numbers.

[lab:words]

$$ \cos(a,b)=\frac{a\cdot b}{\lVert a\rVert\,\lVert b\rVert} $$

## What it is used for

| Task | Input | Result |
|---|---|---|
| Labels for signals | "Replaced drive end bearing, inner ring cracked" | date and fault for the vibration record |
| Sorting | thousands of open orders | urgent, routine, duplicate |
| Finding cases | "whine at 40 Hz after overhaul" | similar reports from other sites |
| Failure statistics | ten years of reports | which part fails, how often, in which season |

## Try it

```python
import numpy as np, re
docs = ["bearing noisy replaced outer ring pitted", "seal leaking replaced seal", "bearing hot no grease regreased",
        "pump leaking at seal flange", "bearing vibration high inner ring cracked", "gasket and seal worn oil on floor"]
label = np.array([0, 1, 0, 1, 0, 1]); names = ["bearing", "leak"]
V = sorted({w for d in docs for w in d.split()}); ix = {w: i for i, w in enumerate(V)}
C = np.zeros((len(docs), len(V)))
for i, d in enumerate(docs):
    for w in d.split(): C[i, ix[w]] += 1
idf = np.log(len(docs) / (C > 0).sum(0)); W = C * idf
for w in ("bearing", "replaced", "cracked"): print(f"{w:9s} rarity {idf[ix[w]]:.2f}")

def ask(text):
    q = np.zeros(len(V))
    for w in re.findall("[a-z]+", text.lower()):
        if w in ix: q[ix[w]] += idf[ix[w]]
    s = W @ q / (np.linalg.norm(W, axis=1) * np.linalg.norm(q) + 1e-9)
    b = s.argmax(); print(f"'{text}' is most like '{docs[b]}' ({s[b]:.2f}): {names[label[b]]}")
ask("oil leaking near the seal"); ask("grinding noise, bearing very hot")
```

## Limits

- Notes are short, full of errors, and written by tired people. "OK" can mean repaired, or not looked at.
- What was replaced is not always what was broken.
- Reports can contain names. Remove them before you use the texts.
- The lab learned from our own clean descriptions. Real work orders are much harder.
