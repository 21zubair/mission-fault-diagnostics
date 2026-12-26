# Advanced | Reinforcement learning | Learn by trial when to repair.
import numpy as np

rng = np.random.default_rng(0)
states = ["good", "worn", "bad", "broken"]
worse = [0.10, 0.20, 0.35]                         # chance to get worse in a week
Q = np.zeros((4, 2))                               # value of [wait, repair] in each state

for episode in range(6000):
    s, rate = 0, 0.1
    for week in range(60):
        a = rng.integers(2) if rng.random() < 0.1 else int(Q[s].argmax())
        if s == 3:   a, reward, new = [0, 1], -250, 0   # broken: no choice, expensive repair
        elif a == 1: reward, new = -15, 0          # planned repair
        else:        reward, new = 1, s + (rng.random() < worse[s])
        Q[s, a] += rate * (reward + 0.95 * Q[new].max() - Q[s, a])
        s = new

for s in range(3):
    print(f"{states[s]:6s} wait {Q[s, 0]:7.1f}   repair {Q[s, 1]:7.1f}   ->", ["wait", "repair"][Q[s].argmax()])
