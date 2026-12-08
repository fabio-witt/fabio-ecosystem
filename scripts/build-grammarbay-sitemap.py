"""Generate the language-learning-only sitemap from the shared site index."""
import argparse
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ORIGIN = "https://grammarbay.com"
OUT = ROOT / "grammarbay-sitemap.xml"


def included(path):
    return (
        path in ("/datenschutz", "/impressum", "/agb", "/grammarfirst/swiss-german", "/about")
        or path.startswith(("/grammar/", "/verbs/", "/articles/", "/practice/", "/grammarfirst/swiss-german/"))
        or (path.startswith("/lingora/") and path != "/lingora/")
    )


def generate():
    ET.register_namespace("", NS)
    result = ET.Element(f"{{{NS}}}urlset")
    home = ET.SubElement(result, f"{{{NS}}}url")
    ET.SubElement(home, f"{{{NS}}}loc").text = ORIGIN + "/"
    seen = {ORIGIN + "/"}
    for entry in ET.parse(ROOT / "sitemap.xml").getroot():
        loc = entry.findtext(f"{{{NS}}}loc")
        if not loc or loc in seen:
            continue
        parsed = urlsplit(loc)
        if parsed.scheme != "https" or parsed.netloc != "grammarbay.com" or not included(parsed.path):
            continue
        target = ROOT / parsed.path.lstrip("/")
        if not any(item.is_file() for item in (target, target.with_suffix(".html"), target / "index.html")):
            raise ValueError(f"Missing public page: {loc}")
        result.append(entry)
        seen.add(loc)
    # One line per URL makes future content updates easy to review.
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + f'<urlset xmlns="{NS}">\n' + "".join(
        "  " + ET.tostring(entry, encoding="unicode").replace(f' xmlns="{NS}"', "").strip() + "\n"
        for entry in result
    ) + "</urlset>\n", len(seen)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail if the checked-in sitemap is stale.")
    args = parser.parse_args()
    content, count = generate()
    if args.check:
        if OUT.read_text() != content:
            raise SystemExit("GrammarBay sitemap is stale; run scripts/build-grammarbay-sitemap.py")
    else:
        OUT.write_text(content)
    print(f"GrammarBay sitemap: {count} unique public language-learning URLs")
