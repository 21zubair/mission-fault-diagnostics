# Prognosis | A real wind turbine bearing | Fit a growing curve and ask when it reaches a limit.
import numpy as np
import matplotlib.pyplot as plt
from mission import wind_turbine

days, d = wind_turbine()
y = d["line"]                                      # height at the inner race frequency
today, limit = 40, 0.30
known = days <= today

slope, start = np.polyfit(days[known], np.log(y[known]), 1)
t = np.linspace(0, 60, 300)
reach = (np.log(limit) - start) / slope
print(f"growth {np.expm1(slope):.1%} per day, limit reached on day {reach:.0f}, so {reach - today:.0f} days left")

plt.figure(figsize=(8, 3.4))
plt.plot(days[known], y[known], "o", ms=4, label="known today")
plt.plot(days[~known], y[~known], "o", ms=4, alpha=.35, label="the future")
plt.plot(t, np.exp(start + slope * t), label="exponential fit")
plt.axhline(limit, color="tab:red", lw=1); plt.axvline(today, color="gray", lw=1, ls=":")
plt.ylim(0, 0.5); plt.legend(); plt.xlabel("Day"); plt.tight_layout(); plt.show()

# Try it: today = 25. How much can you trust the answer?
