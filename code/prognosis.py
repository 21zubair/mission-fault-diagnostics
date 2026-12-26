"""From condition to remaining useful life (RUL). Needs numpy and scipy."""
import numpy as np
from scipy import stats
from scipy.optimize import curve_fit


# ---------- is a health indicator any good? ----------
def monotonicity(h):
    """1 when the indicator only rises or only falls."""
    d = np.diff(h)
    return abs((d > 0).sum() - (d < 0).sum()) / len(d)


def trendability(h):
    """Correlation with time."""
    return abs(np.corrcoef(np.arange(len(h)), h)[0, 1])


def prognosability(runs):
    """1 when all units fail at the same indicator level."""
    end, start = np.array([h[-1] for h in runs]), np.array([h[0] for h in runs])
    return float(np.exp(-end.std() / np.abs(end - start).mean()))


def smooth(h, span=10):
    """Exponential smoothing, causal: it never looks into the future."""
    a, out = 2 / (span + 1), np.array(h, float)
    for i in range(1, len(out)):
        out[i] = a * h[i] + (1 - a) * out[i - 1]
    return out


# ---------- model 1: extend the trend ----------
def exponential_rul(t, h, limit):
    """Fit h = c + a exp(b (t - now)) and solve for the time when it reaches the limit."""
    now, span = t[-1], t[-1] - t[0]
    model = lambda t, c, a, b: c + a * np.exp(b * (t - now))
    (c, a, b), _ = curve_fit(model, t, h, p0=[h[: len(h) // 4].mean(), max(h[-1] - h[0], 1e-3), 3 / span],
                             bounds=([-np.inf, 1e-9, 1e-6], [np.inf, np.inf, 1.0]), maxfev=20000)
    return max(0.0, np.log(max(limit - c, a) / a) / b)


# ---------- model 2: physics, crack growth ----------
def paris_life(a0, a_critical, C, m, stress_range, Y=1.0, steps=20000):
    """Cycles for a crack to grow from a0 to a_critical (metres). da/dN = C (dK)^m, dK = Y dS sqrt(pi a) in MPa sqrt(m)."""
    a = np.linspace(a0, a_critical, steps)
    dK = Y * stress_range * np.sqrt(np.pi * a)
    f = 1 / (C * dK ** m)
    return float(((f[1:] + f[:-1]) / 2 * np.diff(a)).sum())


# ---------- model 3: random walk with drift ----------
def wiener_rul(t, h, limit):
    """Wiener process. The time to reach the limit follows an inverse Gaussian law. Returns a scipy distribution."""
    dt, dh = np.diff(t), np.diff(h)
    drift = dh.sum() / dt.sum()
    var = ((dh - drift * dt) ** 2 / dt).mean()
    gap = limit - h[-1]
    if drift <= 0 or gap <= 0:
        return None
    mean, shape = gap / drift, gap ** 2 / var
    return stats.invgauss(mean / shape, scale=shape)


# ---------- model 4: particle filter ----------
def particle_rul(h, limit, particles=2000, noise=0.05, horizon=2000, seed=0):
    """h: damage above the healthy level. State = (damage, growth rate). Each particle is one possible story;
    those that explain the data survive."""
    rng = np.random.default_rng(seed)
    x = np.abs(h[:5].mean() + noise * rng.standard_normal(particles)) + 1e-3
    g = rng.uniform(0.0, 0.08, particles)
    for z in h[1:]:
        g = np.abs(g + 0.0005 * rng.standard_normal(particles))
        x = np.abs(x * (1 + g) + 0.002 * rng.standard_normal(particles)) + 1e-6
        w = np.exp(-0.5 * ((z - x) / noise) ** 2) + 1e-300
        i = np.searchsorted((w / w.sum()).cumsum(), (rng.random() + np.arange(particles)) / particles).clip(0, particles - 1)
        x, g = x[i], g[i]
    steps = np.full(particles, float(horizon))
    ok = (g > 1e-9) & (x > 0)
    steps[ok] = np.minimum(horizon, np.log(np.maximum(limit / x[ok], 1)) / np.log1p(g[ok]))
    return steps                                     # one remaining life per particle: a full distribution


# ---------- model 5: similar machines ----------
def similarity_rul(h, library, k=3):
    """Slide the current piece along the stored run-to-failure curves. The best matches vote with what they had left."""
    n, votes = len(h), []
    for ref in library:
        for s in range(0, len(ref) - n):
            votes.append((((ref[s: s + n] - h) ** 2).mean(), len(ref) - s - n))
    votes = sorted(votes)[: k * 5]
    w = np.array([1 / (d + 1e-9) for d, _ in votes])
    return float((w * [r for _, r in votes]).sum() / w.sum())


# ---------- how good was the forecast? ----------
def phm_score(true, predicted):
    """NASA score of the 2008 PHM challenge. Late forecasts cost more than early ones. 0 is perfect."""
    d = np.asarray(predicted, float) - np.asarray(true, float)
    return float(np.where(d < 0, np.exp(-d / 13) - 1, np.exp(d / 10) - 1).sum())


def alpha_lambda(true, predicted, alpha=0.2):
    """Share of forecasts inside the cone of plus or minus alpha around the true remaining life."""
    true, predicted = np.asarray(true, float), np.asarray(predicted, float)
    return float((np.abs(predicted - true) <= alpha * true).mean())


def coverage(true, low, high):
    """A 90 % interval should contain the truth in about 90 % of the cases."""
    return float(((np.asarray(true) >= low) & (np.asarray(true) <= high)).mean())


# ---------- when should we replace it? ----------
def best_replacement_age(shape, scale, planned, failure):
    """Weibull life. Cost per hour when replaced at age T: (planned R(T) + failure F(T)) / mean running time."""
    T = np.linspace(scale * 0.02, scale * 3, 4000)
    R = np.exp(-(T / scale) ** shape)
    up = np.concatenate([[0], np.cumsum((R[1:] + R[:-1]) / 2 * np.diff(T))]) + T[0]
    cost = (planned * R + failure * (1 - R)) / up
    i = int(cost.argmin())
    return T[i], cost[i], cost[-1]                   # best age, its cost rate, cost rate of "run to failure"


def simulate_run(life=300, seed=0, noise=0.05):
    """A health indicator: flat at first, then exponential growth up to 5 at the end of life."""
    rng = np.random.default_rng(seed)
    t = np.arange(life + 1)
    onset = 0.45 * life
    return 1 + 4 * np.where(t > onset, (np.exp(4 * (t - onset) / (life - onset)) - 1) / (np.exp(4) - 1), 0) + noise * rng.standard_normal(life + 1)


if __name__ == "__main__":
    runs = [simulate_run(l, s) for s, l in enumerate((240, 300, 330, 280, 360))]
    print(f"Health indicator: monotonicity {np.mean([monotonicity(smooth(r)) for r in runs]):.2f}, "
          f"trendability {np.mean([trendability(r) for r in runs]):.2f}, prognosability {prognosability(runs):.2f}")
    new, life = simulate_run(310, 99), 310
    print("\nNew bearing, true life 310 hours")
    print(" now  true   trend  particles (90 % range)  similar")
    for now in (220, 250, 280):
        h, t = new[: now + 1], np.arange(now + 1.0)
        p = particle_rul(h[-60:] - h[:100].mean(), 4.0)
        lo, mid, hi = np.quantile(p, [0.05, 0.5, 0.95])
        print(f"{now:4d}  {life - now:4d}  {exponential_rul(t[-60:], h[-60:], 5.0):6.0f}  {mid:6.0f} ({lo:.0f} to {hi:.0f})".ljust(41) + f"{similarity_rul(smooth(h)[-40:], [smooth(r) for r in runs]):7.0f}")
    N = paris_life(1e-3, 10e-3, 6.9e-12, 3.0, 150)
    print(f"\nCrack from 1 mm to 10 mm: {N:,.0f} load cycles; with 20 % more load {paris_life(1e-3, 10e-3, 6.9e-12, 3.0, 180):,.0f}")
    T, c, never = best_replacement_age(2.5, 1000, 1, 8)
    print(f"Replace at {T:.0f} h: cost rate {1000 * c:.2f} against {1000 * never:.2f} per 1000 h when run to failure")
