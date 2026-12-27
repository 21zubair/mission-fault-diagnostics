#!/usr/bin/env python3
"""Names and texts of the complete 3D assemblies in hangar/units.js. Writes data/units.json.  Run: python3 tools/build_units.py
A line is: id | name | how many | made of | what it does.   "== Group", "-- Component" and "@bearing id | name | rollers | what it carries" build the tree."""
import json
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
BEAR = [("o", "outer ring", "Hardened bearing steel", "Raceway in the housing. The loaded side tires first."), ("i", "inner ring", "Hardened bearing steel", "Sits tight on the shaft. Every point passes the load once per turn."),
        ("r", "rolling elements", "Hardened bearing steel", "Carry the load from ring to ring."), ("c", "cage", "Brass, steel or plastic", "Keeps the rolling elements apart.")]
UNITS = {}
MACHINES = {"windgear": ["wind", "floating"], "nacelle": ["wind", "floating"], "turbofan": ["airliner", "cargo", "bizjet", "awacs"], "helidrive": ["heli"], "cardrive": ["piston"]}   # where the hangar offers the assembly
exec((ROOT / "tools/units_text.py").read_text(encoding="utf-8"))


def read(uid, u):
    out, group, comp = [], "", ""
    for line in u["pieces"].strip().splitlines():
        line = line.strip()
        if not line: continue
        if line.startswith("== "): group, comp = line[3:], ""; continue
        if line.startswith("-- "): comp = line[3:]; continue
        a = [x.strip() for x in line.split("|")]
        if line.startswith("@bearing"):
            i, name, n, what = a[0].split()[1], a[1], int(a[2]), a[3]
            for k, part, made, text in BEAR:
                out.append(dict(id=i + k, name=f"{name}: {part}", text=(what + " " if k == "o" else "") + text, made=made, n=n if k == "r" else int(a[4]) if len(a) > 4 else 1, group=group, of=name))
            continue
        d = dict(id=a[0], name=a[1], text=a[4], made=a[3], n=int(a[2]), group=group)
        if comp: d["of"] = comp
        out.append(d)
    f = []
    for line in u["faults"].strip().splitlines():
        a = [x.strip() for x in line.strip().split("|")]
        f.append(dict(id=a[0], piece=a[1], name=a[2], kind=a[3].strip("*"), first=a[3].endswith("*"), what=a[4], why=a[5], see=a[6]))
    return dict(id=uid, unit=True, machines=MACHINES[uid], name=u["name"], text=u["text"], route=u["route"], pieces=[{k: v for k, v in p.items() if v} for p in out], faults=f)


if __name__ == "__main__":
    L = [read(k, u) for k, u in UNITS.items()]
    (ROOT / "data/units.json").write_text(json.dumps({"components": L}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    for c in L: print(c["name"], len(c["pieces"]), "named pieces,", sum(p["n"] for p in c["pieces"]), "single parts,", len(c["faults"]), "faults")
