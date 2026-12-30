"""Give the styles and scripts of the main pages a short mark of their content.

A browser keeps files for some minutes. With the mark, a changed file gets a new
address, so nobody sees a new page with an old style. Run it before each commit:

    python3 tools/stamp.py
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


PAGES = ["index.html", "mission/index.html", "hangar/index.html"]


def stamp(text, root=ROOT, folder="."):
    def mark(m):
        digest = hashlib.sha256((root / folder / m[2]).read_bytes()).hexdigest()[:8]
        return f'{m[1]}="{m[2]}?v={digest}"'
    return re.sub(r'(src|href)="((?!https?:|data:)[^"?]+\.(?:js|css))(?:\?v=\w+)?"', mark, text)


if __name__ == "__main__":
    for name in PAGES:
        page = ROOT / name
        old = page.read_text(encoding="utf-8")
        new = stamp(old, folder=str(Path(name).parent))
        if new != old:
            page.write_text(new, encoding="utf-8")
        print("stamped", name, len(re.findall(r"\?v=\w{8}\"", new)), "files")
