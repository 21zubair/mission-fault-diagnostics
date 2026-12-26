# Large language models

A large language model does one thing: it guesses the next word, again and again. From this come summaries, answers, code, and also invented facts. Try a very small one and see both sides.

[lab:gpt]

## Four things to understand

**1. It writes what is probable.** After "the bearing" comes "is", not "bicycle". Probable is often true, but not always.

**2. Temperature.** The scores $s$ are divided by $T$ before they become chances:

$$ p_i=\frac{e^{s_i/T}}{\sum_je^{s_j/T}} $$

> **Worked example.** Scores 2 and 1. $T=1$: 73 % and 27 %. $T=0.5$: $e^4/(e^4+e^2)=88\,\%$. $T=2$: 62 %. Low: the same safe words. High: colourful, and more mistakes. For facts, keep it low.

**3. The prompt is the programme.** Say who it is, what it gets, what it must return, and when to say "I do not know". Two solved examples in the prompt often help more than a long explanation.

**4. It invents.** If the facts are missing, the most probable words are written all the same. The cure is to give it the facts.

## Answer with sources: retrieval (RAG)

First search your own documents. Then put the best passages into the prompt, with the order to use nothing else.

[lab:retrieve]

If the search finds nothing, the answer must be "I do not know". A system that never says so is not safe.

## Four roles in machine health

| Role | Does | Must be checked by |
|---|---|---|
| Reader | turns reports into tables: part, fault, action, date | samples read by a person |
| Searcher | finds manual pages and similar cases, with source | the link to the page |
| Writer | drafts the report from a finished diagnosis | the engineer who signs |
| Agent | plans, and calls tools: spectrum, envelope, bearing table | the tools: **numbers come from tools, never from the model** |

## Making a model yours

| Way | Effort | When |
|---|---|---|
| Better prompt | minutes | always first |
| Retrieval | days | facts change, sources are needed |
| Fine-tuning with LoRA | days, some hundred good examples | a fixed form or a special language |
| Training from nothing | very large | almost never |

**LoRA** leaves the large matrix $W$ as it is and learns a small correction $W+AB$, where $A$ and $B$ are thin. A matrix of $4096\times4096$ has 16.8 million numbers. With thickness 8, $A$ and $B$ together have $2\cdot4096\cdot8=65{,}536$: 0.4 %.

## Can it read vibration?

Not directly. Ways that are being studied: turn the signal into features and words ("kurtosis 9.2, line at 81 Hz"), train a small adapter that turns pieces of signal into "words" for the model, or let the model only call classical tools. Research from Xi'an works on these as well: choose the topic *Language models* [on this page](#research-xian).

## How to test one

1. Collect 50 real questions with answers from your experts.
2. Count: right, wrong, "I do not know". **Wrong and sure** is the worst kind.
3. Check every number and every source.
4. Ask the same question five times. Does the answer change?
5. Ask about a machine that does not exist. It must refuse.

## Limits

- A fluent explanation is not a correct one.
- Company data may leave the company. Clarify this first.
- Never let it alone decide about safety.
- Our little model has 400 thousand weights and has read one website. Judge the principle by it, not the state of the art.
