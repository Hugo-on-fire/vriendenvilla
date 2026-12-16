#!/usr/bin/env python3
"""Haalt het actuele Summerbash-aanbod op van summerbash.nl en schrijft tools/summerbash.json.

Alleen accommodaties in Albufeira, Lloret de Mar en Chersonissos die:
  - gepubliceerd en niet 'unavailable' zijn,
  - bij "Doelgroepen" Unlocked 16+ (of Unlocked Limited 15-17) noemen,
  - geen 18+-regel hebben (minimumAge >= 18, minimumAgeGroup, of tekst als "minimaal 1 persoon 18").
Huizen met alleen Limitless 18+ vallen dus af.

Gebruik (vanuit de hoofdmap):  python3 tools/summerbash.py
Daarna:                         node tools/build.js   (zet de lijst in index.html)
"""
import json, re, sys, time, html, urllib.request, urllib.parse, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'tools' / 'summerbash.json'
AFF = 'https://summerbash.nl/affiliate/?tt=40867_12_525531_vriendenvilla&r='
DEST = {'albufeira': 'albufeira', 'lloret-de-mar': 'lloret', 'lloret': 'lloret',
        'chersonissos': 'chersonissos', 'hersonissos': 'chersonissos', 'kreta': 'chersonissos'}
UA = {'User-Agent': 'vriendenvilla-aanbodcheck/1.0 (+https://vriendenvilla.nl)'}
TYPES = [('appartement', 'Appartement'), ('studio', 'Studio'), ('villa', 'Villa'), ('aparthotel', 'Aparthotel'),
         ('hotel', 'Hotel'), ('hostel', 'Hostel'), ('huis', 'Huis')]
EIGHTEEN = re.compile(r'(minimaal|minstens|ten minste)\s+(één|een|1)\s+(persoon|deelnemer|reiziger)[^.]{0,40}18', re.I)


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')


def text(x):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', x or ''))).strip()


def parse(url):
    s = get(url)
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', s, re.S)
    if not m:
        return None, 'geen data'
    a = (json.loads(m.group(1)).get('props', {}).get('pageProps', {}).get('accommodation') or {}).get('data')
    if not a:
        return None, 'geen accommodatie'
    d = DEST.get((a.get('destination') or {}).get('slug', ''))
    if not d:
        return None, 'andere bestemming'
    if a.get('brandStatus') != 'published' or a.get('unavailable') or (a.get('destination') or {}).get('unavailable'):
        return None, 'niet beschikbaar'
    blocks = ' '.join(text(t.get('content')) + ' ' + text(t.get('title')) for t in a.get('textblocks') or [])
    groups = ''
    for t in a.get('textblocks') or []:
        c = text(t.get('content'))
        g = re.search(r'Doelgroep(?:en)?\s*:\s*([^.]*)', c)
        if g and t.get('key') == 'highlights':
            groups = g.group(1)
    if not groups:
        g = re.search(r'Doelgroep(?:en)?\s*:\s*([^.]*?Unlocked[^.]*|[^.]*Limitless[^.]*)', blocks)
        groups = g.group(1) if g else ''
    u16 = bool(re.search(r'Unlocked\s*16\s*\+', groups))
    lim = bool(re.search(r'Unlocked\s*Limited', groups))
    if not (u16 or lim):
        return None, f'geen 16+ ({groups or "geen doelgroep"})'
    if (a.get('minimumAge') or 0) >= 18 or a.get('minimumAgeGroup') or EIGHTEEN.search(blocks):
        return None, '18+-regel'
    f = {x.get('key'): x.get('value') for x in a.get('features') or []}
    num = lambda k: int(re.sub(r'\D', '', f[k])) if f.get(k) and re.sub(r'\D', '', str(f[k])) else None
    name = a.get('name', '').strip()
    low = (name + ' ' + a.get('slug', '')).lower()
    typ = next((t for k, t in TYPES if k in low), 'Accommodatie')
    maxp = num('maxPeople') or (a.get('roomSize') or {}).get('max')
    page = 'https://summerbash.nl/a/' + a['slug']
    return [d, name, typ, f.get('location') or '', num('party'), num('beach'), maxp, 1 if lim else 0,
            AFF + urllib.parse.quote(page, safe=''), 1 if u16 else 0], 'ok'


def main():
    sm = get('https://summerbash.nl/sitemap.xml')
    urls = sorted(set(re.findall(r'<loc>\s*(https://summerbash\.nl/a/[^<\s]+)\s*</loc>', sm)))
    keep = [u for u in urls if re.search(r'albufeira|lloret|chersonissos|hersonissos', u)]
    print(f'{len(urls)} accommodaties in sitemap, {len(keep)} in onze 3 bestemmingen', file=sys.stderr)
    out, why = [], {}
    for i, u in enumerate(keep):
        try:
            row, reason = parse(u)
        except Exception as e:
            row, reason = None, f'fout: {e}'
        if row:
            out.append(row)
        else:
            why.setdefault(reason.split(' (')[0], []).append(u.rsplit('/', 1)[-1])
        time.sleep(0.4)  # rustig aan, niet hameren op summerbash.nl
    out.sort(key=lambda r: (r[0], r[4] if r[4] is not None else 10**9, r[1]))
    if len(out) < 20:
        sys.exit(f'Maar {len(out)} huizen gevonden: waarschijnlijk is summerbash.nl veranderd. Niets opgeslagen.')
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=0) + '\n')
    print(f'{len(out)} huizen met 16+ opgeslagen in {OUT.relative_to(ROOT)}', file=sys.stderr)
    for k, v in sorted(why.items()):
        print(f'  overgeslagen, {k}: {len(v)}' + (f' ({", ".join(v[:6])}{"…" if len(v) > 6 else ""})' if k != 'andere bestemming' else ''), file=sys.stderr)


if __name__ == '__main__':
    main()
