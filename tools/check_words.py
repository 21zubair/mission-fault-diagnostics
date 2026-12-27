#!/usr/bin/env python3
"""List words in the website's texts that no dictionary knows, and words written twice in a row.

pip install pyspellchecker, then: python tools/check_words.py
Most of the list is fine (names, technical words, code). Known ones are in tools/words.txt; what is new since then needs a look.
python tools/check_words.py --accept   adds everything found now to tools/words.txt
"""
import collections, re, subprocess, sys
from pathlib import Path
from spellchecker import SpellChecker

ROOT = Path(__file__).resolve().parent.parent
LIST = ROOT / "tools/words.txt"
sp = SpellChecker()
files = [f for f in subprocess.check_output(["git", "ls-files"], text=True, cwd=ROOT).split("\n") if f.endswith((".md", ".json", ".js", ".html")) and not re.search(r"vendor|reference\.json|data/real|latest\.json|papers\.json", f)]
where, twice = collections.defaultdict(set), []
for f in files:
    t = (ROOT / f).read_text(encoding="utf-8", errors="ignore")
    if f.endswith(".js"):
        t = "\n".join(a or b for a, b in re.findall(r"'((?:[^'\\\n]|\\.)*)'|`([^`]*)`", t) if " " in (a or b))
    if f.endswith((".html", ".js")):
        t = re.sub(r"<[^>]*>", " ", t)
    t = re.sub(r"```.*?```|`[^`]*`|\$\$.*?\$\$|\$[^$\n]*\$|https?://\S+|\]\([^)]*\)|\\\w+", " ", t, flags=re.S)
    for w in re.findall(r"\b[a-z][a-z]{3,}\b", t):
        where[w].add(f)
    if f.endswith(".md") or f.startswith("data/"):
        twice += [(f, m) for m in re.findall(r"\b(?:the the|of of|to to|is is|and and|in in|for for|a an|an a|a a)\b", t)]
BRITISH = [("our", "or"), ("ise", "ize"), ("isa", "iza"), ("isi", "izi"), ("tre", "ter"), ("ll", "l"), ("ys", "yz"), ("ogue", "og"), ("nce", "nse"), ("aero", "air")]
fine = set(LIST.read_text().split()) if LIST.exists() else set()
new = sorted(w for w in sp.unknown(where) if w not in fine and not any(a in w and sp.known([w.replace(a, b)]) for a, b in BRITISH))
if "--accept" in sys.argv:
    LIST.write_text("\n".join(sorted(fine | set(new))) + "\n")
for w in new:
    print("WORD", w, sorted(where[w])[0])
for f, m in twice:
    print("TWICE", m, f)
print(f"WORDS {len(where)} different, {len(new)} new unknown, {len(twice)} written twice")
