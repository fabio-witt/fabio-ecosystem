"""Generate the language-learning-only sitemap from the shared site index.

lastmod is the date a page's content last changed: grammarbay-lastmod.json keeps a
hash and a date per URL, and the date only moves when the hash changes. The same
date is written into each page's visible "Updated" line (<time data-updated>) and
its JSON-LD dateModified, so search engines see one consistent, honest date.
"""
import argparse
import datetime
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ORIGIN = "https://grammarbay.com"
OUT = ROOT / "grammarbay-sitemap.xml"
LASTMOD = ROOT / "grammarbay-lastmod.json"
TIME = re.compile(r'<time data-updated datetime="[^"]*">[^<]*</time>')
MODIFIED = re.compile(r'"dateModified":"[^"]*"')


def included(path):
    return (
        path in ("/datenschutz", "/impressum", "/agb", "/grammarfirst/swiss-german", "/about")
        or path.startswith(("/grammar/", "/verbs/", "/articles/", "/practice/", "/learn-german/", "/grammarfirst/swiss-german/", "/sap-ewm-kurs/"))
        or (path.startswith("/lingora/") and path != "/lingora/")
    )


def page_file(path):
    target = ROOT / path.lstrip("/")
    for item in (target / "index.html", target.with_suffix(".html"), target):
        if item.is_file():
            return item
    return None


def stamp(html, date):
    html = TIME.sub(f'<time data-updated datetime="{date}">{date}</time>', html)
    return MODIFIED.sub(f'"dateModified":"{date}"', html)


def generate(pages):
    """pages: {file: stamped html} collects every page whose stamp must change."""
    ET.register_namespace("", NS)
    known = json.loads(LASTMOD.read_text()) if LASTMOD.exists() else {}
    today = datetime.date.today().isoformat()
    dates = {}
    result = ET.Element(f"{{{NS}}}urlset")
    home = ET.SubElement(result, f"{{{NS}}}url")
    ET.SubElement(home, f"{{{NS}}}loc").text = ORIGIN + "/"
    seen = {ORIGIN + "/"}

    def lastmod(entry, path):
        file = page_file(path) or ROOT / "index.html"
        html = file.read_text()
        digest = hashlib.sha1(stamp(html, "").encode()).hexdigest()[:16]
        old = known.get(path)
        date = old[1] if old and old[0] == digest else today
        dates[path] = [digest, date]
        stamped = stamp(html, date)
        if stamped != html:
            pages[file] = stamped
        for item in entry.findall(f"{{{NS}}}lastmod"):
            entry.remove(item)
        ET.SubElement(entry, f"{{{NS}}}lastmod").text = date

    lastmod(home, "/")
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
        entry = ET.fromstring(ET.tostring(entry))
        lastmod(entry, parsed.path)
        result.append(entry)
        seen.add(loc)
    # One line per URL makes future content updates easy to review.
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + f'<urlset xmlns="{NS}">\n' + "".join(
        "  " + ET.tostring(entry, encoding="unicode").replace(f' xmlns="{NS}"', "").strip() + "\n"
        for entry in result
    ) + "</urlset>\n", len(seen), "{\n" + ",\n".join(f"{json.dumps(k)}:{json.dumps(v)}" for k, v in sorted(dates.items())) + "\n}\n"


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Fail if the checked-in sitemap is stale.")
    args = parser.parse_args()
    pages = {}
    content, count, manifest = generate(pages)
    if args.check:
        stale = [str(f.relative_to(ROOT)) for f in pages][:5]
        if OUT.read_text() != content or not LASTMOD.exists() or LASTMOD.read_text() != manifest or stale:
            raise SystemExit("GrammarBay sitemap or update dates are stale; run scripts/build-grammarbay-sitemap.py " + " ".join(stale))
    else:
        OUT.write_text(content)
        LASTMOD.write_text(manifest)
        for file, html in pages.items():
            file.write_text(html)
    print(f"GrammarBay sitemap: {count} unique public language-learning URLs")
