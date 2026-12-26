#!/usr/bin/env python3
"""Check data files and pages. Run before you push: python tools/validate.py [--links]"""
import json, re, sys, urllib.request
from pathlib import Path

root = Path(__file__).resolve().parent.parent
read = lambda p: json.loads((root / p).read_text(encoding="utf-8"))
errors, topics, papers, data = [], read("data/topics.json"), read("data/papers.json"), read("data/datasets.json")
need = lambda c, m: None if c else errors.append(m)

for kind, items in (("paper", papers["papers"]), ("dataset", data["datasets"])):
    seen = set()
    for x in items:
        need(x["id"] not in seen, f"{kind} id used twice: {x['id']}")
        seen.add(x["id"])
        need(x["url"].startswith("https://"), f"{kind} {x['id']}: link must start with https://")
        need(1900 < x["year"] < 2100, f"{kind} {x['id']}: year {x['year']}")
for p in papers["papers"]:
    need(p["title"], f"paper {p['id']}: no title")
    for t in p["topics"]:
        need(t in papers["topics"], f"paper {p['id']}: unknown topic {t}")
latest = read("data/latest.json")["papers"]
need(len({p["url"].lower() for p in latest}) == len(latest), "latest.json: a paper is listed twice")
for p in latest:
    need(p["title"] and p["url"].startswith("https://"), f"new paper {p['title']}: title or link")
    need(re.fullmatch(r"\d{4}-\d\d-\d\d", p["date"]), f"new paper {p['title']}: date {p['date']}")
    need(set(p["topics"]) <= set(papers["topics"]), f"new paper {p['title']}: unknown topic")
ids = {d["id"] for d in data["datasets"]}
labs = set(re.findall(r"define\('([\w-]+)'", "".join(f.read_text(encoding="utf-8") for f in (root / "assets/js/labs").glob("*.js")))) | {"spectrogram", "orders"}
routes = {f"{s['id']}-{t['id']}" for s in topics["sections"] for t in s["topics"]}
machine_ids = {m["id"] for m in read("data/machines.json")["machines"]}
types = read("data/types.json")
models = (root / "assets/js/anatomy/types.js").read_text(encoding="utf-8")
icons = (root / "assets/js/art.js").read_text(encoding="utf-8")
for kind, g in types.items():
    for x in g["types"]:
        need(re.search(rf"^  {x['id']}\(\) {{", models, re.M), f"types {kind}/{x['id']}: no 3D model")
        need(all(len(r) == 4 for r in x["faults"]), f"types {kind}/{x['id']}: a fault needs four texts")
listed = [i for g in topics["groups"] for i in g["sections"]]
need(sorted(listed) == sorted(s["id"] for s in topics["sections"]), "topics.json: groups and sections do not match")
mfpt = read("data/real/mfpt.json")
for r in mfpt["records"]:
    need((root / "data/real/mfpt" / (r["id"] + ".wav")).exists(), f"missing recording {r['id']}")
for s in topics["sections"]:
    for t in s["topics"]:
        need(re.search(rf"[ {{]'?{t['id']}'?: \(\) =>", icons), f"no icon for {t['id']}")
        for k in t["related"].get("topics", []):
            need(k in papers["topics"], f"{t['id']}: unknown paper topic {k}")
        page = root / "content" / s["id"] / (t["id"] + ".md")
        need(page.exists(), f"missing page {page}")
        for k in t["related"].get("papers", []):
            need(k in {p["id"] for p in papers["papers"]}, f"{t['id']}: unknown paper {k}")
        for d in t["related"].get("datasets", []):
            need(d in ids, f"{t['id']}: unknown dataset {d}")
        if page.exists():
            text = page.read_text(encoding="utf-8")
            for r in re.findall(r"\]\(#([\w-]+)\)", text):
                need(r in routes or r.removeprefix("machine-") in machine_ids, f"{page}: broken link #{r}")
            for a, b in re.findall(r"^\[lab:([\w-]+) kind=([\w-]+)\]", text, re.M):
                need(a != "gallery" or b in types, f"{page.name}: unknown kind {b}")
            for l in re.findall(r"^\[lab:([\w-]+)", text, re.M):
                need(l in labs, f"{page.name}: unknown lab {l}")

fleet = read("data/machines.json")
art = (root / "assets/js/art.js").read_text(encoding="utf-8")
faults = {f["id"] for f in fleet["faults"]}
for m in fleet["machines"]:
    need(re.search(rf"^    {m['id']}: \(\)", art, re.M), f"machine {m['id']}: no drawing in art.js")
    for d in m["datasets"]:
        need(d in ids, f"machine {m['id']}: unknown dataset {d}")
    for r in m["learn"]:
        need(r in routes, f"machine {m['id']}: unknown page {r}")
    for p in m["parts"]:
        need(p["fault"] in faults, f"machine {m['id']}: unknown fault {p['fault']}")

anatomy = read("data/anatomy.json")
for c in anatomy["components"]:
    parts, groups = {p["id"] for p in c["parts"]}, {g["id"] for g in c["groups"]}
    for f in c["faults"]:
        need(f["part"] in parts, f"anatomy {c['id']}/{f['id']}: unknown part {f['part']}")
        need(f["group"] in groups, f"anatomy {c['id']}/{f['id']}: unknown group {f['group']}")

if "--links" in sys.argv:
    for x in papers["papers"] + data["datasets"]:
        try:
            req = urllib.request.Request(x["url"], headers={"User-Agent": "Mozilla/5.0 (link check)"})
            urllib.request.urlopen(req, timeout=30).close()
        except Exception as e:
            if getattr(e, "code", 0) in (404, 410) or not hasattr(e, "code"):  # 403 usually means "no robots", not a dead link
                print("CHECK LINK", x["id"], x["url"], e)

print("\n".join(errors) or f"OK: {len(fleet['machines'])} machines, {len(papers['papers'])} papers, {len(latest)} new papers, {len(data['datasets'])} datasets, {len(routes)} pages, {sum(len(c['faults']) for c in anatomy['components'])} 3D faults, {sum(len(g['types']) for g in types.values())} component types")
sys.exit(bool(errors))
