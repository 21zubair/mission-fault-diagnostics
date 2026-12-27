#!/usr/bin/env python3
"""Open every outside link of the website and say which ones are dead or have moved.

python tools/check_links.py            all links
python tools/check_links.py --only doi.org

A DOI is asked at doi.org itself, so a publisher that blocks robots does not matter.
DEAD    the page or DOI does not exist (404, 410, unknown DOI, unknown address)
MOVED   the page has a new permanent address
UNSURE  the server refused, was too slow or had an error; look at it by hand
"""
import collections, json, re, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KINDS = {".md", ".json", ".js", ".html", ".cff"}
SKIP = re.compile(r"/vendor/|/node_modules/|/\.git/|/tests/|/__pycache__/")
NOT_PAGES = re.compile(r"https?://(www\.w3\.org/(2000|1999)|localhost|127\.0\.0\.1|api\.|21zubair\.github\.io)|[${}]|^https://(doi\.org|en\.wikipedia\.org/wiki)/$")
AGENT = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36", "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "en"}


def clean(url):
    """Cut what belongs to the sentence and not to the address: full stops and a bracket that was never opened."""
    url = url.replace("\\u0026", "&").replace("&amp;", "&")
    while url and (url[-1] in ".,;:!*" or url[-1] == ")" and url.count("(") < url.count(")") or url[-1] == "]"):
        url = url[:-1]
    return url


def collect(root=ROOT):
    found = collections.defaultdict(set)
    for f in root.rglob("*"):
        if f.suffix in KINDS and not SKIP.search(f.as_posix()):
            for u in re.findall(r"https?://[^\s\"'<>`\\|]+", f.read_text(encoding="utf-8", errors="ignore")):
                u = clean(u)
                if not NOT_PAGES.search(u):
                    found[u].add(f.relative_to(root).as_posix())
    return found


def ask(url, timeout=30):
    parts = urllib.parse.urlsplit(url)
    url = urllib.parse.urlunsplit(parts._replace(path=urllib.parse.quote(parts.path, safe="/%:@!$&'()*+,;=~"), fragment=""))
    with urllib.request.urlopen(urllib.request.Request(url, headers=AGENT), timeout=timeout) as r:
        return r.status, r.url, r.read(200_000)


def doi(url):
    name = urllib.parse.unquote(re.sub(r"https?://(dx\.)?doi\.org/", "", url))
    try:
        code = json.loads(ask("https://doi.org/api/handles/" + urllib.parse.quote(name, safe="/"))[2])["responseCode"]
        return ("OK", "") if code == 1 else ("DEAD", f"unknown DOI (code {code})")
    except urllib.error.HTTPError as e:
        return ("DEAD", "unknown DOI") if e.code == 404 else ("UNSURE", f"doi.org answered {e.code}")


def via_doi(url):
    """Nature and Springer often refuse robots, but the DOI is part of their addresses."""
    m = re.match(r"https://www\.nature\.com/articles/([\w-]+)", url)
    n = re.match(r"https://link\.springer\.com/(?:article|chapter|book)/(10\.\S+)", url)
    return "10.1038/" + m[1] if m else n[1] if n else None


GATE = re.compile(r"login|captcha|error|consent|signature=|x-amz|/unsupported", re.I)   # a gate or a download server, not a new home


def same(a, b):
    b = b.replace(":443/", "/")
    if re.fullmatch(re.escape(a.rstrip("/")) + r"/(\d+|en/latest/)", b):
        return True
    f = lambda u: re.sub(r"^www\.|/$|/index\.html?$", "", re.sub(r"^https?://", "", urllib.parse.unquote(u).split("#")[0].split("?")[0]).lower())
    return f(a) == f(b)


def look(url):
    last = ("UNSURE", "")
    for wait in (0, 4, 12):
        time.sleep(wait)
        try:
            if re.match(r"https?://(dx\.)?doi\.org/", url):
                last = doi(url)
            else:
                _, end, _ = ask(url)
                last = ("OK", "") if same(url, end) or re.search("signature=|cloudfront", end, re.I) else ("UNSURE", "leads to " + end[:90]) if GATE.search(end) else ("MOVED", end)
        except urllib.error.HTTPError as e:
            last = ("DEAD", str(e.code)) if e.code in (404, 410) else ("UNSURE", f"answered {e.code}")
        except urllib.error.URLError as e:
            last = ("DEAD", "address not found") if "Name or service" in str(e) or "No address" in str(e) else ("UNSURE", str(e.reason)[:80])
        except Exception as e:
            last = ("UNSURE", type(e).__name__ + " " + str(e)[:80])
        if last[0] in ("OK", "MOVED") or "403" in last[1]:
            break
    if last[0] == "UNSURE" and via_doi(url) and doi("https://doi.org/" + via_doi(url))[0] == "OK":
        last = ("OK", "")
    return url, *last


def main(only=None):
    links = {u: f for u, f in collect().items() if not only or only in u}
    with ThreadPoolExecutor(12) as pool:
        out = list(pool.map(look, links))
    count = collections.Counter(s for _, s, _ in out)
    for kind in ("DEAD", "MOVED", "UNSURE"):
        for u, s, note in sorted(out):
            if s == kind:
                print(f"{kind}\t{u}\t{note}\t{', '.join(sorted(links[u])[:4])}")
    print(f"LINKS {len(out)}: " + ", ".join(f"{count[k]} {k}" for k in ("OK", "MOVED", "UNSURE", "DEAD")))
    return count["DEAD"]


if __name__ == "__main__":
    main(sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None)
