"""Give every style and script in index.html a short mark of its content.

A browser keeps files for some minutes. With the mark, a changed file gets a new
address, so nobody sees a new page with an old style. Run it before each commit:

    python3 tools/stamp.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def stamp(text, root=ROOT):
    def mark(m):
        digest = hashlib.sha256((root / m[2]).read_bytes()).hexdigest()[:8]
        return f'{m[1]}="{m[2]}?v={digest}"'
    return re.sub(r'(src|href)="(assets/[^"?]+\.(?:js|css))(?:\?v=\w+)?"', mark, text)


if __name__ == "__main__":
    page = ROOT / "index.html"
    old = page.read_text(encoding="utf-8")
    new = stamp(old)
    if new != old:
        page.write_text(new, encoding="utf-8")
    print("stamped", len(re.findall(r"\?v=\w{8}\"", new)), "files")
