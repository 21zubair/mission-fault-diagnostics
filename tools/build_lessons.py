#!/usr/bin/env python3
"""tools/lessons.txt -> data/lessons.json. Machines without an own lesson get one from their manual (hangar/brief.js, steps)."""
import json
from pathlib import Path
R = Path(__file__).parent.parent
def build(text, parts):
    L, cur = {}, None
    for n, line in enumerate(text.splitlines(), 1):
        if not line.strip() or line[0] == "#": continue
        if line[0] == "@": cur = line[1:].strip(); assert cur in parts, (n, cur); L[cur] = []; continue
        c = [x.strip() for x in (line.rstrip() + " ").split("|")]; assert len(c) == 6, (n, len(c), line[:60]); ph, s, p, do, why, eq = c
        assert ph in ("before", "start", "run", "stop", "never") and 0 <= float(s) <= 1 and (p == "-" or p in parts[cur]), (n, ph, s, p)
        q = {"ph": ph, "s": float(s), "do": do}
        if p != "-": q["part"] = p
        if why: q["why"] = why
        if eq: q["eq"] = [x.strip() for x in eq.split(";")]
        L[cur].append(q)
    return {"lessons": L}
if __name__ == "__main__":
    P = {m["id"]: {p["id"] for p in m["parts"]} for f in ("machines", "plants") for m in json.loads((R / f"data/{f}.json").read_text(encoding="utf-8"))["machines"]}
    D = build((R / "tools/lessons.txt").read_text(encoding="utf-8"), P); (R / "data/lessons.json").write_text(json.dumps(D, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8"); print(len(D["lessons"]), "lessons,", sum(map(len, D["lessons"].values())), "steps")
