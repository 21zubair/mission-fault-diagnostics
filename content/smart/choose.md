# Which machine first?

Intelligent maintenance fails most often at the first step: somebody buys sensors for the machine that is easy to reach, not for the one that hurts.

[lab:fig kind=smart-choose]

## Step 1: what does a stop cost?

$$ c_f=\underbrace{h\cdot c_h}_{\text{lost production}}+\underbrace{c_{part}+c_{work}}_{\text{repair}}+\underbrace{c_{second}}_{\text{other parts broken}}+c_{safety} $$

> **Worked example.** Pump stands 6 hours at 1,500 per hour, bearing 300, work 700, shaft damaged 2,000: 12,000. The same bearing changed in a planned stop: 300 + 700 + 1,500 for one hour = 2,500.

## Step 2: how can it fail?

FMEA means: list the ways to fail, their effects, and give points.

| Part | Fault | S | O | D | S·O·D | What sees it |
|---|---|---|---|---|---|---|
| Bearing | outer ring spall | 7 | 5 | 6 | 210 | vibration, envelope |
| Seal | leak | 5 | 6 | 3 | 90 | eye, pressure |
| Coupling | misaligned | 5 | 5 | 5 | 125 | vibration at 2×, heat |
| Impeller | worn by cavitation | 6 | 4 | 7 | 168 | pressure, sound, power |
| Motor winding | short circuit | 8 | 2 | 7 | 112 | current, stray flux |

S: how bad. O: how often. D: how hard to find before it happens. The points are a talk between people, not a measurement. Two teams differ easily by 30 %. So use the list to sort, and look at every fault with S above 8 anyway.

## Step 3: which tasks for which fault?

Ask in this order. It is the core of RCM:

1. Is there a sign that can be measured early enough? → **watch it**
2. Does it fail after a known age? → **change by age**
3. Is it a hidden protection, such as a safety valve? → **test it regularly**
4. Is the failure harmless? → **let it run**
5. None of these, and dangerous? → **build it differently**

## Step 4: choose five machines

Take the five with the highest risk $\lambda c_f$ that also have a fault with a measurable sign. Five machines with good data teach more than fifty with bad data.
