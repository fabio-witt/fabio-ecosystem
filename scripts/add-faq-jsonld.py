#!/usr/bin/env python3
"""Ergänzt FAQPage-JSON-LD auf statischen Seiten mit <details><summary>Frage</summary><p>Antwort</p></details>.
Idempotent: ersetzt einen früher eingefügten Block (Markierung data-faq-ld)."""
import re, json, html, sys, pathlib
pages = sys.argv[1:] or ['dachwerk/faq.html', 'sprachschule/index.html', 'dachwerk/index.html']
for p in pages:
    path = pathlib.Path(p)
    s = path.read_text()
    if '"FAQPage"' in s and 'data-faq-ld' not in s:
        print('schon FAQPage, übersprungen:', p); continue
    s = re.sub(r'\n?<script type="application/ld\+json" data-faq-ld>.*?</script>', '', s, flags=re.S)
    items = []
    for q, a in re.findall(r'<details[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>', s, flags=re.S):
        if not a.strip().startswith('<p') or 'fw50-item' in a: continue  # Navigation, keine Frage
        clean = lambda x: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', x))).strip()
        q, a = clean(q), clean(a)
        if len(q) > 8 and len(a) > 20: items.append({'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}})
    if len(items) < 2: print('zu wenige Fragen:', p, len(items)); continue
    ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': items}
    tag = '<script type="application/ld+json" data-faq-ld>' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
    s = s.replace('</head>', tag + '\n</head>', 1)
    path.write_text(s); print(p, len(items), 'Fragen')
