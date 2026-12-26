# First steps | Functions | Write a calculation once and use it for every speed.
from math import cos, radians

def bearing(n, d, D, rpm, angle=0):
    fr = rpm / 60
    g = d / D * cos(radians(angle))
    return n / 2 * fr * (1 - g), n / 2 * fr * (1 + g)

print("  rpm    BPFO    BPFI")
for rpm in range(600, 3001, 600):
    outer, inner = bearing(9, 7.94, 39.04, rpm)
    print(f"{rpm:5d} {outer:7.1f} {inner:7.1f}")
