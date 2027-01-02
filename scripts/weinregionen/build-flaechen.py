"""Baut fabio/weinregionen/flaechen.json: die Fläche jeder Weinregion und ihre Orte mit Koordinaten.

Aufruf: python3 scripts/weinregionen/build-flaechen.py <ordner-mit-rohdaten>   (pip: geopandas)
Rohdaten (nicht im Repo), alle mit offener Lizenz:
  eu.gpkg     EU Herkunftsgebiete (PDO), Candiago et al. 2022, CC0, figshare Datei 35955185
  au.json     Wine Australia, Geographical Indications, CC BY 4.0
  ava.json    UC Davis AVA Project, avas.geojson, CC0
  DE.json     Gemeinden VG250, © GeoBasis-DE / BKG, dl-de/by-2-0
  BC.json     Regional Districts, Province of British Columbia, OGL BC
  <ISO><n>.json  geoBoundaries gbOpen ADMn (CHE: swisstopo; übrige CC BY oder gemeinfrei, IND: ODbL)
  cities500.txt  GeoNames, CC BY 4.0
art: g = gesetzlich abgegrenztes Herkunftsgebiet, v = Gemeinden oder Bezirke der Region, a = von Hand angenähert
"""
import json, sys, re, math, unicodedata
from pathlib import Path
import geopandas as gpd
from shapely.geometry import Polygon, MultiPolygon, Point, mapping
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
raw = Path(sys.argv[1]); hier = Path(__file__).parent; ziel = hier.parents[1] / 'fabio/weinregionen/flaechen.json'
EU = dict(mosel='DE-A1270', rheingau='DE-A1273', pfalz='DE-A1272', elsass='FR-A1101', burgund='FR-A0650', jura='FR-A0155 FR-A0994 FR-A0187 FR-A0598',
  savoyen='FR-A0681', champagne='FR-A1359', loire='FR-A0501 FR-A0820 FR-A0260 FR-A0146 FR-A0395 FR-A0497 FR-A0194', bordeaux='FR-A0821',
  rhone='FR-A0325 FR-A0664 FR-A0144 FR-A1002 FR-A0389', provence='FR-A0392 FR-A0485 FR-A0396 FR-A0725 FR-A0159 FR-A0272', piemont='IT-A1189',
  nordpiemont='IT-A1311 IT-A1263 IT-A1074 IT-A1191 IT-A1075 IT-A1100 IT-A1138', veltlin='IT-A1323 IT-A1036', aostatal='IT-A0296', franciacorta='IT-A1034',
  suedtirol='IT-A0293', valpolicella='IT-A0442 IT-A0472 IT-A0473', prosecco='IT-A0515 IT-A0514', chianti='IT-A1514', montalcino='IT-A1199 IT-A1308', etna='IT-A0780',
  rioja='ES-A0117', ribera='ES-A0626', priorat='ES-A1560', jerez='ES-A1483', douro='PT-A1539', alentejo='PT-A1542', wachau='AT-A0205', burgenland='AT-A0207',
  steiermark='AT-A0228', tokaj='HU-A1254', brda='SI-A0270 IT-A0908', istrien='HR-A1652', santorini='GR-A1065', **{'rias-baixas': 'ES-A1119'})
AU = dict(barossa='Barossa Valley|Eden Valley|Adelaide Hills', yarra='Yarra Valley', hunter='Hunter', tasmanien='Tasmania', **{'margaret-river': 'Margaret River'})
US = dict(napa='Napa Valley', sonoma='Northern Sonoma|Sonoma Coast|Sonoma Valley|Russian River Valley', willamette='Willamette Valley', **{'finger-lakes': 'Finger Lakes'})
VW = {  # Datei, Namen
  'lavaux': ('CHE3', 'Lutry|Bourg-en-Lavaux|Puidoux|Chexbres|Rivaz|Saint-Saphorin (Lavaux)|Chardonne|Corseaux|Corsier-sur-Vevey|Jongny|Vevey|Belmont-sur-Lausanne|Pully|Paudex'),
  'wallis': ('CHE3', 'Salgesch|Varen|Leuk|Visperterminen|Visp|Raron|Sierre|Noble-Contrée|Lens|Crans-Montana|Icogne|Saint-Léonard|Sion|Savièse|Grimisuat|Ayent|Conthey|Vétroz|Ardon|Chamoson|Leytron|Saillon|Fully|Saxon|Riddes|Martigny|Charrat|Chalais|Grône|Venthône|Veyras|Miège|Martigny-Combe|Bovernier|Nendaz'),
  'buendner-herrschaft': ('CHE3', 'Fläsch|Maienfeld|Jenins|Malans'), 'tessin': ('CHE1', 'Ticino'),
  'markgraeflerland': ('DE', 'Müllheim im Markgräflerland|Müllheim|Staufen im Breisgau|Sulzburg|Badenweiler|Auggen|Schliengen|Bad Bellingen|Efringen-Kirchen|Kandern|Heitersheim|Ballrechten-Dottingen|Buggingen|Neuenburg am Rhein|Ehrenkirchen|Bad Krozingen|Ebringen|Pfaffenweiler|Schallstadt|Bollschweil|Binzen|Fischingen|Eimeldingen|Weil am Rhein|Lörrach|Grenzach-Wyhlen|Merzhausen|Wittnau|Au|Sölden|Schallbach|Rümmingen|Wittlingen|Eschbach|Hartheim am Rhein|Hartheim'),
  'kaiserstuhl': ('DE', 'Bötzingen|Breisach am Rhein|Eichstetten am Kaiserstuhl|Eichstetten|Endingen am Kaiserstuhl|Ihringen|Ihringen am Kaiserstuhl|Bahlingen am Kaiserstuhl|Riegel am Kaiserstuhl|Sasbach am Kaiserstuhl|Vogtsburg im Kaiserstuhl'),
  'bodensee': ('DE', 'Meersburg|Hagnau am Bodensee|Stetten|Immenstaad am Bodensee|Markdorf|Uhldingen-Mühlhofen|Bermatingen|Überlingen|Salem|Reichenau|Konstanz|Daisendorf'),
  'kachetien': ('GEO2', 'Akhmeta|Telavi|Sagarejo|Gurjaani|Lagodekhi|Sighnaghi|Dedoplis Tskaro|Qvareli'),
  'moldau': ('MDA1', 'Chisinau|Straseni|Ialoveni|Criuleni|Orhei|Calarasi|Nisporeni|Hincesti|Ungheni|Telenesti|Anenii Noi'),
  'okanagan': ('BC', '.*'), 'mendoza': ('ARG2', 'Luján de Cuyo|Maipú|Tupungato|Tunuyán|San Carlos'), 'cafayate': ('ARG2', 'Cafayate|San Carlos'),
  'colchagua': ('CHL3', 'San Fernando|Chépica|Chimbarongo|Lolol|Nancagua|Palmilla|Peralillo|Placilla|Pumanque|Santa Cruz'), 'canelones': ('URY1', 'CANELONES'),
  'vale-dos-vinhedos': ('BRA2', 'Bento Gonçalves|Garibaldi|Monte Belo do Sul'), 'stellenbosch': ('ZAF3', 'Stellenbosch|Drakenstein'),
  'bekaa': ('LBN2', 'Rachaya|West Bekaa|Zahle|Baalbek'), 'yamanashi': ('JPN2', '甲州市|山梨市|笛吹市|甲府市|甲斐市|韮崎市|北杜市|南アルプス市|中央市'),
  'ningxia': ('CHN2', 'Yinchuanshi|Yongningxian|Helanxian|Qingtongxiashi'), 'nashik': ('IND2', 'Nashik'),
  'marlborough': ('NZL2', 'Marlborough District'), 'hawkes-bay': ('NZL2', "Hastings District|Napier City|Central Hawke's Bay District"),
  'central-otago': ('NZL2', 'Central Otago District|Queenstown-Lakes District')}
HAND = {'valle-de-guadalupe': Polygon([(-116.715, 31.985), (-116.665, 31.945), (-116.60, 32.00), (-116.53, 32.045), (-116.455, 32.10), (-116.47, 32.15), (-116.54, 32.135), (-116.62, 32.09), (-116.69, 32.04)])}
EXTRA = {'Birnau': (47.745, 9.219), 'Insel Reichenau': (47.694, 9.062), 'Sant’Antimo': (42.9997, 11.5153), 'Orheiul Vechi': (47.305, 28.97), 'Epesses': (46.491, 6.747), 'Rivaz': (46.476, 6.778),
  'Burkheim': (48.1, 7.598), 'Oberbergen': (48.098, 7.66), 'Château-Chalon': (46.755, 5.625), 'Pupillin': (46.881, 5.758), 'Jongieux': (45.737, 5.797), 'Castellina': (43.47, 11.288), 'Passopisciaro': (37.874, 15.035),
  'Gratallops': (41.193, 0.777), 'Siurana': (41.258, 0.932), 'Provesende': (41.215, -7.567), 'Šmartno': (46.006, 13.554), 'Momjan': (45.441, 13.708), 'Pyrgos': (36.384, 25.449), 'Megalochori': (36.374, 25.429), 'Akrotiri': (36.357, 25.402),
  'Zinandali': (41.894, 45.567), 'Kwareli': (41.955, 45.816), 'Mileștii Mici': (46.92, 28.822), 'Apalta': (-34.6, -71.28), 'Bannockburn': (-45.09, 169.16), 'Ksara': (33.826, 35.892), 'Kefraya': (33.656, 35.731), 'Katsunuma': (35.66, 138.73),
  'Qingtongxia': (38.02, 106.08), 'Dindori': (20.2, 73.83), 'Trimbakeshwar': (19.932, 73.53), 'Wilyabrup': (-33.79, 115.03), 'Pipers River': (-41.11, 147.08)}
DEUTSCH = {'Vienna': 'Wien', 'Florence': 'Florenz', 'Geneva': 'Genf', 'Strasbourg': 'Strassburg', 'Milan': 'Mailand', 'Nice': 'Nizza', 'Bolzano': 'Bozen', 'Merano': 'Meran', 'Trento': 'Trient', 'Bressanone': 'Brixen', 'Tbilisi': 'Tiflis', 'Damascus': 'Damaskus', 'Cadiz': 'Cádiz', 'Mantua': 'Mantua', 'Firá': 'Fira', 'Trieste': 'Triest', 'Sion': 'Sitten', 'Gasteiz / Vitoria': 'Vitoria', 'Sankt Gallen': 'St. Gallen', 'Sankt Pölten': 'St. Pölten', 'Iaşi': 'Iași', 'Bălţi': 'Bălți'}
txt = re.sub(r'^#.*\n', '', (hier / 'regionen.txt').read_text('utf8'), flags=re.M)
R = [dict(z.split(': ', 1) for z in b.split('\n')) for b in re.split(r'\n\s*\n', txt.strip())]
eu = gpd.read_file(raw / 'eu.gpkg').to_crs(4326); eu['k'] = eu.PDOid.str.replace('^PDO-', '', regex=True); eu = eu.set_index('k')
seen = gpd.read_file(raw / 'ne_10m_lakes.json').cx[6:10, 45:48].geometry.make_valid().union_all()
cache = {}
def lade(n):
    if n not in cache:
        d = gpd.read_file(raw / f'{n}.json'); k = next(c for c in ('shapeName', 'GI_NAME', 'gen', 'ADMIN_AREA_NAME', 'name') if c in d.columns); cache[n] = (d.set_crs(4326, allow_override=True), k)
    return cache[n]
def nimm(n, namen, lat, lng):
    d, k = lade(n); nn = namen.split('|'); m = d if namen == '.*' else d[d[k].isin(nn)]
    m = m[[g.distance(Point(lng, lat)) < 2.2 for g in m.geometry]]
    fehlt = set(nn) - set(m[k]) - {'.*'}
    return m.geometry.make_valid().union_all(), fehlt
def norm(s): return re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower().replace('ß', 'ss')).encode('ascii', 'ignore').decode())
staedte = []
for z in open(raw / 'cities500.txt', encoding='utf8'):
    f = z.split('\t'); staedte.append((DEUTSCH.get(f[1], f[1]), {norm(x) for x in [f[1], f[2]] + f[3].split(',') if x}, float(f[4]), float(f[5]), int(f[14] or 0), f[7]))
out = {}
for r in R:
    i = r['id']; lat, lng = map(float, r['geo'].split(',')); fehlt = set(); art = 'g'
    if i in EU:
        g = eu.loc[['PDO-' + k if 'PDO-' + k in eu.index else k for k in EU[i].split()]].geometry.make_valid().union_all()
    elif i in AU: g, fehlt = nimm('au', AU[i], lat, lng)
    elif i in US: g, fehlt = nimm('ava', US[i], lat, lng)
    elif i in VW: g, fehlt = nimm(*VW[i], lat, lng); art = 'v'
    else: g = HAND[i]; art = 'a'
    if i in ('lavaux', 'bodensee', 'tessin'): g = g.difference(seen)  # Gemeindegrenzen reichen dort bis in die Seemitte
    a = gpd.GeoSeries([g], crs=4326).to_crs(6933).area.iloc[0] / 1e6
    tol = min(0.01, max(0.0006, math.sqrt(a) / 111 / 260))
    g = g.buffer(tol).buffer(-tol).simplify(tol)
    teile = [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if p.geom_type == 'Polygon']
    gross = max(p.area for p in teile)
    teile = [Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > gross * 0.002]) for p in teile if p.area > gross * 0.003]
    g = MultiPolygon([orient(p, -1) for p in teile])  # d3: Aussenring im Uhrzeigersinn
    lp = g.representative_point(); p = Point(lng, lat); innen = g.distance(p)
    nah = [s for s in staedte if abs(s[2] - lat) < 2.5 and abs(s[3] - lng) < 3.2]
    orte, ohne = [], []
    for o in r['orte'].split('; '):
        e = EXTRA.get(o)
        t = sorted((s for s in nah if norm(o) in s[1]), key=lambda s: (s[5] in ('PPLX',), Point(s[3], s[2]).distance(g)))
        if e: orte.append([o, *e])
        elif t and Point(t[0][3], t[0][2]).distance(g) < 0.8: orte.append([o, round(t[0][2], 3), round(t[0][3], 3)])
        else: ohne.append(o)
    b = g.bounds; rand = max(0.25, (b[2] - b[0]) * 0.35)
    umland = sorted((s for s in nah if s[5] != 'PPLX' and not re.search(r'\d', s[0]) and b[0] - rand < s[3] < b[2] + rand and b[1] - rand < s[2] < b[3] + rand and s[0] not in {x[0] for x in orte}), key=lambda s: -s[4])[:7]
    out[i] = dict(art=art, km2=round(a), g=dict(type='MultiPolygon', coordinates=[[[[round(x, 4), round(y, 4)] for x, y in ring] for ring in p] for p in mapping(g)['coordinates']]), orte=orte, stadt=[[s[0], round(s[2], 3), round(s[3], 3)] for s in umland])
    print(f"{i:20}{art} {a:9.0f} km2 pkt-abstand {innen:.2f} teile {len(teile)} punkte {sum(len(p.exterior.coords) for p in teile)}", 'FEHLT ' + str(fehlt) if fehlt else '', 'ohne Ort ' + str(ohne) if ohne else '', '| ' + ', '.join(s[0] for s in umland))
ziel.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), 'utf8'); print(ziel.stat().st_size)
