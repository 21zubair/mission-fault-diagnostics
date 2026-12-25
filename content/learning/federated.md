# Federated learning

Every wind farm has a few faults of its own and may not share its data. Federated learning trains one model without moving the raw signals. This lab really trains one in your browser.

[lab:fedavg]

## FedAvg

1. The server sends the model $w$ to the clients.
2. Client $k$ trains on its own $n_k$ samples for a few steps and returns $w_k$.
3. The server averages, weighted by data size, and repeats:

$$w \leftarrow \sum_{k} \frac{n_k}{n}\, w_k$$

## What makes it hard for machines

- **Clients differ.** One farm has only bearing faults, another only gear faults. This is called non-IID data, and it makes local models drift apart. More local steps save traffic and increase the drift.
- **Machines differ.** Other gearboxes, sensors and sampling rates. Harmonise inputs first, see [heterogeneous data](#datasets-heterogeneous).
- **Clients drop out**, have slow links or little memory.

Answers include a penalty for moving far from the shared model (FedProx), correction terms (SCAFFOLD), private last layers (personalised learning) and sharing class averages, called prototypes.

## What it does and does not protect

Raw signals stay on site. That is useful, but it is **not** a proof of privacy: weights and features can reveal information about the data. Real protection needs secure aggregation or differential privacy, which cost accuracy or time. Write "keeps raw data local" unless you have shown more.

## Count communication correctly

Report bytes per round, in both directions, times the number of rounds, and compare like with like. If clients send feature vectors once instead of weights every round, multiply by the number of windows. That is a different design, closer to pooling features centrally, and should be named as such.
