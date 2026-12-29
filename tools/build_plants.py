#!/usr/bin/env python3
"""tools/plants.txt -> data/plants.json: machines that do not live from turning, in the same form as data/machines.json plus their manual, running values and texts of the drawn pieces."""
import json, re
from pathlib import Path
R = Path(__file__).parent.parent

def build(text):
    G, M, m = [], [], None
    for n, line in enumerate(text.splitlines(), 1):
        line = line.strip()
        if not line or line[0] == "#": continue
        k, rest = line[0], line[1:].strip(); c = [x.strip() for x in rest.split(" | ")]
        if k == "%": G.append({"id": c[0], "name": c[1], "text": c[2]})
        elif k == "@": m = {"id": c[0], "group": c[1], "name": c[2], "mass": c[3], "pace": c[4], "wiki": c[5], "rpm": 0, "drawn": False, "datasets": [], "learn": [], "find": [], "data": [], "frame": [], "parts": [], "man": {"parts": {}}}; M.append(m); assert c[1] in {g["id"] for g in G}, n
        elif k == "I": m["intro"] = rest
        elif k == "H": m["how"] = rest
        elif k == "X": m["examples"] = rest
        elif k == "D": m["hard"] = rest
        elif k == "O": m["hist"] = c
        elif k == "Q":
            kw, e = map(float, c[0].split()); *t, a, b = c[1].split(); db, where = c[3].split(" ", 1); *nm, unit, v, x = c[4].split()
            m["run"] = {"kw": [kw, e], "warm": [" ".join(t), float(a), float(b)], "vib": float(c[2]), "db": [int(db), where], "extra": [" ".join(nm), unit, float(v), float(x)], "up": float(c[5])}
        elif k == "E": m["man"]["energy"] = [x.strip() for x in rest.split(">")]
        elif k in "BSRTN": m["man"][dict(B="before", S="start", R="run", T="stop", N="never")[k]] = rest
        elif k == "L": m["learn"] = rest.split()
        elif k == "W": m["find"] = [x.strip() for x in rest.split(",")]
        elif k == "d": assert len(c) == 3 and c[1].startswith("http"), n; m["data"].append(c)
        elif k == "*": m["frame"].append(c)
        elif k == "-":
            i, name, pace, tone, what, calc, fails, found = c; q = dict(re.findall(r"(rpm|n)=([\d.]+)", tone)); w = re.sub(r"\s*(rpm|n)=[\d.]+", "", tone).split(" ", 2)
            p = {"id": i, "name": name, "pace": pace, "type": w[0], "hz": float(w[1]), "does": w[2] if len(w) > 2 else "", "rpm": float(q.get("rpm", 0)), "n": int(q.get("n", 1)), "fails": fails, "found": found}
            assert p["type"] in ("hum", "flow", "click", "quiet"), n; m["parts"].append(p); m["man"]["parts"][i] = [what, [x.strip() for x in calc.split(";")]]
        else: raise SystemExit(f"line {n}: {line[:60]}")
    for m in M:
        for k in ("intro", "how", "examples", "hard", "hist", "run"): assert k in m, (m["id"], k)
        for k in ("energy", "before", "start", "run", "stop", "never"): assert k in m["man"], (m["id"], k)
    return {"note": "Typical sizes for teaching, not data of one product.", "groups": G, "machines": M}

if __name__ == "__main__":
    D = build((R / "tools/plants.txt").read_text(encoding="utf-8")); (R / "data/plants.json").write_text(json.dumps(D, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8"); print(len(D["machines"]), "machines,", sum(len(m["parts"]) for m in D["machines"]), "parts")
