# Features | Entropy by hand | Count the patterns, turn counts into chances, chances into one number.
import numpy as np
from math import factorial, log

x = [4, 7, 9, 10, 6, 11, 3]
m = 3
counts = {}
for i in range(len(x) - m + 1):
    window = x[i:i + m]
    pattern = tuple(np.argsort(window).tolist())          # which place holds the smallest, the middle, the largest?
    counts[pattern] = counts.get(pattern, 0) + 1
    print(window, "->", pattern)

total = sum(counts.values())
H = 0
for pattern, c in counts.items():
    p = c / total
    H -= p * log(p)
    print(f"{pattern}: {c} of {total}, p = {p:.2f}")
print("entropy:", round(H, 3), "  normalised:", round(H / log(factorial(m)), 3))
