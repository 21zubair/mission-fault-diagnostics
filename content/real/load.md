# What load does

The same bearing, the same damage, only more load. These are real recordings. Move the slider and listen.

[lab:realload]

## What you can see

| | 25 lb | 300 lb |
|---|---|---|
| Outer race fault, kurtosis | 4.6 | 16.0 |
| Outer race fault, RMS | 0.8 g | 1.3 g |
| Fault frequency | 81 Hz | 81 Hz |

Values are means over windows of 168 ms. The **size** of everything changes. The **position** of the fault line does not. The change is not smooth either: from 25 to 150 lb kurtosis stays near 4.5, and only above that does it jump.

## Why?

**Harder impacts.** In a loaded contact the force follows Hertz: $Q=K\delta^{n}$ with $n=1.5$ for balls and about $1.1$ for rollers. More load means a stronger hit when a roller passes the edge.

**A larger loaded zone.** The load on the element at angle $\psi$ is

$$ Q(\psi)=Q_{max}\left[1-\frac1{2\epsilon}(1-\cos\psi)\right]^{n} $$

and zero where the bracket is negative. An outer race fault inside the zone is hit by every roller. An inner race fault moves through the zone once per turn, so its impacts come in groups. That makes the lines at $\pm f_r$ around BPFI.

**Stiffer structure.** The contact stiffness grows with load, so the resonance moves up a little.

**Less sliding.** At very light load the rollers slip, and the lines become broad.

## Not always louder

Kurtosis of the inner race fault stays between about 28 and 42 without a clear rule. Load, transfer path and the exact position of the damage work together. So **never use one alarm limit for all loads.**

## What to do in practice

1. Record load and speed with every vibration sample.
2. Compare only equal conditions, or [normalise within each condition](#multi-regimes).
3. Prefer features without unit and lines at calculated frequencies.
4. Test your model at loads it has never seen: [when the load changes](#real-shift).

## Load in other machines

| Machine | What changes with load |
|---|---|
| Gears | mesh tone and its harmonics grow; teeth bend more |
| Planetary gearbox | light load: planets rattle; heavy load: sharing improves |
| Induction motor | slip grows, so the broken bar lines move away from the supply line |
| Pump | away from the design flow: cavitation and swirl |
| Wind turbine | load and speed change every second |

> These recordings have limits. There is one bearing per fault, and the healthy one was recorded at 270 lb only. They show the effect of load, but they cannot prove how large it is in general.
