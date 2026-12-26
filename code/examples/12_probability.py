# Features | Chance and alarms | How often does a healthy machine cross a limit by accident?
import numpy as np
from scipy.stats import norm
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
x = rng.normal(0, 1, 100_000)
for k in (1, 2, 3, 4):
    theory = 2 * norm.sf(k)
    print(f"beyond {k} sigma: theory {theory:.5f}, counted {np.mean(abs(x) > k):.5f}, once in {1 / theory:,.0f} values")

print("\nOne value per minute with a 3 sigma limit gives", round(1440 * 2 * norm.sf(3), 1), "false alarms per day.")
plt.figure(figsize=(8, 3)); plt.hist(x, 120, density=True, alpha=.5)
g = np.linspace(-5, 5, 400); plt.plot(g, norm.pdf(g)); plt.axvline(3, color="tab:red"); plt.axvline(-3, color="tab:red")
plt.title("Healthy values and 3 sigma limits"); plt.tight_layout(); plt.show()
