#!/usr/bin/env python3
"""Check the learning app in app/. Run before you push: python tools/check_app.py"""
import json, re, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
app, errors = root / "app", []
need = lambda c, m: None if c else errors.append(m)
page, sw, text = ((app / f).read_text(encoding="utf-8") for f in ("index.html", "sw.js", "lessons.js"))

listed = {(app / f).resolve() for f in re.findall(r"'((?:\.\./|icons/)?[\w./-]+\.(?:js|css|png|html|webmanifest|woff2))'", sw)}
listed |= {(app / f"../assets/vendor/katex/fonts/KaTeX_{n}.woff2").resolve() for n in re.findall(r"'([A-Z]\w+-\w+)'", sw)}
for f in listed:
    need(f.exists(), f"sw.js lists a missing file: {f.relative_to(root)}")
for f in re.findall(r'(?:src|href)="((?!http|#)[^"]+)"', page):
    need((app / f).resolve() in listed, f"index.html loads {f}, but sw.js does not keep it for offline use")

topics = json.loads((root / "data/topics.json").read_text(encoding="utf-8"))
routes = {f"{s['id']}-{t['id']}" for s in topics["sections"] for t in s["topics"]}
labs = set(re.findall(r"define\('([\w-]+)'", "".join(f.read_text(encoding="utf-8") for f in (root / "assets/js/labs").glob("*.js")))) | {"spectrogram", "orders"}
lessons = re.findall(r"\{ id: '([\w-]+)', title: '[^']+', lab: '([\w-]+)'", text)
for i, l in lessons:
    need(i in routes, f"lesson {i}: no such topic on the site")
    need(l in labs, f"lesson {i}: unknown lab {l}")
need(len({i for i, _ in lessons}) == len(lessons), "a lesson id is used twice")
print("\n".join(errors) or f"OK: {len(lessons)} lessons, {len(listed)} files kept for offline use")
sys.exit(bool(errors))
