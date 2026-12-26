#!/usr/bin/env python3
"""Add a paper to data/papers.json, looking up title, authors, journal and year.

  python tools/add_paper.py 10.1016/j.ymssp.2026.114640 --topic evaluation --kind benchmark --summary "..."
  python tools/add_paper.py --fill-missing        # look up authors for entries that have none

Uses only the Python standard library.
"""
import argparse, datetime, html, json, os, re, sys, urllib.parse, urllib.request
from pathlib import Path

FILE = Path(__file__).resolve().parent.parent / "data" / "papers.json"
KINDS = ["method", "review", "benchmark", "dataset", "foundation"]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "mission-fault-diagnostics (https://github.com/21zubair)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def find_doi(text):
    """Accept a DOI, a doi.org link or an arXiv link."""
    text = urllib.parse.unquote(text.strip())
    m = re.search(r"arxiv\.org/(?:abs|pdf|html)/(\d{4}\.\d{4,5})", text, re.I)
    if m:
        return "10.48550/arXiv." + m[1]
    m = re.search(r"10\.\d{4,9}/[^\s\"<>]+", text)
    return m[0].rstrip(".,;)") if m else None


def plain(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s or ""))).strip()


def lookup(doi):
    if doi.lower().startswith("10.48550/arxiv."):
        a = fetch("https://api.datacite.org/dois/" + urllib.parse.quote(doi, safe="/"))["data"]["attributes"]
        num = doi.split("arXiv.")[-1].split("arxiv.")[-1]
        return dict(title=plain(a["titles"][0]["title"]), authors=", ".join(name(c.get("givenName"), c.get("familyName") or c["name"]) for c in a["creators"]),
                    year=int(a["publicationYear"]), venue="arXiv " + num, url="https://arxiv.org/abs/" + num)
    m = fetch("https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="/"))["message"]
    return record(m, doi)


def record(m, doi):
    """Turn a Crossref record into the fields that the library uses."""
    dates = m.get("published") or m.get("issued")
    venue = plain((m.get("container-title") or [m.get("publisher", "")])[0])
    if m.get("volume"):
        venue += " " + m["volume"] + (f"({m['issue']})" if m.get("issue") else "")
    page = m.get("page") or m.get("article-number")
    if page:
        venue += ", " + page
    return dict(title=plain(m["title"][0]), authors=", ".join(name(a.get("given"), a.get("family") or a.get("name", "")) for a in m.get("author", [])),
                year=int(dates["date-parts"][0][0]), venue=venue, url="https://doi.org/" + doi)


def name(given, family):
    return (" ".join(p[0] + "." for p in re.split(r"[\s\-]+", given or "") if p) + " " + family).strip()


def slug(title, year):
    return "-".join(re.findall(r"[a-z0-9]+", title.lower())[:5]) + f"-{year}"


def load():
    return json.loads(FILE.read_text(encoding="utf-8"))


def save(db):
    db["updated"] = datetime.date.today().isoformat()
    FILE.write_text(json.dumps(db, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def add(source, topics, kind, summary, machines=(), info=None):
    db = load()
    doi = find_doi(source)
    if not doi:
        sys.exit("No DOI or arXiv number found. Example: 10.1016/j.ymssp.2026.114640")
    bad = [t for t in topics if t not in db["topics"]]
    if bad:
        sys.exit(f"Unknown topic: {', '.join(bad)}. Choose from: {', '.join(db['topics'])}")
    if kind not in KINDS:
        sys.exit(f"Unknown type: {kind}. Choose from: {', '.join(KINDS)}")
    info = info or lookup(doi)
    same = lambda p: p["url"].lower() == info["url"].lower() or re.sub(r"\W", "", p["title"].lower()) == re.sub(r"\W", "", info["title"].lower())
    if any(same(p) for p in db["papers"]):
        print("Already in the library:", info["title"])
        return False
    db["papers"].append(dict(id=slug(info["title"], info["year"]), **info, kind=kind, topics=list(topics), machines=list(machines),
                             summary=plain(summary), start=False, added=datetime.date.today().isoformat()))
    save(db)
    print("Added:", info["title"])
    return True


def fill_missing():
    db, n = load(), 0
    for p in db["papers"]:
        doi = find_doi(p["url"])
        if p["authors"] or not doi:
            continue
        try:
            info = lookup(doi)
        except Exception as e:
            print("skipped", p["id"], e)
            continue
        if re.sub(r"\W", "", info["title"].lower())[:40] != re.sub(r"\W", "", p["title"].lower())[:40]:
            print("TITLE DIFFERS, please check:", p["id"], "|", info["title"])
            continue
        p["authors"] = info["authors"]
        n += 1
    if n:
        save(db)
    print("Filled authors for", n, "papers")


def from_issue(body):
    """Read the GitHub form. Text comes from the web, so it is treated as data only."""
    f = {k.strip().lower(): v.strip() for k, v in re.findall(r"^### (.+?)\s*\n+(.*?)(?=^### |\Z)", body.replace("\r", ""), re.S | re.M)}
    f = {k: "" if v == "_No response_" else v for k, v in f.items()}
    topics = [t for t in re.split(r"[\s,]+", f.get("topic", "")) if t]
    add(f.get("doi or link", ""), topics, f.get("type") or "method", f.get("what it shows", "")[:600])


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("doi", nargs="?")
    a.add_argument("--topic", action="append", default=[], help="repeat for several topics")
    a.add_argument("--kind", default="method", choices=KINDS)
    a.add_argument("--machine", action="append", default=[])
    a.add_argument("--summary", default="")
    a.add_argument("--fill-missing", action="store_true")
    a.add_argument("--issue", action="store_true", help="read the form text from the ISSUE_BODY variable")
    o = a.parse_args()
    if o.issue:
        from_issue(os.environ.get("ISSUE_BODY", ""))
    elif o.fill_missing:
        fill_missing()
    elif o.doi:
        add(o.doi, o.topic, o.kind, o.summary, o.machine)
    else:
        a.print_help()
