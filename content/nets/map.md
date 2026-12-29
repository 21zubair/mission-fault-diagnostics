# Which network for what?

CNN, RNN, LSTM, GRU, transformer, GCN: each network makes one assumption about the data. If the assumption fits, it needs few examples. If not, no amount of tuning helps.

[lab:netmap]

## Choose in four questions

1. **Is the pattern local and may it appear at any time?** Hits in vibration are. Take a [CNN](#nets-cnn).
2. **Does the order over a long time matter?** Wear, temperature, remaining life. Take a [GRU](#nets-gru), an [LSTM](#nets-lstm) or a [TCN](#nets-tcn).
3. **Do you have several sensors with a known relation?** Take a [graph network](#nets-gcn).
4. **Do you have only healthy data?** Take an [autoencoder](#nets-autoencoder).

With very much data, a [transformer](#nets-transformer) or [Mamba](#nets-mamba) can be better than all of these. With fewer than about a thousand windows, [ten good features and a random forest](#learning-machine-learning) are hard to beat.

## All networks use the same five ideas

| Idea | Formula | Meaning |
|---|---|---|
| Neuron | $y=\sigma(\mathbf w^\top\mathbf x+b)$ | weighted sum, then a bend |
| Loss | $L=-\ln p_{\text{true}}$ | how wrong is the answer? |
| Gradient | $\partial L/\partial w$ | in which direction does the error fall? |
| Step | $w\leftarrow w-\eta\,\partial L/\partial w$ | small change of each weight |
| Batch | a few windows at once | steadier steps |

You can do these steps by hand on [Learning, step by step](#learning-steps). To see all networks on the same data, go to [the race](#nets-race). For the data side, see [which dataset for which method](#datasets-match).

## What new methods have done so far

[lab:progress kind=deep]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). Learning rate, filter width and more, tried out: [parameter studies](#params-networks).
