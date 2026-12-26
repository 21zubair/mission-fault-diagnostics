# Research from Xi'an

Several well-known groups in machine health research work in Xi'an. Northwestern Polytechnical University (NPU) works on aircraft, ships and space; Xi'an Jiaotong University (XJTU) on general machinery, wind and aero engines. This page collects their open datasets and more than 300 papers.

## Open datasets

[view:xiandata]

**Before you use one:** none of these pages states a formal licence that we could find. Cite the paper of the authors in any case. For the NWPU life test, the page of the paper says that the data are released, but gives no download address; ask the authors.

## Which one for which question?

| Question | Dataset | Why |
|---|---|---|
| How long will a bearing last? | XJTU-SY | 15 bearings run to natural failure |
| How does a whole gearbox die? | NWPU gearbox life test | three gearbox types from healthy to failure |
| Gear fault or bearing fault? | XJTU gearbox | nine conditions in one planetary gearbox |
| How deep is the crack? Which sensor sees it? | XJTU spur gear | four crack depths, twelve sensors |
| What if the speed changes? | SQV run-up | from 0 to 3000 rpm and back, with speed pulses |

## Papers

[view:xian]

## Three lines of work to know

**Entropy and complexity (NPU, group of Yongbo Li).** Turn the disorder of a signal into features that need few samples: symbolic, diversity and fuzzy entropy, over several scales and branches. Start with the [review of 2018](https://doi.org/10.1109/ACCESS.2018.2873782), then our page on [multiscale entropy](#features-multiscale).

**Deep, transfer and generative learning (NPU, group of Hongkai Jiang).** Autoencoders and deep belief networks since 2015, later domain adaptation, generated faults and reinforcement learning. Start with the [autoencoder paper of 2017](https://doi.org/10.1016/j.ymssp.2017.03.034).

**Big data, remaining life and graph networks (XJTU, groups of Yaguo Lei, Xuefeng Chen and Ruqiang Yan).** Start with the [review and roadmap of 2020](https://doi.org/10.1016/j.ymssp.2019.106587), the [review on prognostics of 2018](https://doi.org/10.1016/j.ymssp.2017.11.016) and the [guideline for graph networks of 2022](https://doi.org/10.1016/j.ymssp.2021.108653).

## How this list was made

The papers were found in the Crossref register by the exact names of eight researchers and by words about machines and faults, on 27 December 2026. Title, authors, journal and year come from that register. The topic was assigned by words in the title.

## Limits

- The list is not complete. It follows a few names; many other people in Xi'an do good work.
- We did not check the address of every author. A few researchers have moved, and some papers may have been written elsewhere.
- Inclusion says nothing about quality. Read the paper, and check how the data were split: [honest evaluation](#learning-evaluation).
