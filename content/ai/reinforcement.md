# Reinforcement learning

Diagnosis says what is wrong. Someone still has to decide what to do and when. Reinforcement learning, or RL, learns such decisions by trying and by feeling the cost.

[lab:rl]

## The setting: a Markov decision process

- **State** $s$: what you know, for example the health level.
- **Action** $a$: run on, service, or replace.
- **Reward** $r$: production minus cost.
- **Transition** $P(s'\mid s,a)$: how the machine changes.
- **Discount** $\gamma<1$: later rewards count less.

The best value of a state satisfies the **Bellman equation**:

$$ V^*(s)=\max_a\left[r(s,a)+\gamma\sum_{s'}P(s'\mid s,a)\,V^*(s')\right] $$

If you know $P$, you can solve it by repeating this line until nothing changes. That is **value iteration**, the lower row of the lab.

## Q-learning: without a model

The agent knows nothing about wear. It keeps a table $Q(s,a)$ and corrects it after each step:

$$ Q(s,a)\leftarrow Q(s,a)+\alpha\Bigl[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\Bigr] $$

It tries a random action with probability $\varepsilon$, so that it finds better ones. **Deep Q-networks** replace the table by a network $Q_\theta(s,a)$, a stored memory of experience and a slowly moving copy of the network ([Mnih et al. 2015](https://doi.org/10.1038/nature14236)):

$$ L(\theta)=\mathbb E\Bigl[\bigl(r+\gamma\max_{a'}Q_{\theta^-}(s',a')-Q_\theta(s,a)\bigr)^2\Bigr] $$

**Policy gradient** methods learn the policy $\pi_\theta(a\mid s)$ itself: $\nabla J=\mathbb E[\nabla\ln\pi_\theta(a\mid s)\,A(s,a)]$.

## Two uses in this field

**Maintenance decisions.** The natural use: when to stop, what to replace, in which order to visit a wind farm. [Siraskar et al. 2023](https://doi.org/10.1007/s10462-023-10468-6) review RL for predictive maintenance.

**Fault diagnosis as a game.** The state is a signal, the action is a label, and the reward is +1 for a correct answer and −1 for a wrong one, for example [Ding et al. 2019](https://doi.org/10.1016/j.aei.2019.100977). Take care: here the action does not change the next state, so $\gamma\max Q$ adds nothing physical. The task is ordinary classification in another form. The reward can still be useful for rare faults, by giving them more weight, or for choosing which part of a signal to look at next.

## Why it is hard in practice

1. **Trials cost machines.** Agents need thousands of runs, so they learn in a simulator or a [digital twin](#ai-twin).
2. **The simulator is wrong somewhere**, and the agent will find that place and use it.
3. **Health is hidden.** You see vibration, not wear. Then the problem is partly observable, and the state is a belief $b(s)$.
4. **Rewards decide everything.** Forget the cost of a wrong stop, and the agent stops always.
