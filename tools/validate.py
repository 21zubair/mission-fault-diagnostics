#!/usr/bin/env python3
"""Check data files and pages. Run before you push: python tools/validate.py [--links]"""
import json, re, sys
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
calls, robot = read("data/calls.json"), read("data/latest.json")
for c in calls["items"] + robot.get("calls", []):
    need(c["n"] and c["kind"] in ("conf", "issue") and re.match(r"https?://", c["u"]) and all(re.fullmatch(r"\d{4}-\d\d-\d\d", x["d"]) and x["w"] for x in c["dates"]) and (c["dates"] or c.get("wait")), f"call {c['n']}")
need(len({c["u"] + c["n"] for c in calls["items"]}) == len(calls["items"]), "calls.json: a call is listed twice")
events = read("data/events.json")
for e in events["items"]:
    ok = e["n"] and e["k"] in ("web", "course", "school", "meet") and e["cost"] in ("free", "paid", "ask") and e["u"].startswith("https://") and e["t"] and e["by"]
    ok = ok and (e.get("wait") if not e.get("start") else re.fullmatch(r"\d{4}-\d\d-\d\d", e["start"]) and e.get("end", e["start"]) >= e["start"])
    ok = ok and (e["k"] != "web" or re.fullmatch(e["start"] + r"T\d\d:\d\d:00[+-]\d\d:\d\d", e.get("at", "")))
    need(ok, f"events.json: {e['n']}")
need(len({e["n"] for e in events["items"]}) == len(events["items"]), "events.json: an event is listed twice")
for d in robot.get("datasets", []):
    need(d["title"] and d["url"].startswith("https://") and re.fullmatch(r"\d{4}-\d\d-\d\d", d["date"]), f"new dataset {d['title']}")
latest = robot["papers"]
changes = read("data/changes.json")
feeds = read("data/feeds.json")
need(len({f["id"] for f in feeds}) == len(feeds) and all(f["u"].startswith("https://") and f["n"] and f["m"] and f["k"] for f in feeds), "feeds.json")
need(set(robot.get("news", {})) <= {f["id"] for f in feeds} and all(len(x) == 3 and x[1].startswith("https://") for L in robot.get("news", {}).values() for x in L), "latest.json: news")
need(len({p["url"].lower() for p in latest}) == len(latest), "latest.json: a paper is listed twice")
for p in latest:
    need(p["title"] and p["url"].startswith("https://"), f"new paper {p['title']}: title or link")
    need(re.fullmatch(r"\d{4}-\d\d-\d\d", p["date"]), f"new paper {p['title']}: date {p['date']}")
    need(set(p["topics"]) <= set(papers["topics"]), f"new paper {p['title']}: unknown topic")
ids = {d["id"] for d in data["datasets"]}
labs = set(re.findall(r"define\('([\w-]+)'", "".join(f.read_text(encoding="utf-8") for f in (root / "assets/js/labs").glob("*.js")))) | {"spectrogram", "orders"}
routes = {f"{s['id']}-{t['id']}" for s in topics["sections"] for t in s["topics"]}
machine_ids = {m["id"] for m in read("data/machines.json")["machines"]}
plants = read("data/plants.json"); every_id = machine_ids | {m["id"] for m in plants["machines"]}
types = read("data/types.json")
models = (root / "assets/js/anatomy/types.js").read_text(encoding="utf-8")
icons = (root / "assets/js/art.js").read_text(encoding="utf-8")
for kind, g in types.items():
    for x in g["types"]:
        need(re.search(rf"^  {x['id']}\(\) {{", models, re.M), f"types {kind}/{x['id']}: no 3D model")
        need(all(len(r) == 4 for r in x["faults"]), f"types {kind}/{x['id']}: a fault needs four texts")
mats = json.loads((root / "data/materials.json").read_text(encoding="utf-8")); mat_items = [i for t in mats["tree"] for g in t["groups"] for i in g["items"]]; comp_ids = {c["id"] for c in json.loads((root / "data/components.json").read_text(encoding="utf-8"))["components"]}
need(len({i["id"] for i in mat_items}) == len(mat_items), "materials.json: an id is used twice")
for i in mat_items: need(set(i["comp"]) <= comp_ids and i.get("src", "ti") in mats["sources"] and i["rho"] > 0, f"materials.json: {i['id']}: unknown component or source")
listed = [i for g in topics["groups"] for i in g["sections"]]
need(sorted(listed) == sorted(s["id"] for s in topics["sections"]), "topics.json: groups and sections do not match")
known = {p['id'] for p in papers['papers']}
methods = read("data/methods.json")
for m in methods["methods"]:
    need(m["page"] in {f"{s['id']}-{t['id']}" for s in topics["sections"] for t in s["topics"]}, f"method {m['name']}: unknown page {m['page']}")
    need(m.get("paper") is None or m["paper"] in known, f"method {m['name']}: unknown paper")
feats = read("data/features.json")
in_tree = [i for c in feats["tree"] for g in c["subs"] for i in g["ids"]]
need(sorted(in_tree) == sorted(f["id"] for f in feats["items"]), "features.json: every feature must stand in exactly one group of the tree")
need(all(f.get("ref") is None or f["ref"] in feats["refs"] for f in feats["items"]), "features.json: unknown source")
need(all(c["page"] in routes for c in feats["tree"]), "features.json: a category leads to an unknown page")
cases = read("data/cases.json")["cases"]
for c in cases:
    need(set(c["machines"]) <= machine_ids, f"case {c['id']}: unknown machine")
    need(c["sources"] and all(x["url"].startswith("https://") for x in c["sources"]), f"case {c['id']}: no source")
need(set(read("data/history.json")) == machine_ids, "history.json does not match the machines")
mfpt = read("data/real/mfpt.json")
for r in mfpt["records"]:
    need((root / "data/real/mfpt" / (r["id"] + ".wav")).exists(), f"missing recording {r['id']}")
for s in topics["sections"]:
    for t in s["topics"]:
        need(re.search(rf"[ {{]'?({s['id']}-)?{t['id']}'?: (\(\) =>|'[a-z-]+')", icons), f"no icon for {s['id']}-{t['id']}")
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
                need(r in routes or r.removeprefix("machine-") in every_id or r.removeprefix("manual-") in every_id, f"{page}: broken link #{r}")
            for a, b in re.findall(r"^\[lab:([\w-]+) kind=([\w-]+)\]", text, re.M):
                need(a != "gallery" or b in types, f"{page.name}: unknown kind {b}")
            for l in re.findall(r"^\[lab:([\w-]+)", text, re.M):
                need(l in labs, f"{page.name}: unknown lab {l}")

for l in read("data/programme.json")["levels"]:
    for r, _ in l["steps"]:
        need(r in routes, f"course: unknown page {r}")

fleet = read("data/machines.json")
art = (root / "assets/js/art.js").read_text(encoding="utf-8")
wires = "".join((root / "hangar" / f).read_text(encoding="utf-8") for f in ("air.js", "sea-land-energy.js", "industry-home.js", "more.js", "plants.js"))
anatomy = read("hangar/anatomy.json")
faults = {f["id"] for f in fleet["faults"]}
for m in fleet["machines"]:
    if m.get("drawn", True):
        need(re.search(rf"^    {m['id']}: \(\)", art, re.M), f"machine {m['id']}: no drawing in art.js")
    need(re.search(rf"^  {m['id']}\(m[,)]", wires, re.M), f"machine {m['id']}: no 3D model in hangar/")
    need((root / "hangar/thumbs" / f"{m['id']}.webp").exists(), f"machine {m['id']}: no picture in hangar/thumbs")
    need(m["id"] in anatomy, f"machine {m['id']}: no text in hangar/anatomy.json")
    for d in m["datasets"]:
        need(d in ids, f"machine {m['id']}: unknown dataset {d}")
    for r in m["learn"]:
        need(r in routes, f"machine {m['id']}: unknown page {r}")
    for p in m["parts"]:
        need(p["fault"] in faults, f"machine {m['id']}: unknown fault {p['fault']}")

sys.path.insert(0, str(root / "tools"))
import build_plants, build_lessons
need(not machine_ids & {m["id"] for m in plants["machines"]}, "plants.json: an id is also in machines.json")
need(build_plants.build((root / "tools/plants.txt").read_text(encoding="utf-8")) == plants, "plants.json is not up to date: python3 tools/build_plants.py")
for m in plants["machines"]:
    need(re.search(rf"^  {m['id']}\(m\)", wires, re.M), f"{m['id']}: no 3D model"); need((root / "hangar/thumbs" / f"{m['id']}.webp").exists(), f"{m['id']}: no picture")
    need(all(r in routes for r in m["learn"]), f"{m['id']}: unknown page in learn"); need(all(u.startswith("http") for _, u, _ in m["data"]), f"{m['id']}: data without a link")
parts_of = {m["id"]: {p["id"] for p in m["parts"]} for m in fleet["machines"] + plants["machines"]}
need(build_lessons.build((root / "tools/lessons.txt").read_text(encoding="utf-8"), parts_of) == read("data/lessons.json"), "lessons.json is not up to date: python3 tools/build_lessons.py")
for t in read("data/path.json")["tracks"]:
    for x in t["steps"]: need(all(g in routes for g in x["go"]) and 0 <= x["r"] < len(x["a"]) and x["why"], f"path.json: {x['t']}")
for i in read("data/results.json")["items"]: need(i["s"] and all(u.startswith("https://") for _, u in i["s"]) and i["h"] and i["k"], f"results.json: {i['t']}")

mates = read("data/collab.json")
need(len({x["id"] for x in mates["items"]}) == len(mates["items"]), "collab.json: an id stands twice")
for x in mates["items"]: need(x["k"] in ("lab", "person", "net") and x["u"].startswith("https://") and x["topics"] and all(x[k] for k in ("n", "by", "where", "t", "ask")) and re.fullmatch(r"\d{4}-\d\d-\d\d", x["seen"]) and not re.search(r"\S@\S|\+\d{6,}", json.dumps(x)), f"collab.json: {x['id']}")

made = read("data/products.json")
need(len({p["id"] for p in made["items"]}) == len(made["items"]), "products.json: an id stands twice")
for p in made["items"]: need(p["m"] in machine_ids and p["s"] in ("made", "test", "soon") and p["u"].startswith("http") and re.fullmatch(r"\d{4}-\d\d(-\d\d)?", p["d"]) and re.fullmatch(r"\d{4}-\d\d-\d\d", p["found"]) and all(p[k] for k in ("n", "by", "t", "w")), f"products.json: {p['id']}")

anatomy = read("data/anatomy.json")
for c in anatomy["components"]:
    parts, groups = {p["id"] for p in c["parts"]}, {g["id"] for g in c["groups"]}
    for f in c["faults"]:
        need(f["part"] in parts, f"anatomy {c['id']}/{f['id']}: unknown part {f['part']}")
        need(f["group"] in groups, f"anatomy {c['id']}/{f['id']}: unknown group {f['group']}")

import re
register, missions, known = read("data/register.json")["items"], read("data/missions.json"), {m["id"] for m in fleet["machines"]}
for name, items in (("register", register), ("missions", missions["items"])):
    need(len({i[0] for i in items}) == len(items), f"{name}: a name appears twice")
for i in register:
    need(i[5] in known, f"register {i[0]}: unknown machine {i[5]}")
    need(not i[7] or re.fullmatch(r"[A-Z0-9]{2,4}/[LSAHGT][1-9C][JTPER]/(L|M|H|J|L/M)", i[7]), f"register {i[0]}: strange code {i[7]}")
for i in missions["items"]:
    need(i[4] in missions["moves"] and i[5] in {g[0] for g in missions["groups"]}, f"mission {i[0]}: unknown group")
    need(1957 <= i[2] <= 2030, f"mission {i[0]}: year {i[2]}")
    need(len(i) < 7 or i[6][2].startswith("https://"), f"mission {i[0]}: no source")
for m in missions["moves"].values():
    need(m[2].removeprefix("machine-") in known, f"missions: unknown machine {m[2]}")

if "--links" in sys.argv:
    sys.path.insert(0, str(root / "tools"))
    import check_links
    check_links.main()

for c in changes: need(c["r"] in {f"{s['id']}-{x['id']}" for s in topics["sections"] for x in s["topics"]} and re.fullmatch(r"\d{4}-\d\d-\d\d", c["d"]) and c["t"], f"changes.json: {c}")
print("\n".join(errors) or f"OK: {len(fleet['machines'])} machines, {len(papers['papers'])} papers, {len(latest)} new papers, {len(data['datasets'])} datasets, {len(routes)} pages, {sum(len(c['faults']) for c in anatomy['components'])} 3D faults, {sum(len(g['types']) for g in types.values())} component types, {len(methods['methods'])} methods, {len(cases)} real failures, {len(register)} names, {len(missions['items'])} missions")
sys.exit(bool(errors))
