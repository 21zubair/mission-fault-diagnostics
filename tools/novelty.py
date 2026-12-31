#!/usr/bin/env python3
"""What is new in a paper? A robot reads the title and, where Crossref or arXiv offers one, the abstract, and looks for the words in data/novelty.json.
The result is a few short codes in data/latest.json (key "nov" of each paper): ideas, problem, data, checks and the best share of right answers that the abstract claims.
No sentence of an abstract is kept or shown. The page research-novelty turns the codes into its own words.

  python tools/novelty.py            # fill in what is missing, at most LIMIT papers
Called every night by find_papers.py.
"""
import html, json, re, sys, time, urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

BOOK = json.loads((Path(__file__).resolve().parent.parent / "data" / "novelty.json").read_text(encoding="utf-8"))
LIMIT, BATCH, VERSION = 900, 30, 2
C = {k: [(r[0], re.compile(r[-1], re.I)) for r in BOOK[k]] for k in ("ideas", "goals", "sets", "places", "checks")}
# "X outperforms attention networks" is about others; sentences on earlier work and on rivals do not count as an idea of this paper
RIVAL = re.compile(r"\b(compared (with|to)|outperform\w*|superior to|existing|traditional|conventional|previous|recent(ly)?|state-of-the-art|in recent years|however|although|remains?|suffer\w*|widely used|limited by|challeng\w*|difficult\w*)\b", re.I)
OWN = re.compile(r"\b(this (paper|study|work|article|research)|we |our |is (proposed|presented|developed|introduced|designed|constructed)|are (proposed|presented|developed|introduced|designed)|proposes?|presents?|introduces?|develops?|novel|new)\b", re.I)
CLAIM = re.compile(r"(accurac\w+|F1(-score)?|recognition rate|diagnos\w+ rate)[^.;%]{0,70}?(\d{2}(?:\.\d+)?) ?%|(\d{2}(?:\.\d+)?) ?%[^.;%]{0,40}?(accurac\w+|F1)", re.I)


def plain(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html.unescape(html.unescape(t or "")))).strip()


def hits(kind, text, most):
    return [k for k, r in C[kind] if r.search(text)][:most]


def read(title, abstract=""):
    """Codes for one paper. Words of the title count first; the abstract adds what the authors say about their own work."""
    title, abstract = plain(title), re.sub(r"^\s*abstract\W*", "", plain(abstract), flags=re.I)
    parts = [s for s in re.split(r"(?<=[.!?])\s+(?=[A-Z])", abstract) if s]
    own = " ".join(s for s in parts if OWN.search(s) and not RIVAL.search(s))
    first = hits("ideas", title, 6)
    if "review" in first:
        first = ["review"] + [i for i in first if i != "review"]
    ideas = first + [i for i in hits("ideas", own, 12) if i not in first and i not in ("review", "bench", "features", "indicator", "maint", "dataset", "sensor")]
    goals = hits("goals", title, 3)
    goals += [g for g in hits("goals", abstract, 9) if g not in goals and g not in ("field", "small", "size")]
    out = {"i": ideas[:4], "g": goals[:3], "v": VERSION}
    if abstract:
        out["a"] = 1
        out["d"] = (hits("sets", abstract, 4) or hits("places", abstract, 2))
        out["c"] = hits("checks", abstract, 3)
        best = [float(m[3] or m[4]) for m in CLAIM.finditer(abstract)]
        if best and 40 <= max(best) <= 100:
            out["r"] = max(best)
    else:
        out["d"] = hits("sets", title, 2)
    return {k: v for k, v in out.items() if v not in ([], None)}


def doi(p):
    return p["url"].split("doi.org/")[-1].lower() if "doi.org/" in p["url"] else ""


def fill(papers, get, limit=LIMIT, pause=3, say=print):
    """Add "nov" to papers that lack it, newest first. A silent source leaves the title as the only thing read; such papers are asked again for ten days."""
    todo = [p for p in papers if (p.get("nov") or {}).get("v") != VERSION][:limit]
    text = {}
    dois = [d for d in map(doi, todo) if d and "," not in d]
    for k in range(0, len(dois), BATCH):
        q = urllib.parse.urlencode({"filter": ",".join("doi:" + d for d in dois[k:k + BATCH]), "rows": BATCH, "select": "DOI,abstract"})
        try:
            for m in json.loads(get("https://api.crossref.org/works?" + q))["message"]["items"]:
                text[m["DOI"].lower()] = m.get("abstract", "")
        except Exception as e:
            say("Abstracts: no answer |", e)
        time.sleep(pause)
    nums = [p["url"].split("/abs/")[-1] for p in todo if "arxiv.org/abs/" in p["url"]]
    if nums:
        try:
            a = "{http://www.w3.org/2005/Atom}"
            for e in ET.fromstring(get("https://export.arxiv.org/api/query?" + urllib.parse.urlencode({"id_list": ",".join(nums[:100]), "max_results": 100}))).iter(a + "entry"):
                text[re.search(r"abs/([^v]+)", e.findtext(a + "id"))[1]] = e.findtext(a + "summary")
        except Exception as e:
            say("Abstracts: arXiv did not answer |", e)
    for p in todo:
        p["nov"] = read(p["title"], text.get(doi(p)) or text.get(p["url"].split("/abs/")[-1], ""))
    say(f"Novelty: {len(todo)} papers read, {sum(1 for p in todo if p['nov'].get('a'))} of them with an abstract.")
    return papers


if __name__ == "__main__":
    import find_papers as fp
    doc = json.loads(fp.FILE.read_text(encoding="utf-8"))
    fill(doc["papers"], fp.get)
    fp.FILE.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
