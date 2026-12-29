# Build a small agent

Sixty lines are enough to see how an agent works. The tools are real. The "model" is a function you can replace by any language model.

[lab:fig kind=agents-build]

```python
"""A diagnosis agent. Replace choose() by a language model with tool calling."""
import json
import numpy as np
from scipy.signal import butter, hilbert, sosfiltfilt

FS = 12000
rng = np.random.default_rng(1)

def record(fault_hz):                                   # stands for your sensor
    x = 0.5 * rng.normal(size=4 * FS)
    if fault_hz:
        ring = np.exp(-np.arange(120) / 20) * np.sin(2 * np.pi * 3000 * np.arange(120) / FS)
        for t in np.arange(0, 3.9, 1 / fault_hz):
            i = int(t * FS); x[i:i + 120] += 2 * ring
    return x

# ---- tools: plain functions that return numbers ----
def statistics(state):
    x = state["x"]; s = x.std()
    return {"rms": round(float(np.sqrt((x ** 2).mean())), 2), "kurtosis": round(float((((x - x.mean()) / s) ** 4).mean()), 2)}

def fault_lines(state):
    sos = butter(4, [2000, 4000], "band", fs=FS, output="sos")
    env = np.abs(hilbert(sosfiltfilt(sos, state["x"]))); env -= env.mean()
    a = np.abs(np.fft.rfft(env * np.hanning(len(env)))); f = np.fft.rfftfreq(len(env), 1 / FS)
    fr, out = state["rpm"] / 60, {}
    for name, k in {"outer race": 3.05, "inner race": 4.95}.items():
        near = np.abs(f - k * fr) < 1.5; around = np.abs(f - k * fr) < 25
        out[name] = round(float(a[near].max() / np.median(a[around])), 1)
    return out

TOOLS = {"statistics": statistics, "fault_lines": fault_lines}

# ---- the part that decides: here rules, later a language model ----
def choose(memory):
    done = [m["tool"] for m in memory]
    if "statistics" not in done:
        return {"tool": "statistics", "why": "compare size and shape first"}
    if "fault_lines" not in done:
        return {"tool": "fault_lines", "why": "look for repeated hits"}
    lines = next(m["result"] for m in memory if m["tool"] == "fault_lines")
    best = max(lines, key=lines.get)
    if lines[best] < 8:
        return {"answer": "no evidence of damage", "evidence": lines}
    return {"answer": f"damage of the {best}", "evidence": lines}

def agent(state, limit=6):                              # the limit stops endless loops
    memory = []
    for _ in range(limit):
        step = choose(memory)
        if "answer" in step:
            return step, memory
        if step["tool"] not in TOOLS:                   # never call what is not allowed
            raise ValueError("unknown tool")
        memory.append({**step, "result": TOOLS[step["tool"]](state)})
    return {"answer": "stopped: ask a person"}, memory

for hz in (0, 3.05 * 25, 4.95 * 25):
    answer, memory = agent({"x": record(hz), "rpm": 1500})
    print(json.dumps(answer))
```

## Put a language model in

1. Describe each tool: name, what it does, inputs, outputs, one example.
2. Send the goal, the tool descriptions and the memory. The model returns the next call as JSON.
3. **Check the JSON** before you run it: known tool, sensible numbers.
4. Send the result back and repeat.
5. Keep everything in a log: each call, each result, each answer.

A model on your own computer keeps the data in the house. Recent work compares models that run locally for bearing diagnosis, for example [Shawon et al. 2026](https://doi.org/10.3390/computation14090220).

## Ten tools worth having

| Tool | Returns |
|---|---|
| `check_recording` | clipping, gaps, length |
| `spectrum_peaks` | ten strongest lines |
| `fault_lines` | height at each fault frequency |
| `order_spectrum` | lines in multiples of speed |
| `trend` | slope of RMS over weeks |
| `compare_healthy` | distance from the healthy state |
| `classify` | probabilities, with a warning for unknown data |
| `search_manual` | passages with page numbers |
| `history` | past repairs of this machine |
| `ask_person` | an answer, when evidence is missing |
