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
for s in topics["sections"]:
    for t in s["topics"]:
        page = root / "content" / s["id"] / (t["id"] + ".md")
        need(page.exists(), f"missing page {page}")
        for d in t["related"].get("datasets", []):
            need(d in ids, f"{t['id']}: unknown dataset {d}")
        if page.exists():
            text = page.read_text(encoding="utf-8")
            for r in re.findall(r"\]\(#([\w-]+)\)", text):
                need(r in routes, f"{page.name}: broken link #{r}")
            for l in re.findall(r"^\[lab:([\w-]+)", text, re.M):
                need(l in labs, f"{page.name}: unknown lab {l}")

for l in read("data/programme.json")["levels"]:
    for r, _ in l["steps"]:
        need(r in routes, f"course: unknown page {r}")

fleet = read("data/machines.json")
art = (root / "assets/js/art.js").read_text(encoding="utf-8")
wires = "".join((root / "hangar" / f).read_text(encoding="utf-8") for f in ("air.js", "sea-land-energy.js", "industry-home.js"))
anatomy = read("hangar/anatomy.json")
faults = {f["id"] for f in fleet["faults"]}
for m in fleet["machines"]:
    if m.get("drawn", True):
        need(re.search(rf"^    {m['id']}: \(\)", art, re.M), f"machine {m['id']}: no drawing in art.js")
    need(re.search(rf"^  {m['id']}\(m\)", wires, re.M), f"machine {m['id']}: no 3D model in hangar/")
    need((root / "hangar/thumbs" / f"{m['id']}.webp").exists(), f"machine {m['id']}: no picture in hangar/thumbs")
    need(m["id"] in anatomy, f"machine {m['id']}: no text in hangar/anatomy.json")
    for d in m["datasets"]:
        need(d in ids, f"machine {m['id']}: unknown dataset {d}")
    for r in m["learn"]:
        need(r in routes, f"machine {m['id']}: unknown page {r}")
    for p in m["parts"]:
        need(p["fault"] in faults, f"machine {m['id']}: unknown fault {p['fault']}")

if "--links" in sys.argv:
    for x in papers["papers"] + data["datasets"]:
        try:
            req = urllib.request.Request(x["url"], headers={"User-Agent": "Mozilla/5.0 (link check)"})
            urllib.request.urlopen(req, timeout=30).close()
        except Exception as e:
            if getattr(e, "code", 0) in (404, 410) or not hasattr(e, "code"):  # 403 usually means "no robots", not a dead link
                print("CHECK LINK", x["id"], x["url"], e)

print("\n".join(errors) or f"OK: {len(fleet['machines'])} machines, {len(papers['papers'])} papers, {len(latest)} new papers, {len(data['datasets'])} datasets, {len(routes)} pages")
sys.exit(bool(errors))
