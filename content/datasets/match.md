# Which dataset for which method?

A method can only show what it can do if the data fits. A graph network needs several sensors, an LSTM a history, a model for remaining life a run to failure.

[lab:match]

## How the signs are given

The rules are simple and our own judgement. They look at the facts in the [catalogue](#datasets-catalogue): kinds of signals, number of channels, changing speed or load, how the faults were made, whether test pieces can be kept apart, size, and whether the machine ran to failure.

| Method | What the data must have |
|---|---|
| Envelope, fault frequencies | fast sampling, known bearing and speed |
| CNN | many windows of a raw waveform |
| RNN, LSTM, GRU | an order in time that matters: histories, changing conditions |
| Transformer, foundation models | much data, or a model trained elsewhere |
| GCN, GAT | several sensors, or a good reason for the links |
| Transfer, domain generalisation | the same faults at several speeds, loads or machines |
| Only healthy known | long healthy recordings, natural faults |
| Remaining useful life | several runs to failure |

**Before you download:** test your own copy with the [dataset checker](#tools-checker), then load it into the [workbench](#tools-workbench).
