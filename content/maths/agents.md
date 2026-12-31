# Mathematics of agentic AI

An agent reads, thinks, chooses a tool, looks at the answer and starts again. Behind it stand five small calculations.

[lab:agentmath]

## The five questions

| Question | Formula | Lesson |
|---|---|---|
| Which tool? | $P_i=e^{z_i/T}/\sum e^{z_j/T}$ | low temperature for maintenance |
| Many steps? | $p^n$ | short chains, a check after each step |
| Votes? | $\sum_{k>n/2}\binom nkp^k(1-p)^{n-k}$ | helps only if the answers are independent |
| Act or ask? | $\min_aE[\text{cost}(a)]$ | ask when the answer can change the action |
| Which page? | $\cos(q,d)$ | near in meaning is not the same as true |

## Planning: the equation of Bellman

An action now changes what is possible tomorrow. The value of a state is the best action, plus what follows:

$$V(s)=\max_a\Bigl[r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)\,V(s')\Bigr]$$

[Bellman wrote it in 1957](https://doi.org/10.1512/iumj.1957.6.56038). [Q-learning](https://doi.org/10.1007/BF00992698) finds the same answer by trying:

$$Q(s,a)\leftarrow Q(s,a)+\alpha\bigl[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\bigr]$$

## Try new things or use what works?

$$a=\arg\max_i\ \bar x_i+\sqrt{\frac{2\ln t}{n_i}}$$

The root is large for tools that were used rarely ([Auer and others 2002](https://doi.org/10.1023/A:1013689704352)). On a real machine "trying" may break something, so try in a simulation.

## From the papers

[Thinking and acting in turns](https://arxiv.org/abs/2210.03629), [looking things up before answering](https://arxiv.org/abs/2005.11401), [thinking step by step](https://arxiv.org/abs/2201.11903) and [voting over several thoughts](https://arxiv.org/abs/2203.11171). How an agent for machines is built: [Agents](#agents-idea).

> **For safety.** No formula here makes an agent reliable enough to stop or start a real machine alone. Give it rights to read, and let a person decide.
