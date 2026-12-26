# Foundation models and language models

The newest direction: train one large model on many machines without labels, then adapt it to yours with a few examples. The training game is simple. Hide parts of the signal and guess them.

[lab:mask]

New to this? Start with [attention](#language-attention), [BERT](#language-bert) and [large language models](#language-llm).

## Two families

**Signal foundation models** learn from raw vibration of many datasets, by filling in hidden patches or by pulling two views of the same signal together (contrastive learning). Examples in the [library](#research-library) are UniFault, TFC-MMFD and PhysFD.

**Language models** come in three roles:

- *Reader*: the signal is turned into tokens or text and the model names the fault.
- *Agent*: the model plans, and calls ordinary tools for spectra and envelopes. The numbers come from the tools.
- *Writer*: a classical method diagnoses, and the model explains it and drafts the maintenance report.

## What the evidence says so far

- Pretraining helps most when labels are few and the new machine is close to the old ones.
- Public vibration data is small next to text or images, and dominated by laboratory bearings. Physics-based simulation is one way to widen it.
- Language models produce fluent reasons for wrong answers. Recent work therefore checks every claim against the fault frequencies.
- General time-series models are not automatically good at vibration, where the information sits in fast, repeated impacts.

## Good questions to work on

1. What is the right token for vibration: a patch in time, a band, or one shaft turn?
2. How do you mix data at 5 and 100 kHz without throwing either away?
3. Does pretraining still help when no bearing is shared between training and test?
4. Which statements of an agent can be verified automatically?
