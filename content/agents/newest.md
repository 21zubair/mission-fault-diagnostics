# Newest methods, 2025 to 2027

What is new in fault diagnosis, in ten directions. Each line names one or two papers to start with. Titles and years come from Crossref. We have read titles and, for some, abstracts, not every paper.

| Direction | The idea | Start with |
|---|---|---|
| **Agentic AI** | a language model plans and calls signal tools | [Chen et al. 2027](https://doi.org/10.1016/j.aei.2026.105205), [Zhu et al. 2026](https://doi.org/10.3390/app16189247) |
| **Language models for signals** | vibration as tokens, or features as words | [FD-MVLLM 2025](https://doi.org/10.1016/j.ymssp.2025.113226), [PHM-LLM 2027](https://doi.org/10.1016/j.neucom.2026.135551) |
| **Foundation models** | train once on many machines, adjust with a few labels | [UniFault](https://arxiv.org/abs/2504.01373), [RmGPT 2025](https://doi.org/10.1109/jiot.2025.3580823), [BearingFM 2024](https://doi.org/10.1016/j.ijpe.2024.109319) |
| **Knowledge graph + language model** | facts and causes, linked and searchable | [Miao et al. 2026](https://doi.org/10.1016/j.knosys.2025.114855), [Gao et al. 2026](https://doi.org/10.1016/j.eswa.2026.132027) |
| **State space models** | [Mamba](#nets-mamba) for long signals | list below |
| **KAN** | [learned curves](#nets-kan), readable | list below |
| **Diffusion** | [made signals](#nets-generative) for rare faults | list below |
| **Physics inside** | [known laws](#ai-physics) in network or loss | list below |
| **Zero-shot** | name a fault that was never in training, from its description | [Shen et al. 2027](https://doi.org/10.1016/j.aei.2026.105423) |
| **Cameras and event cameras** | vibration without touching | [Li et al. 2024](https://doi.org/10.1109/tii.2023.3262854) |

## How to read these papers

- **What was in the test?** Same bearing at another load is easy. Another machine is hard.
- **What was it compared with?** Ten features and a random forest should be in the table.
- **Is there code?** See [public codes](#code-public).
- **A warning from the field:** [Chen et al. 2026](https://doi.org/10.1109/access.2026.3690553) discuss where general time-series models do not fit motor data.

[lab:refs kind=llm+foundation+mamba+diffusion+pinn+zeroshot]

More subjects: [references by method](#research-refs). Used or still open? [The table with ticks and crosses](#tools-status).
