# Prognosis | Bearing life as a number | L10, reliability and the mean life.
from math import exp, log, gamma

C, P, p, rpm = 35_000, 3_500, 3, 1500              # load rating (N), load (N), exponent for balls, speed
L10 = (C / P) ** p                                 # million turns
hours = L10 * 1e6 / (60 * rpm)
print(f"L10 = {L10:.0f} million turns = {hours:,.0f} hours")

beta = 1.5                                         # shape of the Weibull law
eta = hours / (-log(0.9)) ** (1 / beta)            # 63.2 % have failed by then
print(f"eta = {eta:,.0f} h, mean life = {eta * gamma(1 + 1 / beta):,.0f} h")
for t in (5_000, 11_111, 20_000, 50_000):
    print(f"after {t:6,d} h: {exp(-(t / eta) ** beta):.1%} still run")
print(f"20 % more load: {hours / 1.2 ** p:,.0f} h")
