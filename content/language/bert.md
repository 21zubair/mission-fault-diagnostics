# BERT

BERT reads a whole sentence at once, in both directions. It learned language with one simple game: hide a word and guess it. Afterwards it can be trained with few examples to sort, search and mark maintenance texts.

[lab:bert]

This is not a drawing. It is a real, very small BERT that we trained on the text of this website, and it runs in your browser.

## How it learns

1. Take a sentence: *the outer ring sits still in the load zone*.
2. Hide about 15 % of the words: *the outer ring sits still in the* ▢ *zone*.
3. Let it guess. The error is $-\ln p(\text{load})$.
4. Correct all weights with [backpropagation](#learning-steps). Repeat with the next sentence.

Nobody has to label anything. The text is its own teacher.

> **Worked example.** The model gives "load" 25 %. Error: $-\ln0.25=1.39$. If it were sure (99 %): 0.01. If it had to choose blindly among 2,700 words: $\ln2700=7.9$.

## From guessing words to a useful tool

**Fine-tuning.** Remove the guessing layer, put a small classifier on top, and train with your labelled texts for a few rounds.

| Task | How | Example |
|---|---|---|
| Sort a text | Put a special word at the start; its vector stands for the sentence | order → bearing, seal, electric |
| Mark words (entities) | A class for each word | **[inner ring]** part, **[cracked]** fault, **[replaced]** action |
| Compare two texts | Distance of the sentence vectors | find the same fault at another site |
| Answer from a text | Mark the first and last word of the answer | "Which torque?" → "85 Nm" |

**Pieces of words.** Large models do not store whole words but pieces, so that *overtemperature* becomes *over + temperature* and even new words can be read. Ours stores whole words and is lost when it meets an unknown one.

**Trained for the field.** A BERT that has read manuals and reports knows that "race" is a ring. A general one thinks of cars.

## BERT for signals

The same game works with vibration: hide pieces of the signal and let the network fill them in. This is **masked signal modelling**; you can try it on the page about [foundation models](#learning-foundation-models).

## Is BERT better than counting words?

Not always. With a few hundred clean, short texts, [TF-IDF](#language-text) with a linear model is often just as good, a thousand times faster and easy to explain. BERT wins when the same thing is said in many different words. **Test both.**

## Try it

How sure must a model be? The error of the guessing game, with numbers.

```python
import numpy as np
scores = {"load": 3.1, "hot": 1.0, "contact": 1.6, "cold": -.5, "time": .2}
s = np.array(list(scores.values())); p = np.exp(s) / np.exp(s).sum()
for w, q in zip(scores, p): print(f"{w:8s} {q:6.1%}  error if this was the hidden word: {-np.log(q):.2f}")
print("perplexity of this guess:", round(float(np.exp(-(p * np.log(p)).sum())), 2), "words")
```

## Limits

- Our model has read about 80,000 words. The first large BERT read three billion. Ours shows **how** it works, not how good it can be.
- It guesses what is usual, not what is true.
- Its test was done on hidden sentences from the same website, so the language was familiar.
