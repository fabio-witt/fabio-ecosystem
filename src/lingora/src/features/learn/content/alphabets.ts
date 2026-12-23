import type { Lesson } from '../catalog';

// Lesson 0 of every course: the alphabet with a pronunciation hint and an
// example word per letter. Rows are "letter|sound|example|meaning".
// The lesson screen shows them as tappable tiles that read the letter and
// the example aloud. Ids (<course>-start0) are registered in
// supabase/migrations/*_alphabet_lessons.sql.

type AlphabetSpec = {
  name: string;
  intro: string;
  structure: string;
  tip: string;
  rows: string;
  /** Letters with a special sound (kept for reference and future exercises). */
  special: [string, string, string, string];
};

export type AlphabetLetter = { letter: string; sound: string; example: string; meaning?: string };

const specs: Record<string, AlphabetSpec> = {
  de: {
    name: 'German',
    intro: 'German has the 26 letters you know plus ä, ö, ü and ß. Most letters always sound the same, so you can read words the way they are written.',
    structure: 'ä ö ü = umlauts | ß = sharp s | w = v | z = ts | v = f',
    tip: 'Letter groups matter too: ei = "eye", ie = "ee", sch = "sh", ch = soft throaty h.',
    special: ['w', 'z', 'ü', 'ß'],
    rows: `a|a as in "father"|Apfel|apple
ä|e as in "bed"|Äpfel|apples
b|b|Ball|ball
c|ts or k|Café|café
d|d|Dach|roof
e|ay as in "say"|Esel|donkey
f|f|Fisch|fish
g|g as in "go"|Garten|garden
h|h|Haus|house
i|ee as in "see"|Igel|hedgehog
j|y as in "yes"|Jahr|year
k|k|Katze|cat
l|l|Löwe|lion
m|m|Mond|moon
n|n|Nase|nose
o|o as in "more"|Ofen|oven
ö|"er" with rounded lips|Öl|oil
p|p|Pferd|horse
q|kv (always qu)|Qualle|jellyfish
r|throaty r|Rad|wheel
s|z at the start, s at the end|Sonne|sun
ß|sharp ss|Straße|street
t|t|Tisch|table
u|oo as in "moon"|Uhr|clock
ü|"ee" with rounded lips|Tür|door
v|f (mostly)|Vogel|bird
w|v|Wasser|water
x|ks|Xylofon|xylophone
y|like ü|Typ|guy
z|ts|Zebra|zebra`,
  },
  gsw: {
    name: 'Zurich German',
    intro: 'Zurich German uses the German alphabet, but many words sound different from Standard German. The throaty ch is everywhere, and k is often said with a little "kch".',
    structure: 'ch = throaty kh (Chuchi) | k = kch | ä = open, like "cat" | ie, ue, üe = two sounds',
    tip: 'Swiss German has no fixed spelling: people write it the way they speak, so spellings can vary.',
    special: ['ch', 'k', 'ä', 'w'],
    rows: `a|a as in "father"|Aabig|evening
ä|open ä as in "cat"|Ärbet|work
b|soft b|Bueb|boy
c|only in foreign words|Café|café
ch|throaty kh as in "loch"|Chuchi|kitchen
d|soft d|Dorf|village
e|e as in "bed"|Esel|donkey
f|f|Fründ|friend
g|soft g|Gschänk|present
h|h|Huus|house
i|ee|Iis|ice
j|y as in "yes"|Jahr|year
k|kch (throaty)|Kafi|coffee
l|l|Liecht|light
m|m|Muetter|mother
n|n|Nase|nose
o|o as in "more"|Ofe|oven
ö|"er" with rounded lips|Öpfel|apple
p|p|Poscht|post office
q|kw (always qu)|Quartier|neighbourhood
r|rolled or throaty r|Rad|wheel
s|s (sch before t, p)|Sunne|sun
t|t|Tisch|table
u|oo as in "moon"|Uhr|clock
ü|"ee" with rounded lips|Tüür|door
v|f|Vogel|bird
w|v|Wasser|water
x|ks|Xylofon|xylophone
y|like i|Typ|guy
z|ts|Zmorge|breakfast`,
  },
  en: {
    name: 'English',
    intro: 'English has 26 letters. Each letter has a name (A = "ay", B = "bee") that you need for spelling words, for example your name or email address.',
    structure: 'Vowels: a e i o u | Letter names: A "ay" · E "ee" · I "eye" · J "jay" · R "ar" · W "double-u"',
    tip: 'Practise spelling your name out loud: "L-I-S-A". You will need it on the phone and at hotels.',
    special: ['e', 'i', 'w', 'h'],
    rows: `a|name "ay"|apple
b|name "bee"|ball
c|name "see"|cat
d|name "dee"|dog
e|name "ee"|egg
f|name "ef"|fish
g|name "jee"|garden
h|name "aitch"|house
i|name "eye"|island
j|name "jay"|juice
k|name "kay"|key
l|name "el"|lemon
m|name "em"|moon
n|name "en"|nose
o|name "oh"|orange
p|name "pee"|pen
q|name "kyoo"|queen
r|name "ar"|rain
s|name "es"|sun
t|name "tee"|table
u|name "yoo"|umbrella
v|name "vee"|voice
w|name "double-u"|water
x|name "eks"|box
y|name "why"|yellow
z|name "zed" (UK) / "zee" (US)|zebra`,
  },
  es: {
    name: 'Spanish',
    intro: 'Spanish has 27 letters: the 26 you know plus ñ. Spanish is read exactly as it is written, and the five vowels always sound short and clear.',
    structure: 'h = silent | j = strong h | ñ = ny | ll = y | v = like b',
    tip: 'Accents (á, é, í, ó, ú) do not change the letter, they only show which syllable is stressed.',
    special: ['h', 'j', 'ñ', 'z'],
    rows: `a|a as in "father"|agua|water
b|b|bueno|good
c|k, or th/s before e, i|casa|house
d|soft d|dedo|finger
e|e as in "bed"|elefante|elephant
f|f|fuego|fire
g|g, or strong h before e, i|gato|cat
h|silent|hola|hello
i|ee|isla|island
j|strong h|jamón|ham
k|k|kilo|kilo
l|l|luna|moon
m|m|mano|hand
n|n|noche|night
ñ|ny as in "canyon"|niño|child
o|o as in "more"|ojo|eye
p|p|perro|dog
q|k (always que, qui)|queso|cheese
r|tapped r (rr is rolled)|pero|but
s|s|sol|sun
t|t|tomate|tomato
u|oo|uva|grape
v|like b|vaca|cow
w|w|wifi|wifi
x|ks|taxi|taxi
y|y as in "yes"|yo|I
z|th (Spain) or s (Latin America)|zapato|shoe`,
  },
  fr: {
    name: 'French',
    intro: 'French has 26 letters plus accents and ç. Many letters at the end of a word are silent, and some vowels sound very different from English.',
    structure: 'h = silent | j = zh | u = "ee" with rounded lips | ç = s | é = ay · è = eh',
    tip: 'Final consonants are usually silent: petit sounds like "puh-tee". Remember the word CaReFuL: c, r, f and l at the end are often pronounced.',
    special: ['h', 'j', 'u', 'ç'],
    rows: `a|a as in "father"|ami|friend
b|b|bébé|baby
c|k, or s before e, i|café|coffee
ç|s|garçon|boy
d|d|dent|tooth
e|uh (é = ay, è = eh)|été|summer
f|f|feu|fire
g|g, or zh before e, i|gâteau|cake
h|silent|hôtel|hotel
i|ee|île|island
j|zh as in "measure"|jour|day
k|k|kilo|kilo
l|l|lune|moon
m|m|mer|sea
n|n|nuit|night
o|o|orange|orange
p|p|pain|bread
q|k (qu)|quatre|four
r|throaty r|rouge|red
s|s (z between vowels)|soleil|sun
t|t|table|table
u|"ee" with rounded lips|rue|street
v|v|vin|wine
w|v or w|wagon|carriage
x|ks|taxi|taxi
y|ee|yeux|eyes
z|z|zéro|zero`,
  },
  it: {
    name: 'Italian',
    intro: 'The Italian alphabet has 21 letters. J, K, W, X and Y only appear in foreign words. Italian is read the way it is written, and every vowel is pronounced.',
    structure: 'c / g before e, i = ch / j | ch / gh = k / g | h = silent | z = ts or dz',
    tip: 'Double consonants are held longer: pala (shovel) vs. palla (ball).',
    special: ['c', 'h', 'z', 'r'],
    rows: `a|a as in "father"|amico|friend
b|b|bello|beautiful
c|k, or ch before e, i|casa|house
d|d|dente|tooth
e|e as in "bed"|erba|grass
f|f|fiore|flower
g|g, or j before e, i|gelato|ice cream
h|silent (makes c and g hard)|hotel|hotel
i|ee|isola|island
l|l|luna|moon
m|m|mare|sea
n|n|notte|night
o|o|occhio|eye
p|p|pane|bread
q|k (always qu)|quattro|four
r|rolled r|rosso|red
s|s or z|sole|sun
t|t|tavola|table
u|oo|uva|grape
v|v|vino|wine
z|ts or dz|zucchero|sugar`,
  },
  rm: {
    name: 'Romansh',
    intro: 'Romansh uses the Latin alphabet with 26 letters plus è, é and ö in some words. Rumantsch Grischun is read quite regularly – learn a few letter groups and you can pronounce almost every word.',
    structure: 'ch = tch (or k before a, o, u in loans) | tg = soft tch | gl = lli as in "million" | gn = ny | sch = sh | z = ts',
    tip: 'The groups tg (tgaun, dog) and gl (glieud, people) have no exact English match – listen to them several times.',
    special: ['tg', 'gl', 'gn', 'sch'],
    rows: `a|a as in "father"|aua|water
b|b|bun|good
c|k, or ts before e, i|cudesch|book
ch|tch|chasa|house
d|d|di|day
e|e as in "bed"|egl|eye
f|f|fanestra|window
g|g, or dj before e, i|gat|cat
gl|lli as in "million"|glieud|people
gn|ny as in "canyon"|muntogna|mountain
h|silent|hotel|hotel
i|ee|insla|island
j|y as in "yes"|jau|I
l|l|lev|light
m|m|mamma|mum
n|n|notg|night
o|o|onn|year
p|p|paun|bread
qu|kw|quatter|four
r|rolled r|rusch|red
s|s|sulegl|sun
sch|sh|plaschair|pleasure
t|t|tschiel|sky
tg|soft tch|tgaun|dog
u|oo|uss|door
v|v|vin|wine
z|ts|zucher|sugar`,
  },
  sk: {
    name: 'Slovak',
    intro: 'The Slovak alphabet has 46 letters: the Latin letters plus letters with a háček (č, š, ž, ď, ť, ň, ľ, dž), long vowels with a čiarka (á, é, í, ó, ú, ý, ĺ, ŕ), ä and ô. Slovak is read exactly as it is written, and the first syllable is always stressed.',
    structure: 'čiarka (´) = long sound | háček (ˇ) = soft or “sh” sound | ä = e | ô = uo | ch = one letter, like German “Bach”',
    tip: 'Stress is always on the first syllable – even in long words: ČÍtanka, BRAtislava.',
    special: ['ä', 'ô', 'ľ', 'ch'],
    rows: `a|a as in "cut"|auto|car
á|long a as in "father"|áno|yes
ä|e as in "bed"|mäso|meat
b|b|brat|brother
c|ts|cesta|road
č|ch as in "church"|čaj|tea
d|d|dom|house
ď|soft d (dy)|ďakujem|thank you
dz|dz|medzi|between
dž|j as in "jam"|džús|juice
e|e as in "bed"|euro|euro
é|long e|dobré|good
f|f|film|film
g|g|gitara|guitar
h|voiced h|hora|mountain
ch|ch as in Scottish "loch"|chlieb|bread
i|i|izba|room
í|long ee|cítiť|to feel
j|y as in "yes"|jablko|apple
k|k|káva|coffee
l|l|leto|summer
ľ|soft l (ly)|ľúbiť|to love
m|m|more|sea
n|n|noc|night
ň|ny as in "canyon"|kôň|horse
o|o|okno|window
ô|uo|stôl|table
p|p|pošta|post office
r|rolled r|ruka|hand
s|s|syr|cheese
š|sh|škola|school
t|t|telefón|phone
ť|soft t (ty)|ťava|camel
u|oo as in "book"|ulica|street
ú|long oo|úsmev|smile
v|v|voda|water
y|i (hard)|syn|son
ý|long ee|býk|bull
z|z|zima|winter
ž|s as in "pleasure"|žena|woman`,
  },
  cs: {
    name: 'Czech',
    intro: 'The Czech alphabet has 42 letters: the Latin letters plus letters with a háček (č, ř, š, ž, ď, ť, ň, ě), long vowels with a čárka (á, é, í, ó, ú, ý) and ů. Czech is read as it is written, and the first syllable is always stressed.',
    structure: 'čárka (´) and kroužek (ů) = long sound | háček (ˇ) = soft or “sh” sound | ř = r and ž at once | ch = one letter, like German “Bach”',
    tip: 'Stress is always on the first syllable: PRAha, DĚkuji, DObrý den.',
    special: ['ř', 'ě', 'ů', 'ch'],
    rows: `a|a as in "cut"|auto|car
á|long a as in "father"|ano|yes
b|b|bratr|brother
c|ts|cesta|road
č|ch as in "church"|čaj|tea
d|d|dveře|door
ď|soft d (dy)|ďábel|devil
e|e as in "bed"|euro|euro
é|long e|mléko|milk
ě|ye as in "yes"|děkuji|thank you
f|f|film|film
g|g|guma|rubber
h|voiced h|hora|mountain
ch|ch as in Scottish "loch"|chléb|bread
i|i|ikona|icon
í|long ee|víno|wine
j|y as in "yes"|jablko|apple
k|k|káva|coffee
l|l|léto|summer
m|m|moře|sea
n|n|noc|night
ň|ny as in "canyon"|kůň|horse
o|o|okno|window
ó|long o|móda|fashion
p|p|pošta|post office
r|rolled r|ruka|hand
ř|rolled r and ž together|řeka|river
s|s|sýr|cheese
š|sh|škola|school
t|t|telefon|phone
ť|soft t (ty)|ťuk|knock
u|oo as in "book"|ulice|street
ú|long oo (at the start of a word)|úsměv|smile
ů|long oo (inside a word)|dům|house
v|v|voda|water
y|i|syn|son
ý|long ee|výlet|trip
z|z|zima|winter
ž|s as in "pleasure"|žena|woman`,
  },
  uk: {
    name: 'Ukrainian',
    intro: 'Ukrainian is written in the Cyrillic alphabet with 33 letters. Some letters look familiar but sound different (В = v, Н = n, Р = r, С = s). Letters typical for Ukrainian are і, ї, є and ґ. Words are read as they are written; stress varies and is learned with each word.',
    structure: 'и = i as in “sit” | і = ee | ї = yee | є = ye | ґ = hard g, г = voiced h | ь softens the letter before it | ’ (apostrophe) separates: п’ять',
    tip: 'Many letters are false friends: Р is r, Н is n, С is s, В is v, Х is ch as in “loch”.',
    special: ['ї', 'є', 'ґ', 'щ'],
    rows: `а|a as in "father"|авто|car
б|b|брат|brother
в|v|вода|water
г|voiced h|гора|mountain
ґ|g as in "go"|ґанок|porch
д|d|дім|home
е|e as in "bed"|екзамен|exam
є|ye as in "yes"|Європа|Europe
ж|s as in "pleasure"|жінка|woman
з|z|зима|winter
и|i as in "sit"|син|son
і|ee as in "see"|ім’я|name
ї|yee|їжа|food
й|y as in "boy"|йогурт|yogurt
к|k|кава|coffee
л|l|літо|summer
м|m|море|sea
н|n|ніч|night
о|o|око|eye
п|p|пошта|post office
р|rolled r|рука|hand
с|s|сир|cheese
т|t|телефон|phone
у|oo|вулиця|street
ф|f|фільм|film
х|ch as in Scottish "loch"|хліб|bread
ц|ts|цукор|sugar
ч|ch as in "church"|чай|tea
ш|sh|школа|school
щ|shch|щастя|happiness
ь|soft sign (no sound)|сіль|salt
ю|yu|юнак|young man
я|ya|яблуко|apple`,
  },
  da: {
    name: 'Danish',
    intro: 'Danish uses the Latin alphabet plus æ, ø and å at the end. Spelling and pronunciation differ a lot: many letters are soft or silent, and the “stød” (a short catch in the voice) can change meaning.',
    structure: 'æ = open e · ø = like German ö · å = like o in “for” | soft d (“blød d”) in mad, hvad | silent d in “guld” | stød = short catch',
    tip: 'Listen a lot: Danish is famous for swallowing sounds. Mad (food) sounds like “madh”.',
    special: ['æ', 'ø', 'å', 'y'],
    rows: `a|a as in "car" or short "hat"|abe|monkey
b|b|bog|book
c|s or k|cykel|bicycle
d|d, or soft "th" after a vowel|dag|day
e|e as in "bed"|elefant|elephant
f|f|fisk|fish
g|g, often silent after a vowel|gade|street
h|h (silent before v and j)|hus|house
i|ee|is|ice cream
j|y as in "yes"|jul|Christmas
k|k|kaffe|coffee
l|l|lys|light
m|m|mad|food
n|n|nat|night
o|o|ost|cheese
p|p|pige|girl
r|guttural r|rød|red
s|s|sol|sun
t|t|tak|thanks
u|oo|ugle|owl
v|v|vand|water
y|like German ü|by|town
æ|open e as in "air"|æble|apple
ø|like German ö|øl|beer
å|o as in "for"|år|year`,
  },
  ro: {
    name: 'Romanian',
    intro: 'Romanian uses the Latin alphabet with five extra letters: ă, â, î, ș and ț. It is mostly read as written. Stress varies and is learned with each word.',
    structure: 'ă = the “uh” in “sofa” · â / î = a dark i (same sound) · ș = sh · ț = ts | ce, ci = che, chi · che, chi = ke, ki',
    tip: 'î is written at the start and end of words, â in the middle: înțeleg, România. Both sound the same.',
    special: ['ă', 'î', 'ș', 'ț'],
    rows: `a|a as in "father"|apă|water
ă|uh as in "sofa"|mămăligă|polenta
â|dark i (in the middle of a word)|pâine|bread
b|b|bere|beer
c|k, or ch before e and i|cafea|coffee
d|d|drum|road
e|e as in "bed"|elev|pupil
f|f|floare|flower
g|g, or j before e and i|gară|station
h|h|hartă|map
i|ee|inimă|heart
î|dark i (at the start or end)|înghețată|ice cream
j|s as in "pleasure"|joc|game
k|k (foreign words)|kilogram|kilogram
l|l|lapte|milk
m|m|mare|sea
n|n|noapte|night
o|o|om|person
p|p|pește|fish
r|rolled r|râu|river
s|s|soare|sun
ș|sh|școală|school
t|t|tren|train
ț|ts|țară|country
u|oo|unu|one
v|v|vin|wine
x|ks|taxi|taxi
z|z|zi|day`,
  },
  ko: {
    name: 'Korean',
    intro: 'Korean is written in Hangul, an alphabet invented in 1443. 14 basic consonants and 10 basic vowels are grouped into syllable blocks: 한 = ㅎ + ㅏ + ㄴ. Learn the letters and you can read any word.',
    structure: 'syllable block = consonant + vowel (+ final consonant) | ㅇ is silent at the start and “ng” at the end | doubled consonants (ㄲ, ㄸ, ㅃ, ㅆ, ㅉ) are tense',
    tip: 'Read each block as one syllable: 한국 = han + guk.',
    special: ['ㅇ', 'ㄹ', 'ㅓ', 'ㅡ'],
    rows: `ㄱ|g / k|가방 (gabang)|bag
ㄴ|n|나무 (namu)|tree
ㄷ|d / t|다리 (dari)|bridge, leg
ㄹ|r / l|라면 (ramyeon)|instant noodles
ㅁ|m|물 (mul)|water
ㅂ|b / p|밥 (bap)|rice, meal
ㅅ|s|사람 (saram)|person
ㅇ|silent at the start, ng at the end|아이 (ai)|child
ㅈ|j|집 (jip)|house
ㅊ|ch|차 (cha)|tea, car
ㅋ|k (aspirated)|커피 (keopi)|coffee
ㅌ|t (aspirated)|토마토 (tomato)|tomato
ㅍ|p (aspirated)|포도 (podo)|grapes
ㅎ|h|하나 (hana)|one
ㅏ|a|아빠 (appa)|dad
ㅓ|eo, like “o” in “son”|어머니 (eomeoni)|mother
ㅗ|o|오이 (oi)|cucumber
ㅜ|u|우유 (uyu)|milk
ㅡ|eu, unrounded u|그 (geu)|that
ㅣ|i|이 (i)|tooth
ㅐ|ae, like “e” in “bed”|개 (gae)|dog
ㅔ|e|게 (ge)|crab
ㅑ|ya|야구 (yagu)|baseball
ㅠ|yu|유리 (yuri)|glass`,
  },
  fi: {
    name: 'Finnish',
    intro: 'Finnish uses the Latin alphabet plus ä and ö. Every letter is pronounced, and a doubled letter is held longer: tuli (fire) vs. tuuli (wind), kuka (who) vs. kukka (flower). The first syllable is always stressed.',
    structure: 'double vowel = long vowel · double consonant = longer consonant | ä like “a” in “cat” · ö like German ö · y like German ü | stress on the first syllable',
    tip: 'Length changes meaning: tapan (I kill) and tapaan (I meet). Hold double letters.',
    special: ['ä', 'ö', 'y', 'aa'],
    rows: `a|a as in "father"|auto|car
b|b (loan words)|bussi|bus
d|d|kadulla|in the street
e|e as in "bed"|ehkä|maybe
g|g (loan words, and ng)|kenkä|shoe
h|h|hyvä|good
i|i|ilta|evening
j|y as in "yes"|juna|train
k|k|kahvi|coffee
l|l|lumi|snow
m|m|maa|country
n|n|nimi|name
o|o|olut|beer
p|p|pöytä|table
r|rolled r|ruoka|food
s|s|sauna|sauna
t|t|talo|house
u|oo|uusi|new
v|v|vesi|water
y|like German ü|yö|night
ä|a as in "cat"|äiti|mother
ö|like German ö|kesämökki|summer cottage`,
  },
  hu: {
    name: 'Hungarian',
    intro: 'Hungarian uses the Latin alphabet with long vowels (á, é, í, ó, ő, ú, ű) and letter pairs that count as one letter (cs, gy, ly, ny, sz, ty, zs). It is read as written, with stress always on the first syllable.',
    structure: 's = sh · sz = s · zs = s in “pleasure” · cs = ch · gy = soft d (dy) · ny = ny in “canyon” · ty = soft t | accent = long vowel; ő, ű = long ö, ü',
    tip: 'Watch s and sz: Budapest is said “Budapesht”, and szia is said “sia”.',
    special: ['ő', 'ű', 'gy', 'sz'],
    rows: `a|o as in "hot" (rounded)|alma|apple
á|long a as in "father"|ház|house
b|b|bor|wine
c|ts|cukor|sugar
cs|ch as in "church"|csoki|chocolate
d|d|dél|noon, south
e|e as in "bed"|egy|one
é|long e as in "they"|év|year
f|f|fa|tree
g|g as in "go"|gomba|mushroom
gy|soft d (dy)|gyerek|child
h|h|hal|fish
i|i|igen|yes
í|long ee|víz|water
j|y as in "yes"|jó|good
k|k|kávé|coffee
l|l|lány|girl
ly|y as in "yes"|hely|place
m|m|magyar|Hungarian
n|n|nap|sun, day
ny|ny as in "canyon"|nyár|summer
o|o|orvos|doctor
ó|long o|óra|hour, clock
ö|like German ö|öt|five
ő|long ö|nő|woman
p|p|pénz|money
r|rolled r|reggel|morning
s|sh|só|salt
sz|s|szia|hi
t|t|tej|milk
ty|soft t (ty)|kutya|dog
u|u|utca|street
ú|long u|út|road
ü|like German ü|ül|sits
ű|long ü|tűz|fire
v|v|vonat|train
z|z|zene|music
zs|s as in "pleasure"|zseb|pocket`,
  },
  vi: {
    name: 'Vietnamese',
    intro: 'Vietnamese uses the Latin alphabet with extra letters (ă, â, đ, ê, ô, ơ, ư) and six tones marked on the vowel. The tone changes the meaning: ma (ghost), má (mother), mà (but), mả (grave), mã (horse), mạ (rice seedling).',
    structure: 'ngang (flat): ma · sắc (rising): má · huyền (falling): mà · hỏi (dipping): mả · ngã (broken): mã · nặng (heavy, low): mạ | đ = d · d = z (north) / y (south)',
    tip: 'Learn every word with its tone from the start: the tone is part of the word.',
    special: ['đ', 'ơ', 'ư', 'ă'],
    rows: `a|a as in "father"|ba|three
ă|short a|ăn|eat
â|short uh|cần|need
b|b|bàn|table
c|k|cà phê|coffee
d|z (north) / y (south)|da|skin
đ|d|đi|go
e|e as in "bed"|em|younger sibling
ê|e as in "they"|đêm|night
g|g|gà|chicken
h|h|hai|two
i|ee|đi|go
k|k (before i, e, ê)|kem|ice cream
l|l|lạnh|cold
m|m|mẹ|mother
n|n|nước|water
o|o as in "law"|to|big
ô|o as in "go"|ô tô|car
ơ|uh as in "sir"|cơm|rice
p|p (mostly at the end)|đẹp|beautiful
q|kw (always qu)|quán|shop
r|z (north) / r (south)|rau|vegetables
s|s / sh|sáu|six
t|t|tôi|I
u|oo|mua|buy
ư|unrounded oo|người|person
v|v|vui|happy
x|s|xe|vehicle
y|ee|yêu|love`,
  },
  bg: {
    name: 'Bulgarian',
    intro: 'Bulgarian is written in the Cyrillic alphabet, which was created in Bulgaria. It has 30 letters. Words are read as written; stress varies and is learned with each word.',
    structure: 'ъ = the “uh” in “sofa” · щ = sht · ю = yu · я = ya | В = v, Н = n, Р = r, С = s (false friends)',
    tip: 'щ is “sht” in Bulgarian (in Russian it is “shch”): още = oshte (still).',
    special: ['ъ', 'щ', 'ж', 'ю'],
    rows: `а|a|автобус|bus
б|b|брат|brother
в|v|вода|water
г|g|град|city
д|d|ден|day
е|e as in "bed"|есен|autumn
ж|s as in "pleasure"|жена|woman
з|z|зима|winter
и|ee|име|name
й|y as in "boy"|йогурт|yogurt
к|k|кафе|coffee
л|l|лято|summer
м|m|море|sea
н|n|нощ|night
о|o|око|eye
п|p|поща|post office
р|rolled r|ръка|hand
с|s|сирене|white cheese
т|t|театър|theatre
у|oo|улица|street
ф|f|филм|film
х|ch as in Scottish "loch"|хляб|bread
ц|ts|цвете|flower
ч|ch as in "church"|чай|tea
ш|sh|шапка|hat
щ|sht|щастие|happiness
ъ|uh as in "sofa"|България|Bulgaria
ь|softens (only before o)|шофьор|driver
ю|yu|юли|July
я|ya|ябълка|apple`,
  },
  sw: {
    name: 'Swahili',
    intro: 'Swahili uses the Latin alphabet without q and x. It is read exactly as written: five clear vowels, every letter pronounced. Stress is almost always on the second-to-last syllable.',
    structure: 'a e i o u as in Italian | ng’ = ng in “singer” · ny = ny in “canyon” · dh = th in “this” · th = th in “think” | stress on the second-to-last syllable',
    tip: 'Every syllable ends in a vowel: ra-fi-ki (friend), ha-ba-ri (news).',
    special: ['ng’', 'ny', 'dh', 'th'],
    rows: `a|a as in "father"|asante|thanks
b|b|baba|father
ch|ch as in "church"|chai|tea
d|d|dada|sister
dh|th as in "this"|dhahabu|gold
e|e as in "bed"|embe|mango
f|f|fedha|money
g|g as in "go"|gari|car
h|h|habari|news
i|ee|imba|sing
j|j|jina|name
k|k|kahawa|coffee
l|l|leo|today
m|m|maji|water
n|n|nyumba|house
ng’|ng as in "singer"|ng’ombe|cow
ny|ny as in "canyon"|nyama|meat
o|o|ondoka|leave
p|p|pesa|money
r|r|rafiki|friend
s|s|samaki|fish
t|t|tatu|three
th|th as in "think"|thelathini|thirty
u|oo|ugali|maize porridge
v|v|vizuri|well
w|w|wewe|you
y|y as in "yes"|yai|egg
z|z|zawadi|gift`,
  },
  he: {
    name: 'Hebrew',
    intro: 'Hebrew is written right to left with 22 consonant letters. Vowels are usually not written; learners and children’s books add small dots (nikud). Five letters have a special form at the end of a word: ך ם ן ף ץ.',
    structure: 'right to left | consonants only, vowels guessed from the word | final forms: כ→ך מ→ם נ→ן פ→ף צ→ץ | בּ = b, ב = v · כּ = k, כ = ch · פּ = p, פ = f',
    tip: 'Learn words with their sound: שלום is written sh-l-o-m and read shalom.',
    special: ['א', 'ע', 'ח', 'ש'],
    rows: `א|silent carrier of a vowel|אבא (aba)|dad
ב|b or v|בית (bayit)|house
ג|g|גן (gan)|garden
ד|d|דג (dag)|fish
ה|h|הר (har)|mountain
ו|v, or the vowel o/u|ורד (vered)|rose
ז|z|זמן (zman)|time
ח|ch as in Scottish "loch"|חלב (chalav)|milk
ט|t|טוב (tov)|good
י|y, or the vowel i|ים (yam)|sea
כ|k or ch (final ך)|כלב (kelev)|dog
ל|l|לחם (lechem)|bread
מ|m (final ם)|מים (mayim)|water
נ|n (final ן)|נר (ner)|candle
ס|s|ספר (sefer)|book
ע|silent or a throat sound|עיר (ir)|city
פ|p or f (final ף)|פרח (perach)|flower
צ|ts (final ץ)|צבע (tseva)|colour
ק|k|קפה (kafe)|coffee
ר|guttural r|רגל (regel)|foot, leg
ש|sh or s|שמש (shemesh)|sun
ת|t|תפוח (tapuach)|apple`,
  },
  hi: {
    name: 'Hindi',
    intro: 'Hindi is written in Devanagari, from left to right, with a line along the top of each word. Each consonant carries an “a” sound; other vowels are shown with signs around the consonant: क ka, कि ki, की kī, कु ku.',
    structure: 'consonant + inherent a: क = ka | vowel signs: का kā · कि ki · की kī · कु ku · के ke · को ko | ं (bindu) = nasal | aspirated pairs: क/ख · ग/घ · त/थ · द/ध',
    tip: 'Aspiration matters: कल (kal, yesterday/tomorrow) and खल (khal) are different words.',
    special: ['ा', 'ि', 'ी', 'ं'],
    rows: `अ|a as in "about"|अब (ab)|now
आ|long ā|आम (ām)|mango
इ|short i|इधर (idhar)|here
ई|long ī|ईद (īd)|Eid
उ|short u|उधर (udhar)|there
ए|e|एक (ek)|one
ओ|o|ओर (or)|direction
क|ka|कमरा (kamrā)|room
ख|kha (aspirated)|खाना (khānā)|food
ग|ga|गाड़ी (gāṛī)|car
घ|gha (aspirated)|घर (ghar)|house
च|cha|चाय (chāy)|tea
ज|ja|जल (jal)|water
ट|ṭa (tongue curled back)|टमाटर (ṭamāṭar)|tomato
त|ta (tongue on teeth)|तीन (tīn)|three
द|da (tongue on teeth)|दस (das)|ten
न|na|नाम (nām)|name
प|pa|पानी (pānī)|water
ब|ba|बस (bas)|bus
म|ma|माँ (mā̃)|mother
य|ya|यह (yah)|this
र|ra|रात (rāt)|night
ल|la|लाल (lāl)|red
व|va / wa|वह (vah)|he, she, that
स|sa|सात (sāt)|seven
श|sha|शहर (shahar)|city
ह|ha|हाथ (hāth)|hand`,
  },
  et: {
    name: 'Estonian',
    intro: 'Estonian uses the Latin alphabet plus õ, ä, ö and ü. Words are read as written, with stress on the first syllable. Like Finnish, it has three degrees of length: sada, saada, saada (written the same in the last two, but said longer).',
    structure: 'õ = unrounded o (unique to Estonian) · ä = a in “cat” · ö, ü = like German | double letters = long sounds | stress on the first syllable',
    tip: 'õ is the hardest sound: say “o” with your lips spread, not rounded.',
    special: ['õ', 'ä', 'ö', 'ü'],
    rows: `a|a as in "father"|aeg|time
b|b (soft, like a weak p)|buss|bus
d|d (soft, like a weak t)|delfiin|dolphin
e|e as in "bed"|ema|mother
g|g (soft, like a weak k)|graafik|schedule
h|h|hommik|morning
i|ee|isa|father
j|y as in "yes"|jõgi|river
k|k|kohv|coffee
l|l|lumi|snow
m|m|maja|house
n|n|nimi|name
o|o|öö|night
p|p|piim|milk
r|rolled r|raha|money
s|s|saun|sauna
t|t|tee|road, tea
u|oo|uus|new
v|v|vesi|water
õ|unrounded o, unique to Estonian|õun|apple
ä|a as in "cat"|päev|day
ö|like German ö|öö|night
ü|like German ü|üks|one`,
  },
  th: {
    name: 'Thai',
    intro: 'Thai has its own script with 44 consonants and many vowel signs that can sit before, after, above or below the consonant. Words are written without spaces. Thai has five tones, shown by tone marks and the consonant class.',
    structure: 'consonant classes (high, mid, low) + tone marks decide the tone | vowel signs around the consonant: กา kaa · กิ ki · กุ ku · เก ke | no spaces between words, spaces end a sentence',
    tip: 'Start by recognising a few common words as whole shapes: สวัสดี, ขอบคุณ, ไม่.',
    special: ['ก', 'ข', 'ง', 'ร'],
    rows: `ก|k (g)|ไก่ (kai)|chicken
ข|kh|ไข่ (khai)|egg
ค|kh|ควาย (khwai)|buffalo
ง|ng|งู (ngu)|snake
จ|j|จาน (jan)|plate
ช|ch|ช้าง (chang)|elephant
ด|d|เด็ก (dek)|child
ต|t (dt)|เต่า (tao)|turtle
ท|th|ทหาร (thahan)|soldier
น|n|หนู (nu)|mouse
บ|b|ใบไม้ (bai mai)|leaf
ป|p (bp)|ปลา (pla)|fish
พ|ph|พาน (phan)|tray
ม|m|ม้า (ma)|horse
ย|y|ยักษ์ (yak)|giant
ร|r|เรือ (ruea)|boat
ล|l|ลิง (ling)|monkey
ว|w|แหวน (waen)|ring
ส|s|เสือ (suea)|tiger
ห|h|หีบ (hip)|chest
อ|silent carrier of a vowel|อ่าง (ang)|basin`,
  },
  is: {
    name: 'Icelandic',
    intro: 'Icelandic uses the Latin alphabet with extra letters kept from Old Norse: þ (thorn), ð (eth), æ and ö, plus accented vowels that are different letters (á, é, í, ó, ú, ý). Stress is always on the first syllable.',
    structure: 'þ = th in “think” · ð = th in “this” · æ = “eye” · á = “ow” · ó = “oh” · ú = “oo” · au = like French “œil” | ll = tl sound (Eyjafjallajökull)',
    tip: 'Accented vowels are separate letters with their own sounds: a (cat) vs. á (cow).',
    special: ['þ', 'ð', 'æ', 'ö'],
    rows: `a|a as in "cat"|api|monkey
á|ow as in "cow"|á|river
b|b|bók|book
d|d|dagur|day
ð|th as in "this"|góður|good
e|e as in "bed"|epli|apple
é|ye as in "yes"|ég|I
f|f, v between vowels|fiskur|fish
g|g|góðan daginn|good day
h|h|hús|house
i|i as in "sit"|inn|in
í|ee|ís|ice cream
j|y as in "yes"|jól|Christmas
k|k|kaffi|coffee
l|l (ll = tl)|land|country
m|m|mamma|mum
n|n|nótt|night
o|o as in "hot"|og|and
ó|oh|ódýr|cheap
p|p|peningar|money
r|rolled r|rigning|rain
s|s|sól|sun
t|t|takk|thanks
u|ü-like short vowel|undir|under
ú|oo|út|out
v|v|vatn|water
y|i as in "sit"|yfir|over
ý|ee|ýsa|haddock
þ|th as in "think"|þú|you
æ|eye|æfing|exercise
ö|like German ö|öl|beer`,
  },
  tl: {
    name: 'Tagalog',
    intro: 'Tagalog (Filipino) uses the Latin alphabet with 28 letters, including ñ and ng. Native words use 20 core letters; c, f, j, q, v, x and z appear in loan words. Words are read as written.',
    structure: 'five vowels a e i o u, clearly pronounced | ng = ng in “singer”, also at the start of words: ngayon (now) | “mga” = manga, the plural marker',
    tip: 'The small word “mga” (said manga) makes nouns plural: mga bata (children).',
    special: ['ng', 'ñ', 'mga', 'po'],
    rows: `a|a as in "father"|aso|dog
b|b|bahay|house
k|k|kape|coffee
d|d|daan|road
e|e as in "bed"|eroplano|plane
g|g as in "go"|gabi|night
h|h|hapon|afternoon
i|ee|isda|fish
l|l|libro|book
m|m|mesa|table
n|n|nanay|mother
ñ|ny (Spanish loans)|Santo Niño|Holy Child
ng|ng as in "singer"|ngayon|now
o|o|oras|time, hour
p|p|pera|money
r|tapped r|relo|watch
s|s|salamat|thanks
t|t|tubig|water
u|oo|ulan|rain
w|w|wala|none
y|y as in "yes"|yelo|ice`,
  },
  fa: {
    name: 'Persian',
    intro: 'Persian is written right to left in an Arabic-based script with 32 letters, four more than Arabic (پ چ ژ گ). Short vowels are usually not written. Letters change shape depending on their place in the word.',
    structure: 'right to left | short vowels a, e, o mostly not written | extra letters: پ p · چ ch · ژ zh · گ g | some letters never join to the left: ا د ذ ر ز ژ و',
    tip: 'Learn words with their sound: کتاب is written k-t-â-b and read ketâb.',
    special: ['پ', 'چ', 'ژ', 'گ'],
    rows: `ا|â (long a), or carrier of a vowel|آب (âb)|water
ب|b|برادر (barâdar)|brother
پ|p|پدر (pedar)|father
ت|t|تهران (tehrân)|Tehran
ج|j|جا (jâ)|place
چ|ch|چای (chây)|tea
خ|kh as in Scottish "loch"|خانه (khâne)|house
د|d|دوست (dust)|friend
ر|rolled r|روز (ruz)|day
ز|z|زن (zan)|woman
ژ|zh as in "pleasure"|ژاپن (zhâpon)|Japan
س|s|سلام (salâm)|hello
ش|sh|شب (shab)|night
ف|f|فارسی (fârsi)|Persian
ق|gh (throaty)|قهوه (ghahve)|coffee
ک|k|کتاب (ketâb)|book
گ|g|گل (gol)|flower
ل|l|لطفاً (lotfan)|please
م|m|مادر (mâdar)|mother
ن|n|نان (nân)|bread
و|v, or the vowels u/o|ورزش (varzesh)|sport
ه|h|هفت (haft)|seven
ی|y, or the vowel i|یک (yek)|one`,
  },
  lt: {
    name: 'Lithuanian',
    intro: 'Lithuanian uses the Latin alphabet with extra letters: ą, ę, į, ų (once nasal, now long), ė, ū, č, š, ž. It is read as written. Stress moves and is learned with each word.',
    structure: 'č = ch · š = sh · ž = s in “pleasure” | ė = long closed e · ū = long u | ą ę į ų = long vowels | y = long i',
    tip: 'y is a vowel in Lithuanian: it sounds like a long “ee”, as in “vyras” (man).',
    special: ['ė', 'ū', 'š', 'ž'],
    rows: `a|a|alus|beer
ą|long a|ąžuolas|oak
b|b|batas|shoe
c|ts|cukrus|sugar
č|ch|čia|here
d|d|diena|day
e|open e|eglė|spruce
ę|long open e|gręžti|to drill
ė|long closed e|gėlė|flower
f|f (loan words)|filmas|film
g|g|gatvė|street
h|h (loan words)|humoras|humour
i|short i|ir|and
į|long i|į|into
y|long ee|vyras|man
j|y as in "yes"|jūra|sea
k|k|kava|coffee
l|l|laikas|time
m|m|mama|mum
n|n|namas|house
o|o|obuolys|apple
p|p|pinigai|money
r|rolled r|ranka|hand
s|s|saulė|sun
š|sh|šuo|dog
t|t|tėvas|father
u|short u|upė|river
ų|long u|rūgščių|sour (gen. pl.)
ū|long u|ūkis|farm
v|v|vanduo|water
z|z|zuikis|hare
ž|s as in "pleasure"|žmogus|person`,
  },
  sl: {
    name: 'Slovenian',
    intro: 'Slovenian uses the Latin alphabet with three extra letters: č, š and ž. It is read as written. There is no q, w, x or y in native words.',
    structure: 'č = ch · š = sh · ž = s in “pleasure” · c = ts | l at the end of a word often sounds like w: bil = biw',
    tip: 'In the past participle the l often sounds like a w: bil (was) is said “biw”.',
    special: ['č', 'š', 'ž', 'c'],
    rows: `a|a|avto|car
b|b|brat|brother
c|ts|cesta|road
č|ch|čaj|tea
d|d|dan|day
e|e|ena|one
f|f|film|film
g|g|gora|mountain
h|ch as in Scottish "loch"|hiša|house
i|ee|ime|name
j|y as in "yes"|jabolko|apple
k|k|kava|coffee
l|l (w at the end)|leto|year
m|m|mesto|city
n|n|noč|night
o|o|oče|father
p|p|pivo|beer
r|rolled r|riba|fish
s|s|sonce|sun
š|sh|šola|school
t|t|torta|cake
u|oo|ura|hour
v|v|voda|water
z|z|zima|winter
ž|s as in "pleasure"|žena|wife`,
  },
  lv: {
    name: 'Latvian',
    intro: 'Latvian uses the Latin alphabet with a long-vowel line (ā, ē, ī, ū) and soft consonants with a comma or háček (ķ, ļ, ņ, ģ, č, š, ž). It is read as written, with stress on the first syllable.',
    structure: 'macron = long vowel: ā ē ī ū | č = ch · š = sh · ž = s in “pleasure” | ģ ķ ļ ņ = soft g, k, l, n',
    tip: 'Length changes meaning: kazas (goats) and kāzas (wedding).',
    special: ['ā', 'ē', 'ķ', 'ņ'],
    rows: `a|short a|alus|beer
ā|long a|māja|house
b|b|brālis|brother
c|ts|cukurs|sugar
č|ch|čūska|snake
d|d|diena|day
e|short e|ezers|lake
ē|long e|ēdiens|food
f|f|filma|film
g|g|gads|year
ģ|soft g (dy)|ģimene|family
h|h|humors|humour
i|short i|iela|street
ī|long ee|īss|short
j|y as in "yes"|jūra|sea
k|k|kafija|coffee
ķ|soft k (ty)|ķirsis|cherry
l|l|laiks|time, weather
ļ|soft l (ly)|ļoti|very
m|m|mamma|mum
n|n|nauda|money
ņ|soft n (ny)|ņemt|to take
o|uo / o|ola|egg
p|p|pilsēta|city
r|rolled r|roka|hand
s|s|saule|sun
š|sh|šodien|today
t|t|tēvs|father
u|short u|upe|river
ū|long u|ūdens|water
v|v|vējš|wind
z|z|zivs|fish
ž|s as in "pleasure"|žurnāls|magazine`,
  },
  sq: {
    name: 'Albanian',
    intro: 'Albanian uses the Latin alphabet with 36 letters, including ç, ë and nine letter pairs that count as one letter (dh, gj, ll, nj, rr, sh, th, xh, zh). It is read as written.',
    structure: 'ë = the “uh” in “sofa” (often silent at the end) · ç = ch · q = soft ky · gj = soft gy · x = dz · xh = j | dh = th in “this” · th = th in “think” · rr = rolled r · r = tapped r',
    tip: 'Final ë is usually silent: shtëpi-ë sounds like “shtëpi”, but mirë sounds like “mir”.',
    special: ['ë', 'ç', 'gj', 'xh'],
    rows: `a|a|ajo|she
b|b|bukë|bread
c|ts|cili|which
ç|ch|çaj|tea
d|d|det|sea
dh|th as in "this"|dhjetë|ten
e|e as in "bed"|emër|name
ë|uh as in "sofa"|ëmbël|sweet
f|f|fjalë|word
g|g|gur|stone
gj|soft gy|gjuhë|language
h|h|hënë|moon
i|ee|ishull|island
j|y as in "yes"|jam|I am
k|k|kafe|coffee
l|light l|libër|book
ll|dark l|llamba|lamp
m|m|mal|mountain
n|n|nënë|mother
nj|ny as in "canyon"|një|one
o|o|orë|hour
p|p|pak|a little
q|soft ky|qytet|city
r|tapped r|rrugë|street
rr|rolled r|rrush|grapes
s|s|sot|today
sh|sh|shtëpi|house
t|t|tre|three
th|th as in "think"|thikë|knife
u|oo|ujë|water
v|v|verë|wine, summer
x|dz|xixëllonjë|firefly
xh|j as in "jam"|xhami|mosque
y|like German ü|yll|star
z|z|zemër|heart
zh|s as in "pleasure"|zhurmë|noise`,
  },
  ur: {
    name: 'Urdu',
    intro: 'Urdu is written right to left in Nastaliq, a flowing Perso-Arabic script with extra letters for Indian sounds (ٹ ڈ ڑ for retroflex sounds, ھ for aspiration). Short vowels are usually not written.',
    structure: 'right to left | ٹ ṭ · ڈ ḍ · ڑ ṛ = tongue curled back | ھ marks aspiration: پھ ph, کھ kh, بھ bh | ے = e at the end of a word',
    tip: 'Urdu and Hindi share grammar and everyday words: learn one, understand much of the other when spoken.',
    special: ['ٹ', 'ڈ', 'ڑ', 'ے'],
    rows: `ا|ā, or carrier of a vowel|آم (ām)|mango
ب|b|بس (bas)|bus
پ|p|پانی (pānī)|water
ت|t (tongue on teeth)|تین (tīn)|three
ٹ|ṭ (tongue curled back)|ٹماٹر (ṭamāṭar)|tomato
ج|j|جی (jī)|yes (polite)
چ|ch|چائے (chāy)|tea
خ|kh as in Scottish "loch"|خط (khat)|letter
د|d (tongue on teeth)|دس (das)|ten
ڈ|ḍ (tongue curled back)|ڈاکٹر (ḍākṭar)|doctor
ر|r|رات (rāt)|night
ڑ|ṛ (flapped)|لڑکا (laṛkā)|boy
ز|z|زبان (zabān)|language
س|s|سات (sāt)|seven
ش|sh|شہر (shahr)|city
ف|f|فون (fon)|phone
ق|q (deep k)|قلم (qalam)|pen
ک|k|کتاب (kitāb)|book
گ|g|گھر (ghar)|house
ل|l|لال (lāl)|red
م|m|ماں (mān)|mother
ن|n|نام (nām)|name
و|v, or the vowels o/ū|وقت (waqt)|time
ہ|h|ہاتھ (hāth)|hand
ی|y, or the vowel ī|یہ (yeh)|this
ے|e at the end of a word|چائے (chāy)|tea`,
  },
  mk: {
    name: 'Macedonian',
    intro: 'Macedonian uses a Cyrillic alphabet with 31 letters, including ѓ, ќ, ѕ, ј, љ and њ. Every letter has one sound and words are read as written. Stress usually falls on the third-last syllable.',
    structure: 'ј = y · љ = ly · њ = ny · ѓ = soft gy · ќ = soft ky · ѕ = dz · џ = j | stress: third syllable from the end',
    tip: 'Macedonian is very regular to read: one letter, one sound.',
    special: ['ќ', 'ѓ', 'ѕ', 'ј'],
    rows: `а|a|авион|plane
б|b|брат|brother
в|v|вода|water
г|g|град|city
д|d|ден|day
ѓ|soft gy|ѓакон|pupil
е|e|езеро|lake
ж|s as in "pleasure"|жена|woman
з|z|зима|winter
ѕ|dz|ѕвезда|star
и|ee|име|name
ј|y as in "yes"|јаболко|apple
к|k|кафе|coffee
л|l|лето|summer
љ|ly|љубов|love
м|m|море|sea
н|n|ноќ|night
њ|ny|коњ|horse
о|o|око|eye
п|p|пошта|post office
р|rolled r|рака|hand
с|s|сонце|sun
т|t|телефон|phone
ќ|soft ky|ќерка|daughter
у|oo|улица|street
ф|f|филм|film
х|h|хлеб|bread
ц|ts|цвет|flower
ч|ch|чај|tea
џ|j as in "jam"|џеб|pocket
ш|sh|школо|school`,
  },
  ms: {
    name: 'Malay',
    intro: 'Malay uses the Latin alphabet (Rumi). It is read as written, with no tones and no word endings for tense or person. In older texts and signs you may also see the Arabic-based Jawi script.',
    structure: 'c = ch · sy = sh · ng = ng in “singer” · ny = ny in “canyon” | final e often a soft “uh” | plurals by doubling: buku-buku (books)',
    tip: 'Doubling a noun makes it plural: orang (person) → orang-orang (people).',
    special: ['c', 'ng', 'ny', 'sy'],
    rows: `a|a|air|water
b|b|buku|book
c|ch|cawan|cup
d|d|duit|money
e|uh, or e as in "bed"|emak|mother
f|f|faham|understand
g|g as in "go"|gula|sugar
h|h|hari|day
i|ee|ikan|fish
j|j|jalan|road
k|k|kopi|coffee
l|l|laut|sea
m|m|makan|eat
n|n|nasi|rice
ng|ng as in "singer"|bunga|flower
ny|ny as in "canyon"|nyanyi|sing
o|o|orang|person
p|p|pasar|market
r|r|rumah|house
s|s|satu|one
sy|sh|syarikat|company
t|t|teh|tea
u|oo|udang|prawn
w|w|wang|money
y|y as in "yes"|ya|yes
z|z|zaman|era`,
  },
  bn: {
    name: 'Bengali',
    intro: 'Bengali is written in its own script, from left to right, with a line along the top. Each consonant carries an inherent “o” sound; other vowels are signs around the consonant: ক ko, কা ka, কি ki, কু ku.',
    structure: 'consonant + inherent o: ক = ko | vowel signs: কা ka · কি ki · কী kī · কু ku · কে ke · কো ko | aspirated pairs: ক/খ · গ/ঘ · ত/থ · দ/ধ',
    tip: 'The inherent vowel is “o” in Bengali (in Hindi it is “a”): কলম = kolom (pen).',
    special: ['া', 'ি', 'ে', 'ং'],
    rows: `অ|o (inherent vowel)|অফিস (ofis)|office
আ|a|আম (am)|mango
ই|i|ইলিশ (ilish)|hilsa fish
উ|u|উট (ut)|camel
এ|e|এক (ek)|one
ও|o|ওষুধ (oshudh)|medicine
ক|ko|কলম (kolom)|pen
খ|kho (aspirated)|খাবার (khabar)|food
গ|go|গান (gan)|song
ঘ|gho (aspirated)|ঘর (ghor)|room
চ|cho|চা (cha)|tea
জ|jo|জল (jol)|water
ট|ṭo (tongue curled back)|টাকা (taka)|money, taka
ড|ḍo (tongue curled back)|ডাক্তার (daktar)|doctor
ত|to (tongue on teeth)|তিন (tin)|three
দ|do (tongue on teeth)|দশ (dosh)|ten
ন|no|নাম (nam)|name
প|po|পানি (pani)|water
ব|bo|বই (boi)|book
ম|mo|মা (ma)|mother
র|ro|রাত (rat)|night
ল|lo|লাল (lal)|red
শ|sho|শহর (shohor)|city
স|so / sho|সাত (sat)|seven
হ|ho|হাত (hat)|hand`,
  },
  ka: {
    name: 'Georgian',
    intro: 'Georgian is written in its own alphabet, Mkhedruli, with 33 letters and no capital letters. Each letter has exactly one sound. Georgian is famous for long consonant clusters: გვფრცქვნი (gvprtskvni, you peel us).',
    structure: 'one letter = one sound, no capitals | ejective consonants (with a click-like burst): კ k’ · პ p’ · ტ t’ · ყ q’ · წ ts’ · ჭ ch’ | ღ gh · ხ kh',
    tip: 'Ejectives are made with a short burst of air from the throat: კ (k’) is different from ქ (k).',
    special: ['ყ', 'ღ', 'წ', 'ჭ'],
    rows: `ა|a|ავტობუსი (avtobusi)|bus
ბ|b|ბინა (bina)|flat
გ|g|გზა (gza)|road
დ|d|დედა (deda)|mother
ე|e|ეკლესია (eklesia)|church
ვ|v|ვაშლი (vashli)|apple
ზ|z|ზღვა (zghva)|sea
თ|t (aspirated)|თბილისი (tbilisi)|Tbilisi
ი|i|ისინი (isini)|they
კ|k’ (ejective)|კარი (kari)|door
ლ|l|ლარი (lari)|lari
მ|m|მამა (mama)|father
ნ|n|ნიგოზი (nigozi)|walnut
ო|o|ოთახი (otakhi)|room
პ|p’ (ejective)|პური (puri)|bread
რ|rolled r|რძე (rdze)|milk
ს|s|სახლი (sakhli)|house
ტ|t’ (ejective)|ტბა (tba)|lake
უ|u|უნივერსიტეტი (universiteti)|university
ფ|p (aspirated)|ფული (puli)|money
ქ|k (aspirated)|ქალაქი (kalaki)|city
ღ|gh (throaty)|ღვინო (ghvino)|wine
ყ|q’ (deep ejective)|ყავა (qava)|coffee
შ|sh|შენ (shen)|you
ჩ|ch|ჩაი (chai)|tea
ც|ts|ცა (tsa)|sky
ძ|dz|ძმა (dzma)|brother
წ|ts’ (ejective)|წყალი (ts’q’ali)|water
ჭ|ch’ (ejective)|ჭიქა (ch’ika)|glass
ხ|kh as in Scottish "loch"|ხე (khe)|tree
ჯ|j|ჯიბე (jibe)|pocket
ჰ|h|ჰაერი (haeri)|air`,
  },
  hy: {
    name: 'Armenian',
    intro: 'Armenian has its own alphabet, created in 405 by Mesrop Mashtots, with 38 letters (39 with և). It has upper and lower case and is read from left to right.',
    structure: 'aspirated vs. plain vs. ejective-like consonants: կ k · ք kʰ · գ g | ը = the “uh” in “sofa” (often not written) | question mark ՞ sits on the stressed vowel | ։ is the full stop',
    tip: 'The Armenian full stop is ։ (like a colon), and the question mark ՞ goes above the stressed vowel.',
    special: ['ը', 'ղ', 'ք', 'ու'],
    rows: `ա|a|արև (arev)|sun
բ|b|բարև (barev)|hello
գ|g|գինի (gini)|wine
դ|d|դուռ (dur)|door
ե|ye at the start, e inside|երեք (yerek)|three
զ|z|զանգ (zang)|bell, call
է|e|էջ (ej)|page
ը|uh as in "sofa"|ընկեր (ynker)|friend
թ|t (aspirated)|թեյ (tey)|tea
ժ|s as in "pleasure"|ժամ (zham)|hour
ի|i|ինչ (inch)|what
լ|l|լավ (lav)|good
խ|kh as in Scottish "loch"|խնձոր (khndzor)|apple
ծ|ts|ծով (tsov)|sea
կ|k|կին (kin)|woman
հ|h|հաց (hats)|bread
ղ|gh (throaty)|աղ (agh)|salt
մ|m|մայր (mayr)|mother
յ|y|յոթ (yot)|seven
ն|n|նա (na)|he, she
շ|sh|շուն (shun)|dog
ո|vo at the start, o inside|որտեղ (vortegh)|where
չ|ch (aspirated)|չորս (chors)|four
պ|p|պանիր (panir)|cheese
ջ|j|ջուր (jur)|water
ռ|rolled r|ռուս (rus)|Russian
ս|s|սուրճ (surch)|coffee
վ|v|վեց (vets)|six
տ|t|տուն (tun)|house
ր|soft r|քաղաք (kaghak)|city
ց|ts (aspirated)|ցուրտ (tsurt)|cold
ու|u|ուտել (utel)|to eat
փ|p (aspirated)|փող (pogh)|money
ք|k (aspirated)|քույր (kuyr)|sister
և|yev / ev|և (yev)|and
օ|o|օր (or)|day
ֆ|f|ֆիլմ (film)|film`,
  },
  az: {
    name: 'Azerbaijani',
    intro: 'Azerbaijani uses a Latin alphabet since 1991, close to the Turkish one but with ə, q and x. It is read as written, and vowel harmony shapes the endings.',
    structure: 'ə = a in “cat” · ı = unrounded i · ö, ü = like German · ç = ch · ş = sh · c = j · x = kh · q = g (hard) · ğ = soft throaty g',
    tip: 'ə is the most frequent vowel in Azerbaijani: mən (I), sən (you), ev (house) has e.',
    special: ['ə', 'ı', 'x', 'q'],
    rows: `a|a|alma|apple
b|b|bazar|market
c|j as in "jam"|cavan|young
ç|ch|çay|tea
d|d|dəniz|sea
e|e|ev|house
ə|a as in "cat"|əl|hand
f|f|fil|elephant
g|soft g (gy)|gün|day
ğ|throaty gh|dağ|mountain
h|h|həkim|doctor
x|kh as in Scottish "loch"|xalq|people
ı|unrounded i|qız|girl
i|i|iki|two
j|s as in "pleasure"|jurnal|magazine
k|k|kitab|book
q|g (hard)|qapı|door
l|l|limon|lemon
m|m|maşın|car
n|n|nar|pomegranate
o|o|ot|grass
ö|like German ö|göz|eye
p|p|pul|money
r|r|rəng|colour
s|s|su|water
ş|sh|şəhər|city
t|t|top|ball
u|oo|uşaq|child
ü|like German ü|üç|three
v|v|vaxt|time
y|y as in "yes"|yol|road
z|z|zəng|call`,
  },
  kk: {
    name: 'Kazakh',
    intro: 'Kazakh is written in Cyrillic with 42 letters: the Russian ones plus nine for Kazakh sounds (ә, ғ, қ, ң, ө, ұ, ү, һ, і). A switch to a Latin alphabet is underway.',
    structure: 'ә = a in “cat” · ө, ү = like German ö, ü · ұ = short u · і = short i · ы = unrounded i | қ = deep k · ғ = throaty g · ң = ng',
    tip: 'Kazakh has vowel harmony: endings follow the vowels of the word (үйде, but Алматыда).',
    special: ['ә', 'қ', 'ң', 'ө'],
    rows: `а|a|ана|mother
ә|a as in "cat"|әке|father
б|b|бала|child
в|v (loan words)|вагон|carriage
г|g|гүл|flower
ғ|throaty gh|ғалым|scientist
д|d|дос|friend
е|ye / e|ел|country
ж|zh as in "pleasure"|жол|road
з|z|зат|thing
и|iy|ине|needle
й|y|ай|moon
к|k|көл|lake
қ|deep k (q)|қала|city
л|l|лақ|kid (goat)
м|m|мектеп|school
н|n|нан|bread
ң|ng as in "singer"|таң|dawn
о|o|орын|place
ө|like German ö|өзен|river
п|p|пәтер|flat
р|r|рахмет|thanks
с|s|су|water
т|t|тау|mountain
у|u / w|су|water
ұ|short u|ұл|son
ү|like German ü|үй|house
ф|f (loan words)|фильм|film
х|kh|хат|letter
һ|h|гауһар|diamond
ц|ts (loan words)|цирк|circus
ч|ch (loan words)|чемодан|suitcase
ш|sh|шай|tea
щ|shch (loan words)|щётка|brush
ы|unrounded i|ыдыс|dish
і|short i|іні|younger brother
э|e|экран|screen
ю|yu|юбка|skirt
я|ya|ящик|box`,
  },
  uz: {
    name: 'Uzbek',
    intro: 'Uzbek uses a Latin alphabet since the 1990s (Cyrillic is still common on older signs). It has two letters with an apostrophe-like mark: o‘ and g‘, plus the letter pairs sh, ch and ng.',
    structure: 'o‘ = o as in “more” · g‘ = throaty gh · q = deep k · x = kh | sh · ch · ng | ’ (tutuq belgisi) = short stop: ma’no (meaning)',
    tip: 'Plain o in Uzbek sounds like the “a” in “father”: Toshkent = Tashkent.',
    special: ['o‘', 'g‘', 'q', 'x'],
    rows: `a|a|ana|there
b|b|bola|child
ch|ch|choy|tea
d|d|do‘st|friend
e|e|ertaga|tomorrow
f|f|fil|elephant
g|g|gul|flower
g‘|throaty gh|tog‘|mountain
h|h|hayot|life
i|i|ish|work
j|j|joy|place
k|k|kitob|book
l|l|lola|tulip
m|m|maktab|school
n|n|non|bread
ng|ng as in "singer"|ming|thousand
o|a as in "father"|ota|father
o‘|o as in "more"|o‘n|ten
p|p|pul|money
q|deep k|qalam|pen
r|r|rahmat|thanks
s|s|suv|water
sh|sh|shahar|city
t|t|tosh|stone
u|oo|uy|house
v|v|vaqt|time
x|kh as in Scottish "loch"|xat|letter
y|y as in "yes"|yo‘l|road
z|z|zamon|time, era`,
  },
  eo: {
    name: 'Esperanto',
    intro: 'Esperanto uses 28 Latin letters, six with a circumflex or breve: ĉ, ĝ, ĥ, ĵ, ŝ, ŭ. Every letter has one sound, and stress is always on the second-to-last syllable.',
    structure: 'c = ts · ĉ = ch · ĝ = j · ĥ = kh · ĵ = s in “pleasure” · ŝ = sh · ŭ = w (in aŭ, eŭ) | stress on the second-to-last syllable',
    tip: 'Stress never changes: ES-pe-RAN-to, la-ME-ni-te… always the second-to-last vowel.',
    special: ['ĉ', 'ĝ', 'ŝ', 'ŭ'],
    rows: `a|a|amiko|friend
b|b|bona|good
c|ts|celo|goal
ĉ|ch|ĉambro|room
d|d|domo|house
e|e|eŭro|euro
f|f|floro|flower
g|g as in "go"|granda|big
ĝ|j as in "jam"|ĝardeno|garden
h|h|hejmo|home
ĥ|kh as in Scottish "loch"|ĥoro|choir
i|ee|insulo|island
j|y as in "yes"|jes|yes
ĵ|s as in "pleasure"|ĵurnalo|newspaper
k|k|kafo|coffee
l|l|lando|country
m|m|maro|sea
n|n|nokto|night
o|o|okulo|eye
p|p|pano|bread
r|rolled r|rivero|river
s|s|suno|sun
ŝ|sh|ŝipo|ship
t|t|tago|day
u|oo|urbo|city
ŭ|w (after a, e)|aŭto|car
v|v|vino|wine
z|z|zoo|zoo`,
  },
  mn: {
    name: 'Mongolian',
    intro: 'Mongolian in Mongolia is written in Cyrillic with 35 letters: the Russian ones plus ө and ү. Long vowels are written double (аа, ээ, оо).',
    structure: 'у = o as in "or" · ү = oo · ө = like German ö · о = aw | х = kh · ж = j · з = dz · ц = ts | аа = long a',
    tip: 'Mongolian has vowel harmony: endings use a/o or e/ö depending on the word.',
    special: ['ө', 'ү', 'х', 'аа'],
    rows: `а|a|аав|father
б|b|бага|small
в|v|вагон|carriage
г|g|гэр|home, ger
д|d|дэлгүүр|shop
е|ye|ес|nine
ж|j as in "jam"|жил|year
з|dz|зам|road
и|i|их|big
й|y (after vowels)|сайн|good
к|k (loan words)|кино|cinema
л|l|лам|lama
м|m|мах|meat
н|n|нэр|name
о|aw|ном|book
ө|like German ö|өдөр|day
п|p (loan words)|паспорт|passport
р|r|рашаан|mineral spring
с|s|сар|moon, month
т|t|тав|five
у|o as in "or"|ус|water
ү|oo|үг|word
х|kh|хот|city
ц|ts|цай|tea
ч|ch|чи|you (informal)
ш|sh|шар|yellow
ы|long i (after hard consonants)|улсын|of the state
э|e|ээж|mother
ю|yu|юу|what
я|ya|ямаа|goat`,
  },
  am: {
    name: 'Amharic',
    intro: 'Amharic is written in Ge’ez (fidel), a syllabic script. Each character is a consonant plus a vowel; one consonant has seven forms: ለ le, ሉ lu, ሊ li, ላ la, ሌ lé, ል l(i), ሎ lo.',
    structure: 'Base form = consonant + e · the sixth form is the bare consonant (ል = l) | ቀ, ጠ, ጨ, ጸ are ejectives: pronounced with a short pop in the throat',
    tip: 'Learn the 33 base characters first; the vowel forms follow regular marks (ሉ adds a stroke on the right, ላ a foot).',
    special: ['ቀ', 'ጠ', 'ጨ', 'ጸ'],
    rows: `ሀ|he / ha|ሀገር|country
ለ|le|ልጅ|child
መ|me|መኪና|car
ረ|re|ሩቅ|far
ሰ|se|ሰላም|peace, hello
ሸ|she|ሻይ|tea
ቀ|qe (ejective k)|ቀን|day
በ|be|ቡና|coffee
ተ|te|ተማሪ|student
ቸ|che|ቸኮሌት|chocolate
ነ|ne|ነገ|tomorrow
ኘ|nye|ዳኛ|judge
አ|a (vowel carrier)|አባት|father
ከ|ke|ከተማ|city
ወ|we|ወንድም|brother
ዘ|ze|ዘጠኝ|nine
የ|ye|የት|where
ደ|de|ደብዳቤ|letter
ጀ|je|ጀበና|coffee pot
ገ|ge|ገበያ|market
ጠ|t’e (ejective t)|ጠረጴዛ|table
ጨ|ch’e (ejective ch)|ጨው|salt
ጸ|ts’e (ejective ts)|ጸሐይ|sun
ፈ|fe|ፈረስ|horse
ፐ|pe (loan words)|ፓስታ|pasta`,
  },
  ky: {
    name: 'Kyrgyz',
    intro: 'Kyrgyz is written in Cyrillic with 36 letters: the Russian ones plus ң, ө and ү. Spelling is close to pronunciation.',
    structure: 'ө, ү = like German ö, ü · ы = unrounded i · ң = ng | ж = j as in "jam" · long vowels are written double (аа, ээ, оо)',
    tip: 'Kyrgyz has strong vowel harmony, even with rounding: үйдө, үйгө.',
    special: ['ң', 'ө', 'ү', 'ы'],
    rows: `а|a|ата|father
б|b|бала|child
в|v (loan words)|вокзал|station
г|g|гүл|flower
д|d|дос|friend
е|ye / e|эне|mother
ж|j as in "jam"|жол|road
з|z|зат|thing
и|i|ини|younger brother
й|y|ай|moon
к|k|көл|lake
л|l|лагман|noodle dish
м|m|мектеп|school
н|n|нан|bread
ң|ng as in "singer"|миң|thousand
о|o|он|ten
ө|like German ö|өзөн|river
п|p|пахта|cotton
р|r|рахмат|thanks
с|s|суу|water
т|t|тоо|mountain
у|u|уул|son
ү|like German ü|үй|house
ф|f (loan words)|фильм|film
х|kh (loan words)|хат|letter
ч|ch|чай|tea
ш|sh|шаар|city
ы|unrounded i|ысык|hot
э|e|эт|meat
ю|yu|юбка|skirt
я|ya|ярмарка|fair`,
  },
  tg: {
    name: 'Tajik',
    intro: 'Tajik is written in Cyrillic with 35 letters: the Russian ones (minus a few) plus six for Persian sounds: ғ, ӣ, қ, ӯ, ҳ, ҷ.',
    structure: 'о = Persian â (as in "law") · ӯ = between u and ö · ӣ = long ee | қ = deep k · ғ = throaty gh · ҳ = h · ҷ = j as in "jam"',
    tip: 'Read a Tajik word aloud and Persian speakers will often understand it.',
    special: ['қ', 'ҳ', 'ҷ', 'ӯ'],
    rows: `а|a|ангур|grapes
б|b|бародар|brother
в|v|ватан|homeland
г|g|гул|flower
ғ|throaty gh|ғизо|food
д|d|дарё|river
ж|zh as in "pleasure"|журнал|magazine
з|z|зан|woman
и|i|имрӯз|today
ӣ|long ee|чӣ|what
й|y|чой|tea
к|k|китоб|book
қ|deep k (q)|қалам|pen
л|l|лаб|lip
м|m|модар|mother
н|n|нон|bread
о|aw as in "law"|об|water
п|p|падар|father
р|r|раҳмат|thanks
с|s|сол|year
т|t|тарбуз|watermelon
у|u|умр|life
ӯ|between u and ö|рӯз|day
ф|f|фардо|tomorrow
х|kh|хона|house
ҳ|h|ҳафт|seven
ч|ch|чашм|eye
ҷ|j as in "jam"|ҷавон|young
ш|sh|шаҳр|city
ъ|short stop|маъно|meaning
э|e|Эрон|Iran
я|ya|ях|ice`,
  },
  ne: {
    name: 'Nepali',
    intro: 'Nepali is written in Devanagari, like Hindi. Each consonant carries a short a; vowel signs change it (क ka, का kā, कि ki, कु ku). The line on top joins the letters of a word.',
    structure: 'Vowels: अ a · आ ā · इ i · उ u · ए e · ओ o | aspirated pairs: क ka / ख kha · ग ga / घ gha | retroflex: ट ṭa · ड ḍa (tongue curled back)',
    tip: 'व is often pronounced b in Nepali: वर्ष sounds like "barsa".',
    special: ['ख', 'ट', 'ड', 'भ'],
    rows: `अ|a|अण्डा|egg
आ|ā|आमा|mother
इ|i|इतिहास|history
उ|u|उमेर|age
ए|e|एक|one
ओ|o|ओठ|lip
क|ka|कलम|pen
ख|kha (breathy k)|खाना|food
ग|ga|गाउँ|village
घ|gha (breathy g)|घर|house
च|cha|चिया|tea
छ|chha (breathy ch)|छोरा|son
ज|ja|जुत्ता|shoe
झ|jha (breathy j)|झोला|bag
ट|ṭa (retroflex t)|टोपी|cap
ड|ḍa (retroflex d)|डाक्टर|doctor
त|ta|तरकारी|vegetables
थ|tha (breathy t)|थाहा|knowledge
द|da|दाइ|older brother
ध|dha (breathy d)|धन्यवाद|thanks
न|na|नाम|name
प|pa|पानी|water
फ|pha|फूल|flower
ब|ba|बुबा|father
भ|bha (breathy b)|भात|rice
म|ma|मान्छे|person
य|ya|यो|this
र|ra|रातो|red
ल|la|लुगा|clothes
व|wa / ba|वर्ष|year
स|sa|सात|seven
ह|ha|हात|hand`,
  },
  yo: {
    name: 'Yoruba',
    intro: 'Yoruba uses the Latin alphabet with 25 letters, including ẹ, ọ, ṣ and gb. It is a tonal language: an acute accent marks high tone (á), a grave accent low tone (à); no mark means mid tone.',
    structure: 'ẹ = e as in "bed" · ọ = o as in "law" · ṣ = sh · gb, p = k and b (or k and p) said at the same time | á high · a mid · à low',
    tip: 'Tones change meaning: ọkọ (husband), ọkọ̀ (vehicle), ọ̀kọ̀ (spear).',
    special: ['ẹ', 'ọ', 'ṣ', 'gb'],
    rows: `a|a as in "father"|ajá|dog
b|b|bàbá|father
d|d|dúdú|black
e|e as in "hey"|ewé|leaf
ẹ|e as in "bed"|ẹja|fish
f|f|fìlà|cap
g|g|gèlè|head tie
gb|g and b together|gbogbo|all
h|h|ahọ́n|tongue
i|ee|ilé|house
j|j|jẹun|eat
k|k|kẹ̀kẹ́|bicycle
l|l|lọ|go
m|m|mọ̀|know
n|n|náírà|naira
o|o as in "go"|owó|money
ọ|o as in "law"|ọjà|market
p|k and p together|pupa|red
r|r (tapped)|rárá|no
s|s|sùn|sleep
ṣ|sh|ṣé|thanks
t|t|tíì|tea
u|oo|ìlú|town
w|w|wá|come
y|y|yàrá|room`,
  },
  gl: {
    name: 'Galician',
    intro: 'Galician uses the Latin alphabet with 23 letters plus the digraphs ch, ll, nh, qu, gu and rr. Spelling is regular and close to Spanish, with a few Galician sounds.',
    structure: 'x = sh · ch = ch · ll = y / ly · ñ = ny · nh = ng in "unha" (a) | g before e/i and j are rare: Galician has no hard Spanish j sound',
    tip: 'Many Galicians pronounce g like a soft h (gheada): “o gato” can sound like “o hato”.',
    special: ['x', 'ñ', 'nh', 'll'],
    rows: `a|a|auga|water
b|b|bo|good
c|k / th (before e, i)|casa|house
ch|ch|chuvia|rain
d|d|día|day
e|e|escola|school
f|f|festa|party
g|g|galego|Galician
h|silent|hoxe|today
i|ee|irmá|sister
l|l|lúa|moon
ll|y / ly|lle|to him/her
m|m|mar|sea
n|n|nai|mother
nh|ng|unha|a, one (fem.)
ñ|ny|mañá|tomorrow
o|o|onte|yesterday
p|p|pan|bread
q|k (with u)|queixo|cheese
r|r (tapped)|rúa|street
s|s|sol|sun
t|t|tres|three
u|oo|un|a, one
v|b|viño|wine
x|sh|xente|people
z|th|zume|juice`,
  },
  mt: {
    name: 'Maltese',
    intro: 'Maltese uses a Latin alphabet of 30 letters, including ċ, ġ, għ, ħ, ie and ż. It is the only Semitic language written in Latin script.',
    structure: 'ċ = ch · ġ = j · ħ = strong h · x = sh · ż = z · z = ts | għ is silent and lengthens the vowel · q = glottal stop · ie = ee',
    tip: 'h without a bar is silent: hawn (here) sounds like "awn".',
    special: ['ċ', 'ġ', 'għ', 'ħ'],
    rows: `a|a|ajru|air
b|b|bieb|door
ċ|ch|ċikkulata|chocolate
d|d|dar|house
e|e|erbgħa|four
f|f|fenek|rabbit
ġ|j|ġobon|cheese
g|hard g|gazzetta|newspaper
għ|silent, lengthens vowel|għada|tomorrow
h|silent|hawn|here
ħ|strong h|ħobż|bread
i|i|ilma|water
ie|ee|tieqa|window
j|y|jum|day
k|k|kelb|dog
l|l|lejl|night
m|m|missier|father
n|n|nies|people
o|o|omm|mother
p|p|pastizz|pastry
q|glottal stop|qalb|heart
r|r (rolled)|raġel|man
s|s|sena|year
t|t|tifel|boy
u|oo|uċuħ|faces
v|v|vapur|ship
w|w|wied|valley
x|sh|xemx|sun
ż|z|żiemel|horse
z|ts|zalza|sauce`,
  },
  af: {
    name: 'Afrikaans',
    intro: 'Afrikaans uses the Latin alphabet. Spelling is very regular, with a few vowel combinations and accents (ê, ô, ë) to learn.',
    structure: 'g = throaty sound as in Scottish "loch" · v = f · w = v · j = y | y and ei = "ay" in "say" · oe = oo · ie = ee · ui ≈ "ay" with rounded lips',
    tip: 'The ë in geëet only shows that a new syllable starts: ge-eet.',
    special: ['ê', 'ô', 'ë', 'ŉ'],
    rows: `a|a as in "father"|aand|evening
b|b|brood|bread
d|d|dag|day
e|e|een|one
ê|e as in "bed", long|môre / sê|tomorrow / say
f|f|fiets|bicycle
g|throaty, as in "loch"|goed|good
h|h|huis|house
i|i|ink|ink
ie|ee|tien|ten
j|y|ja|yes
k|k|kaas|cheese
l|l|lekker|nice, tasty
m|m|ma|mother
n|n|nee|no
o|o|oog|eye
oe|oo|boek|book
ô|aw|môre|tomorrow
p|p|pa|father
r|r (rolled)|rand|rand
s|s|suster|sister
t|t|twee|two
u|like German ü|u|you (polite)
ui|"ay" with rounded lips|huis|house
v|f|vyf|five
w|v|water|water
y|"ay" as in "say"|vyf|five`,
  },
  lb: {
    name: 'Luxembourgish',
    intro: 'Luxembourgish uses the Latin alphabet with the accented letters ä, é and ë. The spelling was standardised in 1999 and is quite regular.',
    structure: 'ä = open e as in "bed" · é = closed e · ë = short uh | ei = "ay" · ie = ee-uh · éi = ay · ou = oh | w = v (as in German)',
    tip: 'Eifel rule: a final n is dropped before most consonants: mäin Auto, but mäi Brudder.',
    special: ['ä', 'é', 'ë', 'éi'],
    rows: `a|a|Apel|apple
ä|e as in "bed"|Äddi|bye
b|b|Brout|bread
d|d|Dag|day
e|uh (unstressed)|Mamm e|a (article)
é|closed e|Méindeg|Monday
ë|short uh|fënnef|five
éi|ay|wéi|how
f|f|Frënd|friend
g|g / ch|gutt|good
h|h|haut|today
i|i|iessen|eat
ie|ee-uh|Kéis|cheese
j|y|jo|yes
k|k|Kaffi|coffee
l|l|Lëtzebuerg|Luxembourg
m|m|Moien|hello
n|n|neen|no
o|o|Owend|evening
ou|oh|Bou|boy
p|p|Papp|father
r|r (throaty)|Rot|advice
s|s / z|Stad|city
sch|sh|Schwëster|sister
t|t|Taass|cup
u|oo|Uhr|clock
v|f / v|vill|much
w|v|Waasser|water
z|ts|zéng|ten`,
  },
  zu: {
    name: 'Zulu',
    intro: 'Zulu uses the Latin alphabet. Letters mostly sound as in Spanish, but there are three click sounds (c, q, x) and some special combinations like hl and dl.',
    structure: 'c = dental click (a "tsk") · q = sharp pop from the roof of the mouth · x = side click (geeing up a horse) | hl = like Welsh ll · dl = voiced hl · ph, th, kh = aspirated p, t, k',
    tip: 'Every syllable ends in a vowel, and the stress usually falls on the second-to-last syllable.',
    special: ['c', 'q', 'x', 'hl'],
    rows: `a|a as in "father"|amanzi|water
b|b (implosive)|ubaba|father
bh|b|bheka|look
c|dental click|cela|ask for
d|d|dokotela|doctor
dl|voiced hl|dla|eat
e|e|emini|at midday
f|f|funda|learn
g|g|gijima|run
h|h|hamba|go
hl|like Welsh ll|hlala|sit, live
i|ee|isinkwa|bread
j|j|jabula|be happy
k|k (soft)|kahle|well
kh|aspirated k|khuluma|speak
l|l|lala|sleep
m|m|umama|mother
n|n|ngiyabonga|thank you
ng|ng|ingane|child
ny|ny|inyama|meat
o|o|ubisi|milk
p|p (unaspirated)|pheka|cook
ph|aspirated p|phuza|drink
q|sharp click|qonda|understand
s|s|sala|stay
sh|sh|shumi|ten
t|t (unaspirated)|tiye|tea
th|aspirated t|thina|we
u|oo|ubani|who
w|w|wena|you
x|side click|xoxa|chat
y|y|yebo|yes
z|z|izolo|yesterday`,
  },
  be: {
    name: 'Belarusian',
    intro: 'Belarusian is written in Cyrillic with 32 letters. Compared to Russian it has і and ў but no и, щ or ъ, and the spelling follows pronunciation.',
    structure: 'і = ee · ы = unrounded i · ў = short w (after vowels) | дз = dz · дж = j · г = soft h | ’ (apostrophe) separates letters: п’ю',
    tip: 'Akanne: unstressed o is pronounced and written а: вада (water), but stressed вóды.',
    special: ['ў', 'і', 'дз', '’'],
    rows: `а|a|адзін|one
б|b|бацька|father
в|v|вада|water
г|soft h|горад|city
д|d|дом|house
дз|dz|дзень|day
дж|j|джэм|jam
е|ye|ехаць|go (by vehicle)
ё|yo|ёсць|there is
ж|zh|жыць|live
з|z|зямля|earth
і|ee|імя|name
й|y|мой|my
к|k|кава|coffee
л|l|лес|forest
м|m|маці|mother
н|n|не|no
о|o (stressed only)|восем|eight
п|p|пяць|five
р|r|рака|river
с|s|сястра|sister
т|t|так|yes
у|oo|учора|yesterday
ў|short w|воўк|wolf
ф|f|фота|photo
х|kh|хлеб|bread
ц|ts|цукар|sugar
ч|ch|чатыры|four
ш|sh|школа|school
ы|unrounded i|мы|we
ь|softens the consonant|дзень|day
э|e|гэта|this
ю|yu|юнак|young man
я|ya|яна|she`,
  },
  fy: {
    name: 'West Frisian',
    intro: 'Frisian uses the Latin alphabet with accented vowels (â, ê, ô, û, ú) and many vowel combinations. Spelling follows its own rules, different from Dutch.',
    structure: 'ea = ee-uh / ya · ie = ee-uh · oa = wa · ue = oo-uh · ij / y = ee | â = aw · ê = long e · û = oo · ú = oo | g = throaty, as in Dutch',
    tip: 'Many Frisian words sound like English: tsiis (cheese), tsjerke (church), dei (day).',
    special: ['â', 'ê', 'ô', 'û'],
    rows: `a|a|appel|apple
â|aw|wâld|forest
b|b|brea|bread
d|d|dei|day
e|e|ek|also
ê|long e|wêr|where
ea|ee-uh / ya|beam|tree
f|f|freon|friend
g|throaty|goed|good
h|h|heit|father
i|i|ik|I
ie|ee-uh|tsiis|cheese
j|y|jûn|evening
k|k|kofje|coffee
l|l|lân|land
m|m|mem|mother
n|n|nee|no
o|o|op|on
oa|wa|boat|boat
ô|aw|grôt|big
p|p|praat|talk
r|r|reiden|bicycle
s|s|sân|seven
t|t|tsien|ten
u|ü|nut|nut
û|oo|thús|at home
w|w|wetter|water
y|ee|ys|ice
z|z|sizze|say`,
  },
  fo: {
    name: 'Faroese',
    intro: 'Faroese uses a Latin alphabet of 29 letters with á, í, ó, ú, ý, æ, ø and ð. Spelling keeps the old Norse forms, so pronunciation differs from the letters more than in most languages.',
    structure: 'á = oa · ó = ou · í, ý = uy · æ = ea | ð is mostly silent · hv = kv · ggj = j (as in "edge")',
    tip: 'Faroese reads a lot like Icelandic, but sounds quite different.',
    special: ['ð', 'á', 'ø', 'æ'],
    rows: `a|a|akur|field
á|oa|á|river
b|b|barn|child
d|d|dagur|day
ð|mostly silent|góður|good
e|e|eg|I
f|f|fiskur|fish
g|g|gott|good
h|h|hús|house
i|i|ikki|not
í|uy|ís|ice
j|y|ja|yes
k|k|kaffi|coffee
l|l|land|land
m|m|mamma|mother
n|n|nei|no
o|o|oyggj|island
ó|ou|góðan|good (greeting)
p|p|pápi|father
r|r|regn|rain
s|s|systir|sister
t|t|takk|thanks
u|u|um|about
ú|oo|tú|you
v|v|vatn|water
y|i|dygd|virtue
ý|uy|nýggjur|new
æ|ea|kvæði|ballad
ø|like German ö|kvøld|evening`,
  },
  ha: {
    name: 'Hausa',
    intro: 'Hausa is written in the Latin alphabet (boko) with the hooked letters ɓ, ɗ, ƙ and ƴ, and also in Arabic script (ajami). Tone and vowel length are not marked in everyday writing.',
    structure: 'ɓ, ɗ = b, d said with the throat pulled in · ƙ = k with a pop · ƴ = y with a catch | c = ch · j = j · ts = ejective s · ’ = glottal stop',
    tip: 'Hausa is tonal, but context usually makes the meaning clear when reading.',
    special: ['ɓ', 'ɗ', 'ƙ', 'ƴ'],
    rows: `a|a|abinci|food
b|b|baba|father
ɓ|implosive b|ɓarawo|thief
c|ch|ci|eat
d|d|daga|from
ɗ|implosive d|ɗaya|one
e|e|eh|yes (informal)
f|f|fari|white
g|g|gida|house
h|h|hanya|road
i|i|ina|where
j|j|jiya|yesterday
k|k|kasuwa|market
ƙ|ejective k|ƙasa|country
l|l|lafiya|health
m|m|mutum|person
n|n|nama|meat
o|o|goma|ten
r|r|ruwa|water
s|s|sannu|hello
sh|sh|shayi|tea
t|t|tafi|go
ts|ejective s|tsuntsu|bird
u|u|uku|three
w|w|wata|moon
y|y|yau|today
ƴ|y with a catch|ƴaƴa|fruits
z|z|zo|come`,
  },
  so: {
    name: 'Somali',
    intro: 'Somali has used the Latin alphabet since 1972. A few letters have special values: c, x and q stand for throat sounds, and long vowels are written double.',
    structure: 'c = throaty sound like Arabic ʿayn · x = breathy h (Arabic ḥ) · q = deep k · dh = d with the tongue curled back · kh = Scottish "ch" | aa, ee, ii, oo, uu = long vowels',
    tip: 'Doubling a vowel changes the meaning: tag (go) vs taag (strength).',
    special: ['c', 'x', 'q', 'dh'],
    rows: `a|a|aabbe|father
b|b|biyo|water
c|throaty ʿayn|cun|eat
d|d|doollar|dollar
dh|retroflex d|dhakhtar|doctor
e|e|eey|dog
f|f|fadlan|please
g|g|guri|house
h|h|hooyo|mother
i|i|ilmo|child
j|j|jiro|exist
k|k|koob|cup
kh|Scottish "ch"|khamiis|Thursday
l|l|lix|six
m|m|magac|name
n|n|nabad|peace
o|o|oo|and
q|deep k|qalin|pen
r|r (rolled)|rooti|bread
s|s|suuq|market
sh|sh|shaah|tea
t|t|toban|ten
u|u|ul|stick
w|w|walaal|sibling
x|breathy h|xaggee|where
y|y|yaa|who`,
  },
  xh: {
    name: 'Xhosa',
    intro: 'Xhosa uses the Latin alphabet. It is famous for three click sounds, written c, q and x, which also combine with other letters (gc, nq, xh …).',
    structure: 'c = dental click (a "tsk") · q = sharp pop from the roof of the mouth · x = side click | hl = like Welsh ll · dl = voiced hl · tsh = ch · ph, th, kh = aspirated',
    tip: 'The name isiXhosa itself starts with a click: the x in Xhosa.',
    special: ['c', 'q', 'x', 'hl'],
    rows: `a|a as in "father"|amanzi|water
b|b (implosive)|ubisi|milk
bh|b|bhala|write
c|dental click|cela|ask for
d|d|dada|duck
dl|voiced hl|dlala|play
e|e|ewe|yes
f|f|funda|learn
g|g|gula|be ill
h|h|hamba|go
hl|like Welsh ll|hlala|sit, live
i|ee|isonka|bread
j|j|jonga|look
k|k (soft)|kakuhle|well
kh|aspirated k|khumbula|remember
l|l|lala|sleep
m|m|umama|mother
n|n|nceda|please
ng|ng|ngomso|tomorrow
ny|ny|inyama|meat
o|o|molo|hello
p|p|pheka|cook
ph|aspirated p|phila|live, be well
q|sharp click|qonda|understand
r|throaty|rhoxisa|cancel
s|s|sala|stay
sh|sh|shumi|ten
t|t|tata|father
th|aspirated t|thetha|speak
tsh|ch|tshotsha|cheap
u|oo|umntu|person
w|w|wena|you
x|side click|xhosa|Xhosa
y|y|yintoni|what
z|z|izolo|yesterday`,
  },
  mg: {
    name: 'Malagasy',
    intro: 'Malagasy uses the Latin alphabet with 21 letters; c, q, u, w and x are not used. A final y is written instead of i at the end of words.',
    structure: 'o = oo · y (at the end) = i · j = dz · s = s or sh | final vowels are often almost silent · tr, dr = like "tr", "dr" with a soft r',
    tip: 'Stress usually falls on the second-to-last syllable: misaotra = mi-SAO-tra.',
    special: ['o', 'y', 'tr', 'ao'],
    rows: `a|a|ankizy|child
b|b|boky|book
d|d|dite|tea
dr|dr|mandry|sleep
e|e|efatra|four
f|f|folo|ten
g|g|gidro|lemur
h|h (soft)|hena|meat
i|ee|iray|one
j|dz|jiro|lamp
k|k|kafe|coffee
l|l|lalana|road
m|m|mofo|bread
n|n|nosy|island
o|oo|omaly|yesterday
p|p|paoma|apple
r|r|rano|water
s|s / sh|sakafo|food
t|t|telo|three
tr|tr|trano|house
v|v|vary|rice
y|ee (at word end)|tsy|not
z|z|zaza|baby`,
  },
  jv: {
    name: 'Javanese',
    intro: 'Javanese is written today in the Latin alphabet, like Indonesian. The traditional Javanese script (aksara Jawa) is still taught in schools and seen on street signs in Yogyakarta and Solo.',
    structure: 'é = e as in "hey" · è = e as in "bed" · e = short uh | dh, th = d, t with the tongue curled back · ny = ny · ng = ng | a at the end of a word often sounds like o: sega = "sego"',
    tip: 'Javanese spelling is the same as Indonesian except for é, è, dh and th.',
    special: ['é', 'è', 'dh', 'th'],
    rows: `a|a / o (at the end)|apa|what
b|b|banyu|water
c|ch|cedhak|near
d|d (dental)|dina|day
dh|retroflex d|dhuwit|money
e|short uh|enem|six
é|e as in "hey"|téh|tea
è|e as in "bed"|dhèwèké|he / she
g|g|guru|teacher
h|h|hawa|air
i|i|iki|this
j|j|jeneng|name
k|k|kanca|friend
l|l|lima|five
m|m|mangan|eat
n|n|ngendi|where
ng|ng|ngombé|drink
ny|ny|nyambut gawé|work
o|o|omah|house
p|p|pasar|market
r|r|roti|bread
s|s|sega|rice
t|t (dental)|telu|three
th|retroflex t|kathah|many (polite)
u|u|udan|rain
w|w|wingi|yesterday
y|y|iya|yes`,
  },
  ceb: {
    name: 'Cebuano',
    intro: 'Cebuano uses the Latin alphabet. Spelling is simple and phonetic. Spanish loan words are very common, especially for numbers, days and food.',
    structure: 'Five vowels a e i o u, but e/i and o/u are often interchangeable | ng = ng in "singer", even at the start of a word | a hyphen marks a glottal stop: kan-on (rice)',
    tip: 'Stress can change meaning: búhat (to lift) and buhát (deed).',
    special: ['ng', '-', 'ñ', 'oo'],
    rows: `a|a|asa|where
b|b|balay|house
d|d|duha|two
e|e|estudyante|student
g|g|gabii|evening
h|h|hapon|afternoon
i|i|isda|fish
k|k|kape|coffee
l|l|lima|five
m|m|maayo|good
n|n|napulo|ten
ng|ng|ngalan|name
o|o|oo|yes
p|p|pila|how much
r|r|merkado|market
s|s|salamat|thanks
t|t|tubig|water
u|u|ugma|tomorrow
w|w|wala|none
y|y|siyam|nine`,
  },
  rw: {
    name: 'Kinyarwanda',
    intro: 'Kinyarwanda uses the Latin alphabet. It is a tonal Bantu language, but tones and vowel length are not written in everyday texts.',
    structure: 'c = ch · j = j · y = y | consonant clusters are common: cy (ch), shy (sh-y), nyw, mb, nd · r is a light tap, close to l',
    tip: 'Kinyarwanda and Kirundi (Burundi) are mutually understandable.',
    special: ['cy', 'shy', 'ny', 'mb'],
    rows: `a|a|amazi|water
b|b (soft)|banki|bank
c|ch|icumi|ten
cy|ch-y|icyayi|tea
d|d|Budage|Germany
e|e|ejo|yesterday / tomorrow
f|f|amafaranga|money
g|g|gatatu|three
h|h|he|where
i|i|iki|what
j|j|jye|I
k|k|kabiri|two
m|m|mama|mother
mb|mb|mbabarira|sorry
n|n|nde|who
nd|nd|ndi|I am
ny|ny|inyama|meat
o|o|oya|no
p|p|papa|father
r|light r / l|rimwe|one
s|s|isoko|market
sh|sh|umunyeshuri|student
shy|sh-y|ibishyimbo|beans
t|t|gatanu|five
u|u|umugati|bread
v|v|umuvandimwe|sibling
w|w|wowe|you
y|y|yego|yes
z|z|izina|name`,
  },
  ig: {
    name: 'Igbo',
    intro: 'Igbo uses the Latin alphabet (Ọnwụ alphabet) with dotted vowels ị, ọ, ụ and the letter ṅ. It is tonal; tone marks are usually left out in everyday writing.',
    structure: 'ị = i as in "bit" · ọ = o as in "law" · ụ = u as in "put" | ṅ = ng · ch = ch · gb, kp = two sounds at once · nw, kw, gw = rounded consonants',
    tip: 'Vowel harmony: words use either the dotted or the plain vowels, rarely both.',
    special: ['ị', 'ọ', 'ụ', 'ṅ'],
    rows: `a|a|aha|name
b|b|bịa|come
ch|ch|echi|tomorrow
d|d|daalụ|thank you
e|e|ego|money
f|f|ọfụma|well
g|g|gara|went
gb|g and b together|gbaa|run
gh|soft throaty g|ghọta|understand
gw|gw|gwa|tell
h|h|ha|they
i|i|iri|ten
ị|i as in "bit"|ị|you
j|j|ji|yam
k|k|kedu|how
kp|k and p together|kpọọ|call
kw|kw|kwa|every
l|l|ụlọ|house
m|m|mmiri|water
n|n|nne|mother
ṅ|ng|aṅụ|drink
nw|nw|nwa|child
ny|ny|nye|give
o|o|otu|one
ọ|o as in "law"|ọrụ|work
p|p|pụta|go out
r|r|rie|eat
s|s|si|come from
sh|sh|shịa|shut
t|t|taa|today
u|u|unu|you (plural)
ụ|u as in "put"|ụtụtụ|morning
v|v|vụọ|carry
w|w|wee|take
y|y|ya|him / her
z|z|zụ|buy`,
  },
  st: {
    name: 'Sesotho',
    intro: 'Sesotho uses the Latin alphabet. Lesotho and South Africa use slightly different spellings; this course uses the Lesotho spelling with letters like tj and tsh.',
    structure: 'hl = like Welsh ll · tj = ch · tsh = aspirated ch · ph, th, kh = aspirated | q = click (rare) · ng = ng | e and o each have open and closed sounds',
    tip: 'The language is Sesotho, a person is Mosotho, the people Basotho, the country Lesotho.',
    special: ['hl', 'tj', 'tsh', 'ng'],
    rows: `a|a|ama|nod
b|b|bohobe|bread
d|d (before i, u)|dula|sit, live
e|e|eng|what
f|f|fihla|arrive
g|throaty g|rehaba|honour
h|h|hosane|tomorrow
hl|like Welsh ll|hlano|five
i|i|ithuta|learn
j|j|ja|eat
k|k|kae|where
kh|aspirated k|khomo|cow
l|l|lebese|milk
m|m|mme|mother
n|n|nama|meat
ng|ng|ngaka|doctor
ny|ny|nyala|marry
o|o|ora|bask
p|p|pedi|two
ph|aspirated p|phakisa|hurry
q|click|qala|begin
r|r|robedi|eight
s|s|sebetsa|work
t|t|tee|tea
th|aspirated t|tharo|three
tj|ch|tjhe|no
tl|tl|tla|come
tsh|aspirated ch|tshwarelo|forgiveness
u|u|utlwa|hear
w|w|wena|you
y|y|ya|go`,
  },
  sn: {
    name: 'Shona',
    intro: 'Shona uses the Latin alphabet. Spelling is very regular, with some special combinations like sv, zv (whistled s and z), mh and bh.',
    structure: 'sv = whistled s · zv = whistled z · bh, mh, dh = breathy | ch = ch · sh = sh · dz = dz · ts = ts · pf = pf',
    tip: 'Every syllable ends in a vowel, and stress is usually on the second-to-last syllable.',
    special: ['sv', 'zv', 'mh', 'dz'],
    rows: `a|a|amai|mother
b|b (implosive)|baba|father
bh|breathy b|bhuku|book
ch|ch|chii|what
d|d (implosive)|dya|eat
dh|breathy d|dhora|dollar
dz|dz|mudzidzi|student
e|e|enda|go
f|f|famba|walk
g|g|gumi|ten
h|h|hongu|yes
i|i|ini|I
j|j|jira|cloth
k|k|kupi|where
m|m|mvura|water
mh|breathy m|mhoro|hello
n|n|nyama|meat
ng|ng|ngoma|drum
ny|ny|nhasi|today
o|o|ona|see
p|p|piri|two
pf|pf|pfumbamwe|nine
r|r|rudo|love
s|s|sadza|maize porridge
sh|sh|shanda|work
sv|whistled s|svika|arrive
t|t|tatu|three
ts|ts|tsere|eight
u|u|uri|you are
v|v|vana|children
w|w|iwe|you
y|y|iye|he / she
z|z|zita|name
zv|whistled z|zvakanaka|well`,
  },
  om: {
    name: 'Oromo',
    intro: 'Oromo (Afaan Oromoo) uses a Latin alphabet called Qubee, introduced in 1991. Long vowels and doubled consonants are written twice, and ’ marks a glottal stop.',
    structure: 'c = ejective ch · q = ejective k · x = ejective t · dh = implosive d · ph = ejective p | ch = ch · sh = sh · ny = ny | aa, ee, ii = long vowels',
    tip: 'Length matters: lafa (land) vs laafa (soft).',
    special: ['c', 'q', 'x', 'dh'],
    rows: `a|a|abbaa|father
b|b|bishaan|water
c|ejective ch|Caaltuu|Caaltuu (name)
ch|ch|cheekuu|accept
d|d|deemuu|go
dh|implosive d|dhufe|came
e|e|eessa|where
f|f|foon|meat
g|g|gabaa|market
h|h|haadha|mother
i|i|isheen|she
j|j|jira|there is
k|k|kudhan|ten
l|l|lama|two
m|m|mana|house
n|n|nagaa|peace
ny|ny|nyaata|food
o|o|obboleessa|brother
p|p|poolisii|police
ph|ejective p|buuphaa|egg
q|ejective k|qabu|have
r|r|ree|goat
s|s|sadii|three
sh|sh|shan|five
t|t|tokko|one
u|u|buna|coffee
w|w|waan|thing
x|ejective t|xiqqaa|small
y|y|yoo|if
’|glottal stop|har’a|today`,
  },
  tn: {
    name: 'Setswana',
    intro: 'Setswana uses the Latin alphabet with a few special combinations. Botswana and South Africa share the same spelling.',
    structure: 'g = throaty, as in Scottish "loch" · tlh = like Welsh ll with t · tsh, ph, th, kh = aspirated | š (in some words) = sh · ng = ng · ô, ê = open o, e (often unmarked)',
    tip: 'Setswana and Sesotho speakers understand each other fairly well.',
    special: ['tlh', 'tsh', 'g', 'ng'],
    rows: `a|a|ama|nod
b|b|bana|children
d|d (before i, u)|dumela|hello
e|e|ee|yes
f|f|fela|only
g|throaty, as in "loch"|gae|home
h|h|ho|there
i|i|itse|know
j|j|ja|eat
k|k|kae|where
kg|throaty k|kgomo|cow
l|l|leina|name
m|m|mme|mother
n|n|nama|meat
ng|ng|ngaka|doctor
ny|ny|nyalo|marriage
o|o|ona|this
p|p|pedi|two
ph|aspirated p|phiri|hyena
r|r|rre|father
s|s|sala|stay
t|t|tee|tea
th|aspirated t|tharo|three
tl|tl|tla|come
tlh|tl + Welsh ll|tlhano|five
ts|ts|tswa|come from
tsh|aspirated ch|tshwara|hold
u|u|utlwa|hear
w|w|wena|you
y|y|ya|go`,
  },
  wo: {
    name: 'Wolof',
    intro: 'Wolof uses a Latin alphabet set by Senegal in 1971, with ë, ñ and accented vowels. In daily life French-style spellings are also common (Dakar for Ndakaaru).',
    structure: 'ë = uh · é = closed e · ó = closed o · à = long open a | ñ = ny · c = ch · j = j · x = Scottish "ch" | doubled letters are long',
    tip: 'Many words start with prenasalised consonants: Ndakaaru, mburu.',
    special: ['ë', 'ñ', 'x', 'é'],
    rows: `a|a|attaaya|tea
à|long open a|yàpp|meat
b|b|baay|father
c|ch|ceeb|rice
d|d|dem|go
e|e (open)|lekk|eat
é|closed e|démb|yesterday
ë|uh|jërëjëf|thank you
f|f|fukk|ten
g|g|gor|man
i|i|lii|this
j|j|jën|fish
k|k|kër|house
l|l|lan|what
m|m|mburu|bread
n|n|ndox|water
ñ|ny|ñaar|two
o|o (open)|doom|child
ó|closed o|jóge|come from
p|p|pareel|ready
q|deep k|bàqq|leaf
r|r (rolled)|rakk|younger sibling
s|s|sama|my
t|t|tey|today
u|u|suba|tomorrow
w|w|waaw|yes
x|Scottish "ch"|xam|know
y|y|yaay|mother`,
  },
  ht: {
    name: 'Haitian Creole',
    intro: 'Haitian Creole has a fully phonetic Latin spelling, official since 1979: every letter or letter group always has the same sound. Most words come from French, but are spelled as they are pronounced.',
    structure: 'è = e as in "bed" · ò = o as in "law" · ou = oo · ch = sh · j = zh (as in "pleasure") | an, en, on = nasal vowels · ui = wee',
    tip: 'Silent letters do not exist: the French “oiseau” becomes zwazo.',
    special: ['è', 'ò', 'ch', 'an'],
    rows: `a|a|ale|go
an|nasal a|manje|eat
b|b|bonjou|hello
ch|sh|chat|cat
d|d|dlo|water
e|closed e|demen|tomorrow
è|open e|mèsi|thanks
en|nasal e|pen|bread
f|f|frè|brother
g|g|goud|gourde
h|h|hounfò|temple
i|i|diri|rice
j|zh|jodi a|today
k|k|kafe|coffee
l|l|lakay|home
m|m|manman|mother
n|n|non|no
o|o|domi|sleep
ò|open o|Orevwa|goodbye
on|nasal o|konbyen|how much
ou|oo|ou|you
p|p|papa|father
r|soft r|rele|be called
s|s|sè|sister
t|t|twa|three
ui|wee|uit|eight
v|v|vyann|meat
w|w|wi|yes
y|y|yo|they
z|z|zanmi|friend`,
  },
  sm: {
    name: 'Samoan',
    intro: 'Samoan uses only 14 native letters plus a few for loan words. A macron marks a long vowel (ā), and the ’ (koma liliu) marks a glottal stop.',
    structure: 'a e i o u (short) · ā ē ī ō ū (long) | g = ng as in "singer" · ’ = glottal stop | h, k, r appear only in loan words',
    tip: 'Length and glottal stops change meaning: lou (your) vs lo’u (my).',
    special: ['ā', '’', 'g', 'ō'],
    rows: `a|a|ala|road
ā|long a|tālā|dollar
e|e|ele|blood
i|i|i’a|fish
o|o|ola|life
ō|long o|tōfā|goodbye
u|u|uso|sibling
f|f|fale|house
g|ng|igoa|name
l|l|lua|two
m|m|moa|chicken
n|n|nofo|live, sit
p|p|pē|dead
s|s|sefulu|ten
t|t|tasi|one
v|v|vai|water
’|glottal stop|’ai|eat
k|k (loan words)|kofe|coffee
r|r (loan words)|Ropati|Robert`,
  },
  ln: {
    name: 'Lingala',
    intro: 'Lingala uses the Latin alphabet with two extra vowels, ɛ and ɔ. Tones exist but are rarely written; in everyday writing ɛ and ɔ are often typed as e and o.',
    structure: 'ɛ = e as in "bed" · ɔ = o as in "law" · e, o = closed | mb, nd, ng, nz = prenasalised consonants · gb = g and b together',
    tip: 'Verb infinitives all start with ko-: kolia (to eat), kosala (to work).',
    special: ['ɛ', 'ɔ', 'mb', 'nz'],
    rows: `a|a|mai|water
b|b|bana|children
d|d|ndako|house
e|closed e|ye|he / she
ɛ|e as in "bed"|lɛlɔ|today
f|f|kofanda|to live
g|g|ngai|I
i|i|iyo|yes
k|k|kawa|coffee
l|l|lobi|yesterday / tomorrow
m|m|mama|mother
mb|mb|mbote|hello
n|n|nini|what
nd|nd|ndeko|sibling
ng|ng|monganga|doctor
ny|ny|nyama|meat
nz|nz|nzambe|God
o|closed o|moko|one
ɔ|o as in "law"|bɔɔngɔ|brain
p|p|papa|father
s|s|kosala|to work
t|t|te|no
u|u|kouta|to come from
v|v|kovanda|to sit
w|w|wapi|where
y|y|yo|you
z|z|zomi|ten`,
  },
  tw: {
    name: 'Twi',
    intro: 'Twi uses the Latin alphabet with two extra vowels, ɛ and ɔ. It is tonal, but tones are not written. Some letter pairs (ky, gy, hw, tw) have special sounds.',
    structure: 'ɛ = e as in "bed" · ɔ = o as in "law" | ky = ch · gy = j · hy = sh · hw = whistled h · tw = ch with rounded lips | nasal vowels follow n or m',
    tip: 'Akan day names tell the weekday you were born on: Kwame or Ama = Saturday.',
    special: ['ɛ', 'ɔ', 'ky', 'hw'],
    rows: `a|a|aane|yes
b|b|baako|one
d|d|daabi|no
e|e|enum|five
ɛ|e as in "bed"|ɛnnɛ|today
f|f|fie|home
g|g|gari|cassava flakes
h|h|he|where
hw|whistled h|hwan|who
hy|sh|hyɛ|wear (put on)
i|i|di|eat
k|k|kɔfe|coffee
ky|ch|ɔkyena|tomorrow
m|m|maame|mother
n|n|nsuo|water
ny|ny|nyame|God
o|closed o|onipa|person
ɔ|o as in "law"|ɔno|he / she
p|p|papa|father
r|r|nkron|nine
s|s|sika|money
t|t|te|live
tw|ch with rounded lips|nwɔtwe|eight
u|u|du|ten
w|w|wo|you
y|y|yɛ|be, do`,
  },
  tpi: {
    name: 'Tok Pisin',
    intro: 'Tok Pisin uses the Latin alphabet with a simple, phonetic spelling. Most words come from English, but are written as they sound: haus (house), kaikai (food).',
    structure: 'a e i o u as in Spanish · ai = "eye" · au = "ow" | no silent letters · p and f, s and t can vary by speaker',
    tip: 'Read English-looking words aloud to guess them: sumatin = student, tisa = teacher.',
    special: ['ai', 'au', 'ng', 'kaikai'],
    rows: `a|a|apinun|afternoon
ai|"eye"|faiv|five
au|"ow"|haus|house
b|b|bret|bread
d|d|dring|drink
e|e|em|he / she / it
f|f|foa|four
g|g|gude|hello
h|h|husat|who
i|i|i gat|there is
k|k|kaikai|food, eat
l|l|lukim|see
m|m|mama|mother
n|n|nogat|no
ng|ng|singsing|celebration
o|o|ol|they
p|p|papa|father
r|r|rot|road
s|s|save|know
t|t|tenkyu|thanks
u|u|tumora|tomorrow
w|w|wara|water
y|y|yumi|we`,
  },
  fj: {
    name: 'Fijian',
    intro: 'Fijian uses the Latin alphabet, but some letters have surprising values chosen by missionaries in the 1830s: c, g, q, d and b.',
    structure: 'c = th as in "this" · g = ng as in "singer" · q = ngg as in "finger" | b = mb · d = nd · dr = ndr | vowels as in Spanish',
    tip: 'So Beqa is said “Mbengga” and Nadi is said “Nandi”.',
    special: ['c', 'g', 'q', 'dr'],
    rows: `a|a|au|I
b|mb|bula|hello
c|th (this)|cava|what
d|nd|dalo|taro
dr|ndr|madrai|bread
e|e|e tiko|there is
g|ng (singer)|gonevuli|student
i|i|ika|fish
j|ch / j|Jamani|Germany
k|k|kana|eat
l|l|lako|go
m|m|moce|goodbye
n|n|nikua|today
o|o|oqo|this
p|p|pepa|paper
q|ngg (finger)|qasenivuli|teacher
r|r (rolled)|rua|two
s|s|sega|no
t|t|tina|mother
u|u|ua|wave
v|v|vale|house
w|w|wai|water
y|y|yaca|name`,
  },
  ilo: {
    name: 'Ilocano',
    intro: 'Ilocano uses the Latin alphabet with a simple phonetic spelling. Spanish and English loan words are common and keep letters like c, f, j and v.',
    structure: 'Vowels a e i o u · e is often a short uh | ng = ng as in "singer", even at the start of a word · a hyphen marks a glottal stop: nangan-ak',
    tip: 'Short pronouns stick to the word: -ak (I), -ka (you), -ko (my), -mo (your).',
    special: ['ng', '-ak', '-ko', '-mo'],
    rows: `a|a|ania|what
b|b|balay|house
d|d|danum|water
e|uh / e|met|too, also
g|g|gapu|because
i|i|innem|six
k|k|kape|coffee
l|l|lames|fish
m|m|mangan|eat
n|n|nanang|mother
ng|ng|nagan|name
o|o|ammo|know
p|p|pito|seven
r|r (tapped)|rabii|night
s|s|siam|nine
t|t|tallo|three
u|u|uppat|four
w|w|wen|yes
y|y|daytoy|this`,
  },
  bm: {
    name: 'Bambara',
    intro: 'Bambara uses the Latin alphabet with ɛ, ɔ and ɲ, and also the N’Ko script. It is tonal, but tones are usually not written.',
    structure: 'ɛ = e as in "bed" · ɔ = o as in "law" · ɲ = ny · ŋ = ng | c = ch · j = j | doubled vowels are long: duuru (five)',
    tip: 'The object comes before the verb: kafe min (drink coffee).',
    special: ['ɛ', 'ɔ', 'ɲ', 'ŋ'],
    rows: `a|a|a|he / she
b|b|ba|mother
c|ch|ce|man
d|d|dun|eat
e|closed e|den|child
ɛ|e as in "bed"|kɛnɛ|healthy
f|f|fa|father
g|g|gɛlɛn|hard
h|h|hakɛto|sorry
i|i|i|you
j|j|ji|water
k|k|kelen|one
l|l|la|in
m|m|malo|rice
n|n|naani|four
ɲ|ny|ɲɛ|eye
ŋ|ng|ŋaniya|intention
o|closed o|so|home
ɔ|o as in "law"|ɔwɔ|yes
r|r|sɔgɔma|morning
s|s|saba|three
t|t|tan|ten
u|u|u|they
w|w|wolonwula|seven
y|y|ye|is
z|z|zan|(loan words)`,
  },
  to: {
    name: 'Tongan',
    intro: 'Tongan uses 17 letters. A macron marks a long vowel (ā), and the fakau’a (’) marks a glottal stop. g stands for the ng sound.',
    structure: 'a e i o u (short) · ā ē ī ō ū (long) | ng = ng as in "singer" · ’ = glottal stop · h, k, l, m, n, p, s, t, v as in English',
    tip: 'Length and glottal stops change meaning: tamai (father) vs tama (child).',
    special: ['ā', '’', 'ng', 'ē'],
    rows: `a|a|alu|go
ā|long a|mālō|thanks
e|e|eni|this
ē|long e|fēfē|how
f|f|fale|house
h|h|hingoa|name
i|i|ika|fish
k|k|kai|eat
l|l|lelei|good
m|m|moa|chicken
n|n|nofo|live, stay
ng|ng|ngāue|work
o|o|ono|six
p|p|pē|only
s|s|sai|good, fine
t|t|taha|one
u|u|ua|two
v|v|vai|water
’|glottal stop|’io|yes`,
  },
  ny: {
    name: 'Chichewa',
    intro: 'Chichewa uses the Latin alphabet with a regular spelling. Several letter groups stand for one sound, and an apostrophe can mark a syllabic m or n: m’bale.',
    structure: 'ch = ch · dz = dz · ng’ = ng as in "singer" · ny = ny · ph, th, kh = aspirated · tch = strong ch | w and y glide between vowels',
    tip: 'Every word ends in a vowel, and the stress is on the second-to-last syllable.',
    special: ['ng’', 'dz', 'ch', 'ph'],
    rows: `a|a|amayi|mother
b|b|bwino|well
ch|ch|chonde|please
d|d|dokotala|doctor
dz|dz|dzina|name
e|e|ine|I
f|f|fodya|tobacco
g|g|galimoto|car
i|i|inde|yes
k|k|khumi|ten
kh|aspirated k|khala|live
l|l|lero|today
m|m|madzi|water
n|n|nyama|meat
ng’|ng|ng’ombe|cow
ny|ny|nyumba|house
o|o|moni|hello
p|p|pita|go
ph|aspirated p|phunzira|learn
r|r (soft, after i / e)|bwerera|return
s|s|sukulu|school
t|t|tiyi|tea
th|aspirated t|thandiza|help
tch|ch (strong)|tchalitchi|church
u|u|ulendo|journey
v|v|vuto|problem
w|w|wanga|my
y|y|iye|he / she
z|z|zikomo|thank you`,
  },
  lg: {
    name: 'Luganda',
    intro: 'Luganda uses the Latin alphabet with the letters ŋ and ny. Long vowels and long consonants are written double, and length changes meaning.',
    structure: 'ŋ = ng as in "singer" · ny = ny · c = ch · j = j | doubled vowels are long (aa) · doubled consonants are long (bb, ss) | l and r are variants of one sound',
    tip: 'Doubling changes meaning: okusiba (to tie) vs okussiba (to put).',
    special: ['ny', 'bb', 'aa', 'ss'],
    rows: `a|a|amazzi|water
b|b|bulungi|good
bb|long b|bbiri|two
c|ch|caayi|tea
d|d|edakiika|minute
e|e|emu|one
f|f|ffe|we
g|g|genda|go
gg|long g|ggwe|you
i|i|ki|what
j|j|jjo|yesterday
k|k|kkumi|ten
l|l|leero|today
m|m|maama|mother
mm|long m|mmeka|how many
n|n|nedda|no
ny|ny|ennyama|meat
o|o|omwana|child
p|p|paapaali|papaya
r|r (after e, i)|erinnya|name
s|s|ssatu|three
t|t|taata|father
u|u|muyizi|student
v|v|musanvu|seven
w|w|webale|thank you
y|y|yee|yes
z|z|zzaabu|gold`,
  },
  tet: {
    name: 'Tetum',
    intro: 'Tetum uses the Latin alphabet with spellings close to Portuguese for loan words. The apostrophe marks a glottal stop: ha’u (I).',
    structure: 'ñ = ny · x = sh (in loan words) · j = zh (in loan words) | ’ = glottal stop · é, ó mark stress or an open vowel',
    tip: 'Many everyday words come from Portuguese: obrigadu, favór, kafé.',
    special: ['’', 'ñ', 'é', 'ó'],
    rows: `a|a|aban|tomorrow
b|b|bee|water
d|d|diak|good
e|e|etu|rice
é|open e|kafé|coffee
f|f|folin|price
g|g|gosta|like
h|h|han|eat
i|i|iha|in, there is
j|zh|janela|window
k|k|ko’alia|speak
l|l|lae|no
m|m|mai|come
n|n|naran|name
ñ|ny|Alemaña|Germany
o|o|ohin|today
ó|open o|ó|you
p|p|paun|bread
r|r|rua|two
s|s|saida|what
t|t|tolu|three
u|u|uma|house
v|v|vila|town
x|sh|xá|tea
z|z|zero|zero
’|glottal stop|ha’u|I`,
  },
  su: {
    name: 'Sundanese',
    intro: 'Sundanese is written today in the Latin alphabet, like Indonesian. The traditional Sundanese script (aksara Sunda) appears on street signs in West Java.',
    structure: 'é = e as in "hey" · e = short uh · eu = unrounded u (like Korean ㅡ) | ng = ng · ny = ny | c = ch · j = j',
    tip: 'eu is a typical Sundanese vowel: ieu (this), ayeuna (now).',
    special: ['é', 'eu', 'ng', 'ny'],
    rows: `a|a|abdi|I (polite)
b|b|bumi|house
c|ch|cai|water
d|d|dua|two
e|short uh|genep|six
é|e as in "hey"|énjing|morning
eu|unrounded u|ieu|this
g|g|guru|teacher
h|h|hiji|one
i|i|indung|mother
j|j|Jérman|Germany
k|k|kopi|coffee
l|l|lima|five
m|m|mangga|please
n|n|nami|name
ng|ng|nginum|drink
ny|ny|nyarios|speak
o|o|opat|four
p|p|pasar|market
r|r|roti|bread
s|s|sangu|rice
t|t|tilu|three
u|u|urang|we
w|w|wilujeng|good (greeting)
y|y|ayeuna|now`,
  },
  rn: {
    name: 'Kirundi',
    intro: 'Kirundi uses the Latin alphabet with clusters like ny, sh, cy and mb. It is a tonal Bantu language, but tones are not written.',
    structure: 'c = ch · j = j · y = y | ny = ny · sh = sh · mb, nd, ng, nz = prenasalised | r is a light tap, close to l',
    tip: 'Speakers of Kirundi and Kinyarwanda understand each other easily.',
    special: ['ny', 'mb', 'sh', 'c'],
    rows: `a|a|amazi|water
b|b (soft)|abana|children
c|ch|icayi|tea
d|d|data|father
e|e|ego|yes
f|f|amafaranga|money
g|g|gatatu|three
h|h|hehe|where
i|i|iki|what
j|j|jewe|I
k|k|kabiri|two
m|m|mama|mother
mb|mb|mbabarira|sorry
n|n|nde|who
nd|nd|ndi|I am
ny|ny|inyama|meat
o|o|oya|no
r|light r / l|rimwe|one
s|s|isoko|market
sh|sh|umunyeshure|student
t|t|gatanu|five
u|u|umukate|bread
v|v|kuvuga|to speak
w|w|wewe|you
y|y|uyu|this
z|z|izina|name`,
  },
  ee: {
    name: 'Ewe',
    intro: 'Ewe uses the Latin alphabet with extra letters: ɖ, ɛ, ƒ, ɣ, ŋ, ɔ and ʋ. A tilde marks a nasal vowel (ẽ, ɔ̃). Tones exist but are usually not written.',
    structure: 'ɛ = e as in "bed" · ɔ = o as in "law" | ɖ = d with the tongue curled back · ƒ = f with both lips · ʋ = v with both lips · ɣ = soft throaty g · ŋ = ng | kp, gb = two sounds at once',
    tip: 'ƒ and ʋ are made with the lips only, like blowing out a candle.',
    special: ['ɖ', 'ƒ', 'ʋ', 'ŋ'],
    rows: `a|a|akpe|thank you
b|b|abolo|bread
d|d|dada|mother
ɖ|retroflex d|ɖeka|one
dz|dz|dzi|heart
e|e|eve|two
ɛ|e as in "bed"|ɛ̃|yes
f|f|fofo|father
ƒ|f with both lips|ƒe|year
g|g|ga|money
gb|g and b together|gbe|language
ɣ|soft throaty g|ɣe|sun
h|h|ho|money
i|i|vi|child
k|k|kafe|coffee
kp|k and p together|kpɔ|see
l|l|lã|meat
m|m|me|I
n|n|nyuie|well
ny|ny|nya|know
ŋ|ng|ŋdi|good morning
o|o|ewo|ten
ɔ|o as in "law"|nɔvi|sibling
r|r|ɖɔkta|doctor
s|s|sukuvi|student
t|t|tsi|water
ts|ts|tso|come from
u|u|ɖu|eat
v|v|va|come
ʋ|v with both lips|ʋu|vehicle
w|w|wo|they
x|throaty h|xɔ|house
y|y|yi|go
z|z|zɔ|walk`,
  },
  tt: {
    name: 'Tatar',
    intro: 'Tatar in Tatarstan is written in Cyrillic with 39 letters: the Russian ones plus six for Tatar sounds: ә, ө, ү, җ, ң, һ.',
    structure: 'ә = a as in "cat" · ө, ү = like German ö, ü · ы = short unrounded i | җ = j as in "jam" · ң = ng · һ = h · х = kh',
    tip: 'Tatar has vowel harmony: endings follow the vowels of the word (Казанда, but өйдә).',
    special: ['ә', 'ө', 'ү', 'җ'],
    rows: `а|a|ат|horse
ә|a as in "cat"|әни|mother
б|b|бала|child
в|w / v|вакыт|time
г|g|гөл|flower
д|d|дус|friend
е|ye / e|ел|year
ж|zh|журнал|magazine
җ|j|җиде|seven
з|z|зур|big
и|i|ит|meat
й|y|йорт|house
к|k|кем|who
л|l|ләкин|but
м|m|мин|I
н|n|нәрсә|what
ң|ng|таң|dawn
о|o|он|flour
ө|like German ö|өч|three
п|p|пешерү|cook
р|r|рәхмәт|thanks
с|s|су|water
т|t|тау|mountain
у|u / w|ун|ten
ү|like German ü|үзән|valley
ф|f|фатир|flat
х|kh|хат|letter
һ|h|һава|air
ч|ch|чәй|tea
ш|sh|шәһәр|city
ы|short unrounded i|кыз|girl
э|e|эш|work
ю|yu|юк|no, there isn’t
я|ya|яхшы|good`,
  },
  ts: {
    name: 'Xitsonga',
    intro: 'Xitsonga uses the Latin alphabet with many letter combinations. Some sounds, like the breathy rh and the whistled sw, are rare in other languages.',
    structure: 'rh = breathy r · hl = like Welsh ll · tlh = t + Welsh ll · x = sh · sw = whistled s | n’ = syllabic n · ph, th, kh = aspirated',
    tip: 'x is said like sh: Xitsonga sounds like “Shitsonga”.',
    special: ['rh', 'hl', 'tlh', 'x'],
    rows: `a|a|avuxeni|good morning
b|b|byala|beer
d|d|dyondza|learn
e|e|ekaya|at home
f|f|famba|go, walk
g|g|gama|end
h|h|huma|come out
hl|like Welsh ll|hlampfi|fish
i|i|ina|yes
k|k|kombela|ask
kh|aspirated k|khume|ten
l|l|leyi|this
m|m|mati|water
n|n|nyama|meat
n’|syllabic n|n’we|one
o|o|tolo|yesterday
p|p|papa|father (casual)
ph|aspirated p|phela|really
r|r|rito|word
rh|breathy r|mbirhi|two
s|s|sala|stay
sw|whistled s|swi|it, them
t|t|tiya|tea
th|aspirated t|tshama|sit, live
tlh|t + Welsh ll|ntlhanu|five
u|u|mune|four
v|v|vito|name
w|w|wena|you
x|sh|xinkwa|bread
y|y|yena|he / she
z|z|zama|try`,
  },
  lad: {
    name: 'Ladino',
    intro: 'Ladino was traditionally written in Hebrew letters (Rashi script). Today it is mostly written in a Latin spelling based on pronunciation, used by the magazine Aki Yerushalayim.',
    structure: 'k = k (no c or qu) · sh = sh · ch = ch · j = zh (as in "pleasure") · dj = j | ny = ny · s = s (no z sound for c)',
    tip: 'Read it like Spanish, but every letter keeps one sound: kaza, keso, sesh.',
    special: ['k', 'sh', 'dj', 'ny'],
    rows: `a|a|agua|water
b|b|bever|drink
ch|ch|charshi|market
d|d|dos|two
dj|j|djudyo|Jew, Jewish
e|e|ermano|brother
f|f|fui|I went
g|g|grasias|thanks
i|i|ijo|son
j|zh|mujer|woman
k|k|kaza|house
l|l|lavorar|work
m|m|madre|mother
n|n|no|no
ny|ny|amanyana|tomorrow
o|o|oy|today
p|p|pan|bread
r|r|ermano|brother
s|s|sinko|five
sh|sh|sesh|six
t|t|tres|three
u|u|uno|one
v|v|vine|I came
y|y|ayer|yesterday
z|z|kezo|cheese`,
  },
  tk: {
    name: 'Turkmen',
    intro: 'Turkmen has used a Latin alphabet of 30 letters since 1993, with ä, ç, ň, ö, ş, ü, ý and ž.',
    structure: 'ä = a as in "cat" · ö, ü = like German ö, ü · y = unrounded i (like Turkish ı) · ý = consonant y | ç = ch · ş = sh · ň = ng · ž = zh · s, z = lisped like th in many words',
    tip: 'y is a vowel and ý the consonant: ýyl (year).',
    special: ['ä', 'ň', 'ý', 'ş'],
    rows: `a|a|at|name
b|b|bazar|market
ç|ch|çaý|tea
d|d|dogan|sibling
e|e|eje|mother
ä|a as in "cat"|bäş|five
g|g|gowy|good
h|h|hawa|yes
i|i|iki|two
j|j|jaý|house
ž|zh|žurnal|magazine
k|k|kaka|father
l|l|lukman|doctor
m|m|men|I
n|n|nähili|how
ň|ng|adyň|your name
o|o|on|ten
ö|like German ö|öý|home
p|p|palow|pilaf
r|r|ertir|tomorrow
s|s (lisped)|suw|water
ş|sh|şu gün|today
t|t|talyp|student
u|u|ul|big
ü|like German ü|üç|three
w|w|suw|water
y|unrounded i|ýyl|year
ý|y|ýok|no
z|z (lisped)|biz|we`,
  },
  ba: {
    name: 'Bashkir',
    intro: 'Bashkir is written in Cyrillic with 42 letters: the Russian ones plus nine for Bashkir sounds: ә, ө, ү, ғ, ҡ, ң, ҙ, ҫ, һ.',
    structure: 'ә = a as in "cat" · ө, ү = like German ö, ü | ҙ = th as in "this" · ҫ = th as in "think" · һ = h · ҡ = deep k · ғ = throaty g · ң = ng',
    tip: 'Where Tatar has с, Bashkir often has һ: син / һин (you), су / һыу (water).',
    special: ['ҙ', 'ҫ', 'һ', 'ҡ'],
    rows: `а|a|атай|father
ә|a as in "cat"|әсәй|mother
б|b|бал|honey
в|v|вагон|carriage
г|g|гөл|flower
ғ|throaty g|ағай|older brother
д|d|дүрт|four
ҙ|th (this)|беҙ|we
е|ye|ете|seven
ж|zh|журнал|magazine
з|z|зинһар|please
и|i|ит|meat
й|y|йорт|house
к|k|кем|who
ҡ|deep k|ҡайҙа|where
л|l|ләкин|but
м|m|мин|I
н|n|нимә|what
ң|ng|таң|dawn
о|o|он|flour
ө|like German ö|өс|three
п|p|бәләкәй|small
р|r|рәхмәт|thanks
с|s|сәй|tea
ҫ|th (think)|ҫул|road
т|t|тау|mountain
у|u|ун|ten
ү|like German ü|үҙән|valley
х|kh|хат|letter
һ|h|һыу|water
ш|sh|шәһәр|city
ы|short unrounded i|ҡыҙ|girl
э|e|эш|work
ю|yu|юҡ|no
я|ya|яҡшы|good`,
  },
  nso: {
    name: 'Sepedi',
    intro: 'Sepedi (Northern Sotho) uses the Latin alphabet with the letter š and several combinations such as kg, tš, hl and tl.',
    structure: 'š = sh · tš = ch · kg = throaty k (as in "loch") · hl = like Welsh ll · tl = tl · g = throaty h | ph, th, kh = aspirated',
    tip: 'The respectful greeting Thobela is used with elders and strangers.',
    special: ['š', 'tš', 'kg', 'hl'],
    rows: `a|a|aowa|no
b|b|bana|children
d|d|dula|sit, live
e|e|ee|yes
f|f|fihla|arrive
g|throaty h|gae|home
h|h|hle|please
hl|like Welsh ll|hlano|five
i|i|ithuta|learn
j|j|ja|eat
k|k|kae|where
kg|throaty k|kgogo|chicken
l|l|leina|name
m|m|mma|mother
n|n|nama|meat
ng|ng|ngaka|doctor
ny|ny|senyane|nine
o|o|o kae|how are you
p|p|pedi|two
r|r|rena|we
s|s|sala|stay
š|sh|šupa|seven
t|t|tate|father
th|aspirated t|tharo|three
tl|tl|tla|come
tš|ch|tšwa|come from
u|u|thuša|help
w|w|wena|you
y|y|yena|he / she`,
  },
  ku: {
    name: 'Kurdish (Kurmanji)',
    intro: 'Kurmanji is written in the Hawar alphabet: 31 Latin letters, close to Turkish spelling, with ê, î and û for long vowels.',
    structure: 'ê = e as in "hey" · î = ee · û = oo · i = short uh · u = short u | ç = ch · ş = sh · c = j · x = Scottish "ch" · q = deep k · w = w',
    tip: 'c is said like English j: cih (place) sounds like “jih”.',
    special: ['ê', 'î', 'û', 'x'],
    rows: `a|a|av|water
b|b|bav|father
c|j|cil|clothes
ç|ch|çar|four
d|d|dayik|mother
e|e as in "bed"|ez|I
ê|e as in "hey"|êvar|evening
f|f|fêkî|fruit
g|g|goşt|meat
h|h|heft|seven
i|short uh|min|my, me
î|ee|îro|today
j|zh|jin|woman
k|k|kî|who
l|l|li|in
m|m|mal|home
n|n|nan|bread
o|o|roj|day
p|p|pênc|five
q|deep k|qelem|pen
r|r|rojbaş|good morning
s|s|silav|hello
ş|sh|şeş|six
t|t|tu|you
u|short u|du|two
û|oo|hûn|you (plural)
v|v|vexwarin|drink
w|w|welat|country
x|Scottish "ch"|xwişk|sister
y|y|yek|one
z|z|zarok|child`,
  },
  scn: {
    name: 'Sicilian',
    intro: 'Sicilian uses the Latin alphabet with Italian-like spelling, but with its own sounds: the retroflex dd, the vowels i and u at word ends, and j for a y sound.',
    structure: 'dd = d with the tongue curled back (iddu, cavaddu) · tr = retroflex tr · j = y (jornu, day) · ch = k before e, i · c = ch before e, i | final -e and -o of Italian often become -i and -u',
    tip: 'Sicilian has only five vowels in unstressed syllables: a, i, u.',
    special: ['dd', 'j', 'ô', 'ch'],
    rows: `a|a|acqua|water
b|b|beni|well
c|k / ch|cafè|coffee
ch|k (before e, i)|chistu|this
d|d|dui|two
dd|retroflex d|iddu|he
e|e|è|is
f|f|frati|brother
g|g|grazzi|thanks
gghi|soft gy|figghiu|son
i|i|iu|I
j|y|jornu|day
l|l|latti|milk
m|m|matri|mother
n|n|nun|not
o|o|oggi|today
p|p|pani|bread
q|k (with u)|quantu|how much
r|r (rolled)|ruci|sweet
s|s|soru|sister
t|t|tri|three
tr|retroflex tr|trenu|train
u|u|unni|where
v|v|vinu|wine
z|ts / dz|zitu|groom`,
  },
  vec: {
    name: 'Venetian',
    intro: 'Venetian uses the Latin alphabet. The most common spelling follows Italian, with x for a z sound (xe = is) and ł for a weak l in some areas.',
    structure: 'x = z (voiced s) · s = s · ss = s between vowels · z = dz / ts · ł = weak l, often silent (bełe ≈ bee) | ch / gh = k / g before e, i · s’c = s + ch (s’ciavo)',
    tip: 'Venetian often drops consonants Italian keeps: fradeo for fratello.',
    special: ['x', 'ł', 'ss', 's’c'],
    rows: `a|a|aqua|water
b|b|bondì|good morning
c|k / ch|casa|house
ch|k (before e, i)|chi|who
d|d|do|two
e|e|el|the, he
f|f|fradeo|brother
g|g|grassie|thanks
gh|g (before e, i)|ghe xe|there is
i|i|in|in
l|l|lavorar|work
ł|weak l|bełe|beautiful (pl.)
m|m|mare|mother
n|n|nove|nine
o|o|oto|eight
p|p|pan|bread
q|k (with u)|quanto|how much
r|r|ruga|street
s|s|sie|six
s’c|s + ch|s’ciavo|(your) servant
ss|s|Venessia|Venice
t|t|tre|three
u|u|un|one
v|v|vegnù|come
x|z (voiced s)|xe|is
z|ts / dz|zogo|game`,
  },
  mr: {
    name: 'Marathi',
    intro: 'Marathi is written in Devanagari (here called Balbodh), the same script as Hindi and Nepali, with the extra letter ळ (retroflex l). Each consonant carries a short a; vowel signs change it.',
    structure: 'Vowels: अ a · आ ā · इ i · उ u · ए e · ओ o | aspirated pairs: क ka / ख kha · त ta / थ tha | retroflex: ट ṭa · ड ḍa · ण ṇa · ळ ḷa',
    tip: 'च and ज have two pronunciations in Marathi: ch / ts and j / dz, depending on the word.',
    special: ['ळ', 'ण', 'ख', 'ड'],
    rows: `अ|a|अंडे|egg
आ|ā|आई|mother
इ|i|इथे|here
उ|u|उद्या|tomorrow
ए|e|एक|one
ओ|o|ओळख|introduction
क|ka|काम|work
ख|kha|खाणे|eat
ग|ga|गाव|village
च|cha / tsa|चहा|tea
ज|ja / dza|जेवण|meal
ट|ṭa|टोपी|cap
ड|ḍa|डोळा|eye
ण|ṇa|पाणी|water
त|ta|तीन|three
द|da|दहा|ten
न|na|नाव|name
प|pa|पाच|five
ब|ba|बहीण|sister
भ|bha|भात|rice
म|ma|मी|I
य|ya|येणे|come
र|ra|रुपये|rupees
ल|la|लहान|small
ळ|ḷa (retroflex l)|पोळी|chapati
व|va|वडील|father
स|sa|सात|seven
ह|ha|हो|yes`,
  },
  pa: {
    name: 'Punjabi',
    intro: 'Punjabi in India is written in Gurmukhi, a script of 35 base letters standardised by the second Sikh Guru. It reads left to right with a line on top, like Devanagari.',
    structure: 'Vowel carriers: ੳ (u, o) · ਅ (a) · ੲ (i, e) | vowel signs: ਾ ā · ਿ i · ੀ ī · ੁ u · ੂ ū · ੇ e · ੋ o | ੱ (addak) doubles the next consonant · ਂ / ੰ = nasal',
    tip: 'Punjabi is tonal: ਘ, ਝ, ਢ, ਧ, ਭ are said without breath but with a falling or rising tone.',
    special: ['ੱ', 'ੰ', 'ੜ', 'ਣ'],
    rows: `ੳ|vowel carrier (u, o)|ਉਹ|he / she
ਅ|a|ਅੱਜ|today
ੲ|vowel carrier (i, e)|ਇੱਕ|one
ਸ|sa|ਸੱਤ|seven
ਹ|ha|ਹਾਂ|yes
ਕ|ka|ਕੰਮ|work
ਖ|kha|ਖਾਣਾ|food, eat
ਗ|ga|ਗੱਲ|talk
ਘ|ka with a tone|ਘਰ|house
ਚ|cha|ਚਾਹ|tea
ਛ|chha|ਛੇ|six
ਜ|ja|ਜਰਮਨੀ|Germany
ਟ|ṭa (retroflex)|ਟੋਪੀ|cap
ਠ|ṭha|ਠੀਕ|fine
ਡ|ḍa|ਡਾਕਟਰ|doctor
ਣ|ṇa|ਪਾਣੀ|water
ਤ|ta|ਤਿੰਨ|three
ਦ|da|ਦਸ|ten
ਨ|na|ਨਹੀਂ|no
ਪ|pa|ਪੰਜ|five
ਬ|ba|ਬੱਚਾ|child
ਭ|pa with a tone|ਭੈਣ|sister
ਮ|ma|ਮਾਂ|mother
ਰ|ra|ਰੋਟੀ|flatbread
ਲ|la|ਲੱਸੀ|yoghurt drink
ਵ|va|ਵਿੱਚ|in
ੜ|ṛa (flapped r)|ਭੜਥਾ|mashed aubergine`,
  },
  ta: {
    name: 'Tamil',
    intro: 'Tamil has its own script with 12 vowels and 18 consonants. Vowel signs attach to consonants (க ka, கா kā, கி ki), and a dot (pulli) removes the vowel: க் = k.',
    structure: 'Vowels: அ a · ஆ ā · இ i · ஈ ī · உ u · ஊ ū · எ e · ஏ ē · ஐ ai · ஒ o · ஓ ō · ஔ au | ் (pulli) = no vowel | ழ ḻ = between r and l · ற ṟ = trilled r · ண ṇ = retroflex n',
    tip: 'Tamil uses one letter for k / g, t / d and p / b: the sound depends on its position in the word.',
    special: ['ழ', 'ற', '்', 'ண'],
    rows: `அ|a|அம்மா|mother
ஆ|ā|ஆறு|six
இ|i|இன்று|today
ஈ|ī|ஈ|fly
உ|u|உங்கள்|your
எ|e|எட்டு|eight
ஏ|ē|ஏழு|seven
ஐ|ai|ஐந்து|five
ஒ|o|ஒன்று|one
க|ka / ga|காபி|coffee
ங|ṅa|தங்கை|younger sister
ச|ca / sa|சாதம்|rice
ஞ|ña|ஞாயிறு|Sunday
ட|ṭa / ḍa|வீடு|house
ண|ṇa (retroflex n)|தண்ணீர்|water
த|ta / da|தோசை|dosa
ந|na|நன்றி|thanks
ப|pa / ba|பத்து|ten
ம|ma|மூன்று|three
ய|ya|யார்|who
ர|ra|இரண்டு|two
ல|la|இல்லை|no
வ|va|வணக்கம்|hello
ழ|ḻa (between r and l)|தமிழ்|Tamil
ள|ḷa (retroflex l)|நாளை|tomorrow
ற|ṟa (trilled r)|நேற்று|yesterday
ன|ṉa|நான்|I`,
  },
  gu: {
    name: 'Gujarati',
    intro: 'Gujarati script comes from Devanagari but has no line on top. Each consonant carries a short a; vowel signs change it (ક ka, કા kā, કિ ki).',
    structure: 'Vowels: અ a · આ ā · ઇ i · ઉ u · એ e · ઓ o | aspirated pairs: ક ka / ખ kha · ત ta / થ tha | retroflex: ટ ṭa · ડ ḍa · ણ ṇa · ળ ḷa',
    tip: 'If you can read Hindi, Gujarati letters are easy: just remove the top line.',
    special: ['ળ', 'ણ', 'ખ', 'ઢ'],
    rows: `અ|a|અમે|we
આ|ā|આભાર|thanks
ઇ|i|ઇંડું|egg
ઉ|u|ઉનાળો|summer
એ|e|એક|one
ઓ|o|ઓરડો|room
ક|ka|કામ|work
ખ|kha|ખાવું|eat
ગ|ga|ગામ|village
ઘ|gha|ઘર|house
ચ|cha|ચા|tea
છ|chha|છ|six
જ|ja|જર્મની|Germany
ટ|ṭa|ટોપી|cap
ઢ|ḍha|ઢોકળા|dhokla
ણ|ṇa|પાણી|water
ત|ta|તમે|you (polite)
દ|da|દસ|ten
ન|na|નામ|name
પ|pa|પાંચ|five
બ|ba|બહેન|sister
ભ|bha|ભાઈ|brother
મ|ma|મા|mother
ય|ya|યાદ|memory
ર|ra|રોટલી|chapati
લ|la|લીલું|green
ળ|ḷa|દાળ|lentils
વ|va|વિદ્યાર્થી|student
સ|sa|સાત|seven
હ|ha|હા|yes`,
  },
  te: {
    name: 'Telugu',
    intro: 'Telugu has a rounded script of 16 vowels and 36 consonants. Vowel signs attach to consonants, and the script is famous for its curly tops.',
    structure: 'Vowels: అ a · ఆ ā · ఇ i · ఈ ī · ఉ u · ఊ ū · ఎ e · ఏ ē · ఒ o · ఓ ō | aspirated pairs: క ka / ఖ kha | retroflex: ట ṭa · డ ḍa · ణ ṇa · ళ ḷa | ్ (virama) = no vowel',
    tip: 'Almost every Telugu word ends in a vowel; it is called the “Italian of the East”.',
    special: ['ళ', 'ణ', '్', 'ఖ'],
    rows: `అ|a|అమ్మ|mother
ఆ|ā|ఆరు|six
ఇ|i|ఇది|this
ఈ|ī|ఈరోజు|today
ఉ|u|ఉంది|there is
ఎ|e|ఎంత|how much
ఏ|ē|ఏడు|seven
ఐ|ai|ఐదు|five
ఒ|o|ఒకటి|one
క|ka|కాఫీ|coffee
గ|ga|గది|room
చ|ca|చెల్లి|younger sister
జ|ja|జర్మనీ|Germany
ట|ṭa|టీ|tea
డ|ḍa|డాక్టర్|doctor
ణ|ṇa|వాణి|voice
త|ta|తాగు|drink
ద|da|దయచేసి|please
న|na|నేను|I
ప|pa|పది|ten
బ|ba|బాగున్నాను|I am fine
మ|ma|మూడు|three
య|ya|యాత్ర|journey
ర|ra|రెండు|two
ల|la|లేదు|there isn’t
వ|va|వచ్చాను|I came
స|sa|సమయం|time
హ|ha|హైదరాబాద్|Hyderabad
ళ|ḷa|నీళ్ళు|water`,
  },
  kn: {
    name: 'Kannada',
    intro: 'Kannada has its own rounded script, closely related to Telugu script. Vowel signs attach to consonants, and a sign (halant) removes the inherent a.',
    structure: 'Vowels: ಅ a · ಆ ā · ಇ i · ಈ ī · ಉ u · ಊ ū · ಎ e · ಏ ē · ಒ o · ಓ ō | aspirated pairs: ಕ ka / ಖ kha | retroflex: ಟ ṭa · ಡ ḍa · ಣ ṇa · ಳ ḷa | ್ = no vowel',
    tip: 'Kannada and Telugu letters look alike: learning one helps with the other.',
    special: ['ಳ', 'ಣ', '್', 'ಖ'],
    rows: `ಅ|a|ಅಮ್ಮ|mother
ಆ|ā|ಆರು|six
ಇ|i|ಇದು|this
ಈ|ī|ಈಗ|now
ಉ|u|ಉಪ್ಪು|salt
ಎ|e|ಎರಡು|two
ಏ|ē|ಏಳು|seven
ಐ|ai|ಐದು|five
ಒ|o|ಒಂದು|one
ಕ|ka|ಕಾಫಿ|coffee
ಗ|ga|ಗೊತ್ತು|know
ಚ|ca|ಚೆನ್ನಾಗಿ|well
ಜ|ja|ಜರ್ಮನಿ|Germany
ಟ|ṭa|ಟೀ|tea
ಡ|ḍa|ಡಾಕ್ಟರ್|doctor
ಣ|ṇa|ಹಣ|money
ತ|ta|ತಂಗಿ|younger sister
ದ|da|ದೋಸೆ|dosa
ನ|na|ನಾನು|I
ಪ|pa|ಪುಸ್ತಕ|book
ಬ|ba|ಬಂದೆ|I came
ಮ|ma|ಮೂರು|three
ಯ|ya|ಯಾರು|who
ರ|ra|ರೂಪಾಯಿ|rupee
ಲ|la|ಇಲ್ಲ|no
ವ|va|ವಿದ್ಯಾರ್ಥಿ|student
ಸ|sa|ಸಮಯ|time
ಹ|ha|ಹತ್ತು|ten
ಳ|ḷa|ನಾಳೆ|tomorrow`,
  },
  ml: {
    name: 'Malayalam',
    intro: 'Malayalam has a rounded script with many letters, including some unique to it. Vowel signs attach to consonants, and the chandrakkala (്) shortens or removes a vowel.',
    structure: 'Vowels: അ a · ആ ā · ഇ i · ഈ ī · ഉ u · ഊ ū · എ e · ഏ ē · ഒ o · ഓ ō | ് = very short u or no vowel | ഴ ḻa = between r and l · റ ṟa = trilled r · ണ ṇa = retroflex n',
    tip: 'The name Malayalam is a palindrome in English letters.',
    special: ['ഴ', 'റ', '്', 'ൾ'],
    rows: `അ|a|അമ്മ|mother
ആ|ā|ആറ്|six
ഇ|i|ഇന്ന്|today
ഈ|ī|ഈ|this
ഉ|u|ഉണ്ട്|there is
എ|e|എട്ട്|eight
ഏ|ē|ഏഴ്|seven
ഒ|o|ഒന്ന്|one
ക|ka|കുട്ടി|child
ഗ|ga|ഗ്രാമം|village
ങ|ṅa|നിങ്ങൾ|you (polite)
ച|ca|ചായ|tea
ജ|ja|ജോലി|work
ട|ṭa|ടീച്ചർ|teacher
ണ|ṇa|രണ്ട്|two
ത|ta|താമസം|stay
ദ|da|ദോശ|dosa
ന|na|നന്ദി|thanks
പ|pa|പത്ത്|ten
ബ|ba|ബാങ്ക്|bank
മ|ma|മീൻ|fish
യ|ya|യാത്ര|journey
ര|ra|രൂപ|rupee
ല|la|ഇല്ല|no
വ|va|വെള്ളം|water
ശ|śa|ശരി|okay
സ|sa|സുഖം|well-being
ഹ|ha|ഹലോ|hello
ള|ḷa|നാളെ|tomorrow
ഴ|ḻa (between r and l)|ഏഴ്|seven
റ|ṟa (trilled r)|ആറ്|six`,
  },
  hil: {
    name: 'Hiligaynon',
    intro: 'Hiligaynon uses the Latin alphabet with a simple phonetic spelling. A hyphen marks a glottal stop: gab-i (evening).',
    structure: 'Vowels a e i o u (e/i and o/u often interchangeable) | ng = ng as in "singer" · a hyphen marks a glottal stop | Spanish loans keep their letters',
    tip: 'Hiligaynon and Cebuano are close relatives: many words are shared.',
    special: ['ng', '-', 'ñ', 'oo'],
    rows: `a|a|aga|morning
b|b|balay|house
d|d|duha|two
e|e|estudyante|student
g|g|gab-i|evening
h|h|hapon|afternoon
i|i|isda|fish
k|k|kape|coffee
l|l|lima|five
m|m|maayo|good
n|n|napulo|ten
ng|ng|ngalan|name
o|o|tatlo|three
p|p|palihog|please
r|r|merkado|market
s|s|salamat|thanks
t|t|tubig|water
u|u|utod|sibling
w|w|wala|none
y|y|siyam|nine`,
  },
  ss: {
    name: 'Siswati',
    intro: 'Siswati uses the Latin alphabet. It shares the clicks c, q and x with Zulu and Xhosa, and adds typical sounds such as tf, ts and dz.',
    structure: 'c = dental click · q = sharp pop · x = side click | tf = soft "tf" · ts = ts · dz = dz · hl = like Welsh ll · ph, th, kh = aspirated',
    tip: 'Where Zulu has th or z, Siswati often has ts or t: Zulu amanzi, Siswati emanti.',
    special: ['tf', 'ts', 'dz', 'c'],
    rows: `a|a|make|mother
b|b (implosive)|babe|father
c|dental click|cela|ask for
d|d|dokotela|doctor
dz|dz|umfundzi|student
e|e|emanti|water
f|f|funda|learn
g|g|gijima|run
h|h|hamba|go
hl|like Welsh ll|hlala|live, sit
i|i|inyama|meat
k|k|kahle|well
kh|aspirated k|khuluma|speak
l|l|libito|name
m|m|mine|I
n|n|ngiyabonga|thank you
o|o|bona|they
p|p|pheka|cook
ph|aspirated p|phuza|drink
q|sharp click|qala|begin
s|s|sinkhwa|bread
sh|sh|lishumi|ten
t|t|itolo|yesterday
tf|soft tf|sitfupha|six
th|aspirated t|thishela|teacher
ts|ts|kutsatfu|three
u|u|umntfwana|child
w|w|wena|you
x|side click|xoxa|chat
y|y|yebo|yes
z|z|zama|try`,
  },
  lo: {
    name: 'Lao',
    intro: 'Lao has its own script, related to Thai, with 27 consonants and many vowel signs that can sit before, after, above or below the consonant. Words are written without spaces. Lao has six tones.',
    structure: 'consonant classes (high, mid, low) + tone marks decide the tone | vowel signs around the consonant: ກາ kaa · ກິ ki · ກຸ ku · ເກ ke | no spaces between words',
    tip: 'Lao spelling is simpler than Thai: it was reformed to follow pronunciation.',
    special: ['ບໍ່', '້', 'ເ', 'ໃ'],
    rows: `ກ|k|ກິນ|eat
ຂ|kh (high)|ຂ້ອຍ|I
ຄ|kh (low)|ຄູ|teacher
ງ|ng|ເງິນ|money
ຈ|ch|ຈາກ|from
ສ|s (high)|ສາມ|three
ຊ|s (low)|ຊື່|name
ຍ|ny|ຍາວ|long
ດ|d|ດື່ມ|drink
ຕ|t|ຕະຫຼາດ|market
ຖ|th (high)|ຖາມ|ask
ທ|th (low)|ທ່ານໝໍ|doctor
ນ|n|ນ້ຳ|water
ບ|b|ບໍ່|not
ປ|p|ແປດ|eight
ຜ|ph (high)|ໃຜ|who
ຝ|f (high)|ຝົນ|rain
ພ|ph (low)|ພໍ່|father
ຟ|f (low)|ໄຟ|fire
ມ|m|ມີ|have
ຢ|y|ຢູ່|live, be at
ຣ|r (loan words)|ຣັດ|state
ລ|l|ລາວ|he / she, Lao
ວ|w / v|ວຽກ|work
ຫ|h|ຫ້າ|five
ອ|vowel carrier (glottal)|ອ້າຍ|older brother
ຮ|h (low)|ເຮືອນ|house`,
  },
  km: {
    name: 'Khmer',
    intro: 'Khmer has the largest alphabet in the world: 33 consonants and many dependent vowels. Consonants belong to two series that change the vowel sounds. Words are written without spaces.',
    structure: 'two consonant series: a-series and o-series change how a vowel sounds | subscript consonants (coeng) stack under the main letter: ខ្ញុំ | no tones',
    tip: 'The ្ sign stacks the next consonant underneath: ប្រាំ (pram, five).',
    special: ['្', 'ញ', 'ង', 'ឪ'],
    rows: `ក|k (a-series)|កូន|child
ខ|kh (a-series)|ខ្ញុំ|I
គ|k (o-series)|គាត់|he / she
ង|ng|បង|older sibling
ច|ch|ចាស|yes (women)
ឆ|chh|ឆ្ងាញ់|tasty
ជ|ch (o-series)|ជា|to be
ញ|nh|ញ៉ាំ|eat
ដ|d|ដប់|ten
ត|t|តែ|tea
ថ|th|ថ្ងៃ|day
ទ|t (o-series)|ទឹក|water
ធ|th (o-series)|ធ្វើ|do
ន|n|នៅ|live, be at
ប|b|បី|three
ផ|ph|ផ្ទះ|house
ព|p (o-series)|ពីរ|two
ម|m|មួយ|one
យ|y|យើង|we
រ|r|របស់|of
ល|l|លាហើយ|goodbye
វ|v|វត្ត|temple
ស|s|សួស្តី|hello
ហ|h|ហើយ|already
អ|vowel carrier|អរគុណ|thank you`,
  },
  my: {
    name: 'Burmese',
    intro: 'Burmese has a round script of 33 consonants. Vowels and tones are shown by marks around the consonant. Words are written without spaces; ၊ and ။ work like comma and full stop.',
    structure: 'three main tones: low · high · creaky, plus short checked syllables | vowel marks: ကာ ka · ကိ ki · ကု ku · ကေ kei | medials: ျ y · ြ y · ွ w · ှ h',
    tip: 'The round letters come from writing on palm leaves, where straight lines would tear the leaf.',
    special: ['ျ', 'ွ', '်', '။'],
    rows: `က|k|ကလေး|child
ခ|kh|ခုနစ်|seven
ဂ|g|ဂျာမနီ|Germany
င|ng|ငါး|five
စ|s|စား|eat
ဆ|hs|ဆရာ|teacher
ည|ny|ညီမ|younger sister
တ|t|တစ်|one
ထ|ht|ထမင်း|rice
ဒ|d|ဒါ|this
န|n|နေ|live, stay
ပ|p|ပါ|polite particle
ဖ|ph|အဖေ|father
ဗ|b|ဗမာ|Burmese
ဘ|b|ဘာ|what
မ|m|မင်္ဂလာပါ|hello
ယ|y|ယူ|take
ရ|y / r|ရေ|water
လ|l|လာ|come
ဝ|w|ဝမ်းသာ|glad
သ|th|သောက်|drink
ဟ|h|ဟုတ်ကဲ့|yes
အ|vowel carrier|အမေ|mother`,
  },
  si: {
    name: 'Sinhala',
    intro: 'Sinhala has its own rounded script. Each consonant carries a short a; vowel signs change it, and the sign ් (al-lakuna) removes the vowel.',
    structure: 'Vowels: අ a · ආ ā · ඇ æ · ඉ i · උ u · එ e · ඔ o | ් = no vowel | prenasalised letters: ඹ mba · ඳ nda · ඟ nga | spoken Sinhala differs from written Sinhala',
    tip: 'The vowel æ (as in “cat”) is typical of Sinhala: ඇය (æya, she).',
    special: ['ඇ', '්', 'ඳ', 'ඹ'],
    rows: `අ|a|අම්මා|mother
ආ|ā|ආවා|came
ඇ|æ|ඇය|she
ඉ|i|ඉන්නවා|stay
උ|u|උදේ|morning
එ|e|එක|one
ඔ|o|ඔව්|yes
ක|ka|කොහෙද|where
ග|ga|ගෙදර|home
ච|ca|චීනය|China
ජ|ja|ජර්මනිය|Germany
ට|ṭa|ටිකක්|a little
ඩ|ḍa|ඩොලර්|dollar
ණ|ṇa|ගුණ|virtue
ත|ta|තේ|tea
ද|da|දෙක|two
න|na|නම|name
ප|pa|පාන්|bread
බ|ba|බත්|rice
ම|ma|මම|I
ය|ya|යනවා|go
ර|ra|රුපියල්|rupee
ල|la|ලස්සන|beautiful
ව|va|වතුර|water
ස|sa|සමාවෙන්න|sorry
හ|ha|හතර|four
ළ|ḷa|ළමයා|child
ඳ|nda|හොඳ|good`,
  },
  or: {
    name: 'Odia',
    intro: 'Odia has its own script with rounded tops, said to come from writing on palm leaves with a stylus. Each consonant carries a short a (said like o); vowel signs change it.',
    structure: 'Vowels: ଅ a · ଆ ā · ଇ i · ଉ u · ଏ e · ଓ o | aspirated pairs: କ ka / ଖ kha · ତ ta / ଥ tha | retroflex: ଟ ṭa · ଡ ḍa · ଣ ṇa · ଳ ḷa | ୍ = no vowel',
    tip: 'The round tops replace the straight line used in Devanagari.',
    special: ['ଳ', 'ଣ', '୍', 'ଁ'],
    rows: `ଅ|a|ଅଛି|there is
ଆ|ā|ଆଜି|today
ଇ|i|ଇଏ|this one
ଉ|u|ଉପର|above
ଏ|e|ଏକ|one
ଓ|o|ଓଡ଼ିଆ|Odia
କ|ka|କଣ|what
ଖ|kha|ଖାଇବା|eat
ଗ|ga|ଗଲି|I went
ଘ|gha|ଘର|house
ଚ|ca|ଚା|tea
ଛ|cha|ଛାତ୍ର|student
ଜ|ja|ଜାଣିବା|know
ଟ|ṭa|ଟଙ୍କା|rupee
ଡ|ḍa|ଡାଲି|lentils
ଣ|ṇa|ପାଣି|water
ତ|ta|ତିନି|three
ଦ|da|ଦଶ|ten
ନ|na|ନାମ|name
ପ|pa|ପାଞ୍ଚ|five
ବ|ba|ବାପା|father
ଭ|bha|ଭାତ|rice
ମ|ma|ମା|mother
ର|ra|ରସଗୋଲା|rasgulla
ଲ|la|ଲୋକ|people
ଳ|ḷa|କଳା|art
ସ|sa|ସାତ|seven
ହ|ha|ହଁ|yes`,
  },
  as: {
    name: 'Assamese',
    intro: 'Assamese uses the Eastern Nagari script, nearly the same as Bengali, but with its own letters ৰ (r) and ৱ (w). স, শ and ষ are usually said like a throaty h (x).',
    structure: 'Vowels: অ o · আ a · ই i · উ u · এ e · ও ü | ৰ = r · ৱ = w | স / শ / ষ = x (throaty, like Scottish loch) · চ / ছ = s',
    tip: 'Where Bengali writes র, Assamese writes ৰ.',
    special: ['ৰ', 'ৱ', 'ঁ', '্'],
    rows: `অ|o|অনু|Anu (name)
আ|a|আমি|we
ই|i|ইয়াৰ|of this
উ|u|উজান|upstream
এ|e|এক|one
ও|ü|ওলোৱা|come out
ক|k|কিমান|how much
খ|kh|খোৱা|eat, drink
গ|g|গৰু|cow
ঘ|gh|ঘৰ|house
চ|s|চাহ|tea
ছ|s|ছাত্ৰ|student
জ|z|জানো|I know
ট|t|টকা|rupee
ড|d|ডাক্তৰ|doctor
ত|t|তিনি|three
দ|d|দহ|ten
ন|n|নাম|name
প|p|পানী|water
ব|b|বজাৰ|market
ভ|bh|ভাত|rice
ম|m|মা|mother
য|z|যোৱা|go
ৰ|r|মোৰ|my
ল|l|লাগে|is needed
ৱ|w|গুৱাহাটী|Guwahati
স|x (throaty)|সাত|seven
হ|h|হয়|yes`,
  },
  pap: {
    name: 'Papiamento',
    intro: 'Papiamento uses the Latin alphabet. Curaçao and Bonaire spell phonetically, with accents for open vowels; Aruba (Papiamento) keeps spellings closer to Spanish.',
    structure: 'è = open e · ò = open o · ü = French u · ch = ch · sh = sh · y = y | accents also mark stress: kantá',
    tip: 'Most letters sound as in Spanish; sh and ch are written as they sound.',
    special: ['è', 'ò', 'ü', 'sh'],
    rows: `a|a|awa|water
b|b|bon|good
ch|ch|chikí|small
d|d|danki|thank you
e|e|e|he, she
f|f|famia|family
g|g|gai|rooster
h|h|hende|people
i|i|isla|island
k|k|kas|house
l|l|luna|moon
m|m|mama|mother
n|n|nochi|night
o|o|ocho|eight
ò|open o|nò|no
p|p|pan|bread
r|r|ruman|sibling
s|s|sinku|five
sh|sh|shete|seven
t|t|tata|father
u|u|unda|where
ü|ü|minüt|minute
y|y|yu|child`,
  },
  bi: {
    name: 'Bislama',
    intro: 'Bislama uses the Latin alphabet with a simple phonetic spelling. Most words come from English, but are written as they are said in Vanuatu.',
    structure: 'ae = eye sound (faev, taem) · ao = ow (haos) · ng = ng · no silent letters | j, f and v often come from English words',
    tip: 'Read English words aloud and spell them by sound: house → haos, time → taem.',
    special: ['ae', 'ao', 'ng', 'em'],
    rows: `a|a|mama|mother
ae|eye|faef|five
ao|ow|haos|house
b|b|bred|bread
d|d|dring|drink
e|e|bed|bed
f|f|fis|fish
g|g|gud|good
h|h|hem|he, she
i|i|i gat|there is
j|j|Jemani|Germany
k|k|kakae|eat
l|l|long|in, at, to
m|m|mi|I
n|n|nem|name
ng|ng|long|in, at, to
o|o|olgeta|they
p|p|pikinini|child
r|r|raes|rice
s|s|save|know
t|t|ti|tea
u|u|tu|two
v|v|vatu|vatu
w|w|wota|water
y|y|yu|you`,
  },
  sco: {
    name: 'Scots',
    intro: 'Scots uses the same letters as English, but many words keep older spellings and sounds: ch as in German “ach”, oo where English has ou, and ui for a vowel close to German ü.',
    structure: 'ch = throaty ch (nicht, loch) · oo = oo (hoose) · ui = close to ü (guid) · ae / ay = ay (hame, tae) · ’ marks a dropped letter (gaun, a’)',
    tip: 'Where English has “gh” (night, light), Scots keeps a real ch: nicht, licht.',
    special: ['ch', 'ui', 'ae', '’'],
    rows: `a|a|aye|yes
ae|ay|tae|to
au|aw|maw|mum
b|b|bairn|child
ch|throaty ch|nicht|night
d|d|dinna|don’t
e|e|efter|after
ee|ee|wee|small
f|f|fae|from
g|g|guid|good
h|h|hame|home
i|i|kirk|church
k|k|ken|know
l|l|lass|girl
m|m|muckle|big
n|n|neeps|turnips
o|o|oor|our
oo|oo|hoose|house
p|p|parritch|porridge
q|kw|quine|girl (north-east)
r|rolled r|brither|brother
s|s|sax|six
t|t|tattie|potato
ui|close ü|guid|good
w|w|whaur|where
wh|hw|whit|what
y|y|ye|you`,
  },
  tok: {
    name: 'Toki Pona',
    intro: 'Toki Pona uses only 14 Latin letters: five vowels and nine consonants. Every word is written in lowercase; only names (as adjectives) start with a capital.',
    structure: 'Vowels: a e i o u (as in Italian) | Consonants: j (= English y) k l m n p s t w | no r, no b, no d: names are adapted (Germany → ma Tosi)',
    tip: 'j is always said like the y in “yes”: jan = “yan”.',
    special: ['j', 'n', 'w', 'Ma'],
    rows: `a|a|ala|no, not
e|e|e|object marker
i|i|ike|bad
o|o|ona|he, she, it
u|u|utala|fight
j|y|jan|person
k|k|kili|fruit
l|l|lili|small
m|m|moku|food, eat
n|n|nimi|name, word
p|p|pona|good
s|s|sina|you
t|t|telo|water
w|w|wan|one
n·|n at the end of a syllable|ken|can, possible
si·te·len|stress always on the first syllable|sitelen|picture, writing
Tosi|capital letter only for names|ma Tosi|Germany`,
  },
  ty: {
    name: 'Tahitian',
    intro: 'Tahitian uses 13 Latin letters. The ’eta (’) marks a glottal stop, a short catch in the voice, and a macron (ā) marks a long vowel. Both change meaning.',
    structure: 'Vowels: a e i o u, long ā ē ī ō ū | Consonants: f h m n p r t v | ’ = glottal stop (as in “uh-oh”)',
    tip: 'pape (water) and pāpā (dad) differ only in vowel length.',
    special: ['’', 'ā', 'ō', 'ū'],
    rows: `a|a|ani|ask
ā|long a|māuruuru|thank you
e|e|eaha|what
ē|long e|’ē|yes
i|i|i’a|fish
o|o|ora|life
ō|long o|’ōna|he, she
u|u|’uru|breadfruit
f|f|fare|house
h|h|hitu|seven
m|m|mā’a|food
n|n|nana|bye
p|p|pape|water
r|flapped r|rātou|they
t|t|toru|three
v|v|vahine|woman
’|glottal stop|’aita|no`,
  },
  ay: {
    name: 'Aymara',
    intro: 'Aymara uses the Latin alphabet with three vowels and three series of stops: plain (k), aspirated (kh) and ejective (k’), where the apostrophe marks a popping sound.',
    structure: 'Vowels: a i u, long ä ï ü | plain p t ch k q · aspirated ph th chh kh qh · ejective p’ t’ ch’ k’ q’ | q = deep k at the back of the throat · x = throaty h · ñ = ny',
    tip: 'Plain, aspirated and ejective stops change meaning: t’ant’a (bread) has popping t’ sounds.',
    special: ['ä', 'qh', 'ch’', 'x'],
    rows: `a|a|awki|father
ä|long a|llätunka|nine
i|i|irnaqaña|to work
u|u|uma|water
ü|long u|jichhüru|today
ch|ch|chacha|man
chh|ch + breath|jichha|now
ch’|popping ch|ch’uqi|potato
j|throaty h|jisa|yes
k|k|kimsa|three
kh|k + breath|khiti|who
k’|popping k|k’ari|liar
l|l|lup’iña|to think
ll|ly|llätunka|nine
m|m|maya|one
n|n|nayra|front, past
ñ|ny|jikisiñkama|see you
p|p|paya|two
ph|p + breath|phisqa|five
p’|popping p|p’iqi|head
q|deep k|qawqha|how much
qh|deep k + breath|qhatu|market
r|flapped r|-ru|to
s|s|suti|name
t|t|tayka|mother
t’|popping t|t’ant’a|bread
w|w|wawa|child
x|throaty h|suxta|six
y|y|yatiña|to know`,
  },
  ia: {
    name: 'Interlingua',
    intro: 'Interlingua uses the 26 Latin letters with no accents. Spelling follows the shared international form of each word, and pronunciation is close to Italian.',
    structure: 'c = k before a, o, u, ts or s before e, i (centro) · ch = k or sh (choro, chef) · g = g, often j before e, i · qu = kw · ph = f · th = t · y = i',
    tip: 'Stress usually falls on the vowel before the last consonant: parlar, infante.',
    special: ['ch', 'qu', 'ph', 'th'],
    rows: `a|a|aqua|water
b|b|bon|good
c|k|casa|house
c|ts (before e, i)|centro|centre
ch|k|choro|choir
d|d|dece|ten
e|e|es|is
f|f|fratre|brother
g|g|gratias|thanks
h|h|heri|yesterday
i|i|io|I
j|zh or y|jardin|garden
k|k|kilo|kilo
l|l|lingua|language
m|m|matre|mother
n|n|nocte|night
o|o|octo|eight
p|p|pan|bread
ph|f|photo|photo
qu|kw|quatro|four
r|r|revider|see again
s|s|soror|sister
t|t|tres|three
th|t|the|tea
u|u|ubi|where
v|v|viver|live
x|ks|sex|six
y|i|systema|system
z|z|zero|zero`,
  },
  cha: {
    name: 'Chamorro',
    intro: 'Chamorro uses the Latin alphabet with å (an open “aw” sound), ñ and the glottal stop written ’. Many Spanish loanwords keep a Spanish look.',
    structure: 'å = aw (håfa) · a = a as in “cat” · ch = ts or ch · ng = ng (sound at the start too) · ñ = ny · y = dz or j (yo’) · ’ = glottal stop',
    tip: 'Every word ending in a vowel plus ’ stops sharply: ma’åse’.',
    special: ['å', '’', 'ñ', 'ng'],
    rows: `a|a (cat)|adai|friend
å|aw|håfa|what
b|b|bisita|visit
ch|ts|che’lu|sibling
d|d|dies|ten
e|e|este|this
f|f|famagu’on|children
g|g|guma’|house
h|h|hånom|water
i|i|ilu|head
k|k|kafe|coffee
l|l|lamasa|table
m|m|maolek|good
n|n|nåna|mother
ñ|ny|na’ån-ña|her name
ng|ng|hunggan|yes
o|o|ocho|eight
p|p|pån|bread
r|r|tres|three
s|s|siha|they
t|t|tåta|father
u|u|unu|one
y|dz|yo’|I
’|glottal stop|åhe’|no`,
  },
  pdt: {
    name: 'Plautdietsch',
    intro: 'Plautdietsch uses the Latin alphabet. Spelling is not fully standardised; common Canadian spellings write kj and gj for soft k and g sounds and ä for an open e.',
    structure: 'kj = soft k (Kjint) · gj = soft g (Brigj, bridge) · j = y (jo) · ä = open e (äten) · ee, oo = long vowels · w = German w · sch = sh',
    tip: 'Read j like the y in “yes”: Goondach, jo, jistren.',
    special: ['kj', 'gj', 'ä', 'sch'],
    rows: `a|a|acht|eight
ä|open e|äten|to eat
b|b|Broot|bread
d|d|drie|three
e|e|en|in
ee|long e|een|one
f|f|fief|five
g|g / h|goot|good
gj|soft g|Brigj|bridge
h|h|Hus|house
i|i|ekj|I
j|y|jo|yes
k|k|Kaffe|coffee
kj|soft k|Kjint|child
l|l|Läarasche|teacher (f.)
m|m|Mame|mum
n|n|nich|not
o|o|no|to
oo|long o|Brooda|brother
p|p|Pape|dad
r|r|drie|three
s|s|sas|six
sch|sh|School|school
t|t|twee|two
u|u|ut|from
w|w|Wota|water`,
  },
  ckb: {
    name: 'Kurdish (Sorani)',
    intro: 'Sorani is written right to left in an adapted Arabic script. Unlike Arabic and Persian, it writes every vowel, and it adds letters such as ڕ (rolled r), ڵ (dark l), ۆ (o) and ێ (ê).',
    structure: 'Vowels: ا a · ە e · ی î / y · ێ ê · و u / w · وو û · ۆ o | added letters: پ p · چ ch · ژ zh · گ g · ڤ v · ڕ rr · ڵ ll',
    tip: 'The letter ە (e) at the end of a word is a full vowel, never silent.',
    special: ['ڕ', 'ڵ', 'ۆ', 'ێ'],
    rows: `ا|a|ئاو|water
ب|b|باش|good
پ|p|پێنج|five
ت|t|تۆ|you
ج|j|برنج|rice
چ|ch|چا|tea
خ|kh|خوشک|sister
د|d|دایک|mother
ر|r|برا|brother
ڕ|rolled r|ئەمڕۆ|today
ز|z|زانین|to know
ژ|zh|ژن|woman
س|s|سوپاس|thank you
ش|sh|شەش|six
ف|f|فێر|learn
ک|k|کار|work
گ|g|گوڵ|flower
ل|l|لە|in, from
ڵ|dark l|سڵاو|hello
م|m|من|I
ن|n|نان|bread
و|w / u|ورد|small
ۆ|o|بۆ|to, for
ە|e|ئەو|he, she
ی|y / î|یەک|one
ێ|ê|سێ|three`,
  },
  ps: {
    name: 'Pashto',
    intro: 'Pashto is written right to left in an extended Arabic script. Next to the Persian letters it has its own: retroflex ټ ډ ړ ڼ, and ښ, ږ, څ, ځ for sounds typical of Pashto.',
    structure: 'Retroflex (tongue curled back): ټ ṭ · ډ ḍ · ړ ṛ · ڼ ṇ | ښ kh or sh (by dialect) · ږ g or zh (by dialect) · څ ts · ځ dz | ې e · ۍ əy (feminine ending)',
    tip: 'ښه (good) is said “kha” in the north-east and “sha” in Kandahar. Both are correct.',
    special: ['ښ', 'څ', 'ډ', 'ړ'],
    rows: `ا|a|اته|eight
ب|b|بازار|market
پ|p|پلار|father
ت|t|ته|you
ټ|ṭ|ټول|all
ج|j|جرمني|Germany
چ|ch|چای|tea
څ|ts|څه|what
ځ|dz|ځو|we go
خ|kh|خور|sister
د|d|دوه|two
ډ|ḍ|ډوډۍ|bread
ر|r|ورور|brother
ړ|ṛ|ستړی|tired
ز|z|زه|I
ږ|g / zh|موږ|we
س|s|سلام|hello
ش|sh|شته|there is
ښ|kh / sh|ښه|good
ک|k|کور|house
ګ|g|څنګه|how
ل|l|لس|ten
م|m|مور|mother
ن|n|نن|today
ڼ|ṇ|پاڼه|leaf
و|w / o / u|ورور|brother
ه|h / a|هو|yes
ی|y / ay|یو|one
ې|e|درې|three`,
  },
  ug: {
    name: 'Uyghur',
    intro: 'Uyghur is written right to left in an Arabic-based script that marks all eight vowels. A word starting with a vowel begins with ئ (hamza) as a carrier.',
    structure: 'Vowels: ا a · ە e · ې é · ى i · و o · ۇ u · ۆ ö · ۈ ü | ئ = carrier for a vowel at the start · ق q (deep k) · غ gh · ڭ ng · ژ zh',
    tip: 'Vowel harmony: words have only front or only back vowels, as in Turkish.',
    special: ['ئ', 'ۆ', 'ۈ', 'ڭ'],
    rows: `ا|a|ئانا|mother
ە|e|ئەتە|tomorrow
ب|b|بىر|one
پ|p|پولۇ|pilaf
ت|t|تۆت|four
ج|j|جاي|place
چ|ch|چاي|tea
خ|x (kh)|خوش|bye, happy
د|d|دادا|father
ر|r|رەھمەت|thank you
ز|z|بىز|we
س|s|سۇ|water
ش|sh|بەش|five
غ|gh|ئوقۇغۇچى|student
ق|q (deep k)|قانچە|how much
ك|k|كىم|who
گ|g|گۈل|flower
ڭ|ng|سىزنىڭ|your
ل|l|لەغمەن|noodles
م|m|مەن|I
ن|n|نان|bread
ھ|h|ھەئە|yes
و|o|ئون|ten
ۇ|u|ئۇ|he, she
ۆ|ö|ئۆي|house
ۈ|ü|ئۈچ|three
ې|é|نېمە|what
ى|i|ئىككى|two
ي|y|ياق|no`,
  },
  hmn: {
    name: 'Hmong',
    intro: 'Hmong uses the Romanized Popular Alphabet (RPA), created in the 1950s. A word ends in a vowel; a consonant letter after it is not pronounced but marks one of eight tones.',
    structure: 'Tone letters: -b high · -j high falling · -v rising · (none) mid · -s low · -g breathy · -m low glottal · -d low rising | doubled vowels = nasal: oo, ee | consonant clusters: ntx, nq, hl, txh',
    tip: 'kuv (I) has a rising tone because of the final -v; the v itself is silent.',
    special: ['-b', '-j', '-v', 'oo'],
    rows: `a|a|nyab|daughter-in-law
e|e|peb|we, three
i|i|ib|one
o|o|ob|two
u|u|kuv|I
w|close i / ü|cuaj|nine
aa|nasal a|npaj|prepare
ee|nasal e|neeg|person
oo|nasal o|zoo|good
b|high tone|peb|we
j|high falling tone|cuaj|nine
v|rising tone|kuv|I
s|low tone|tsis|not
g|breathy tone|neeg|person
m|low glottal tone|kuam|horn
d|low rising tone|tod|over there
x|s|xya|seven
txh|ch + breath|txhua|every
ntxh|nch + breath|ntxhais|girl
q|deep k|qhov twg|where
hl|breathy l|hlub|love`,
  },
  srn: {
    name: 'Sranan Tongo',
    intro: 'Sranan Tongo uses the Latin alphabet with an official phonetic spelling from 1986: every letter has one sound, much like Spanish or Italian.',
    structure: 'e = e as in “bed” · u = oo · y = y in “yes” · j only in names · ng = ng · ty / dy = ch / j sounds | no c, q, x: kofi (coffee), kmopo (come out)',
    tip: 'Read English-looking words the Sranan way: tin is “teen” (ten), dri is “dree” (three).',
    special: ['y', 'ng', 'ty', 'dy'],
    rows: `a|a|aleisi|rice
b|b|brede|bread
d|d|dri|three
dy|j|dyari|garden
e|e|esde|yesterday
f|f|fisi|fish
g|g|go|go
i|ee|iya|yes
k|k|kofi|coffee
l|l|libi|live
m|m|mama|mother
n|n|nyan|eat
ng|ng|singi|sing
o|o|oso|house
p|p|pikin|child
r|r|brada|brother
s|s|sabi|know
t|t|tin|ten
ty|ch|tyari|carry
u|oo|unu|you all
w|w|watra|water
y|y|yu|you`,
  },
  mfe: {
    name: 'Mauritian Creole',
    intro: 'Kreol Morisien has an official phonetic spelling (Lortograf Kreol Morisien, 2011): words are written as they sound, not as in French.',
    structure: 'ou = oo · on, an, en, in = nasal vowels · ch = sh · z often replaces French j (zordi = aujourd’hui) · k replaces c and qu · no silent letters',
    tip: 'Read French words by sound: aujourd’hui → zordi, demain → demin.',
    special: ['ou', 'an', 'ch', 'z'],
    rows: `a|a|al|go
an|nasal a|zanfan|child
b|b|bonzour|hello
ch|sh|chak|each
d|d|dilo|water
e|e|enn|one
en|nasal e|demin|tomorrow
f|f|frer|brother
g|g|gran|big
i|i|diri|rice
k|k|kot|where
l|l|lakaz|house
m|m|mersi|thank you
n|n|nef|nine
o|o|mo|I
on|nasal o|non|no
ou|oo|nou|we
p|p|pa|not
r|r|trwa|three
s|s|ser|sister
t|t|to|you
v|v|vini|come
w|w|wi|yes
y|y|byen|well
z|z|zordi|today`,
  },
  pcm: {
    name: 'Nigerian Pidgin',
    intro: 'Naija has no single official spelling. Most writers use English spellings for English words and phonetic spellings for others; this course follows the common style of Nigerian media.',
    structure: 'English-based words, read with Nigerian vowels · dey (be, -ing) · wetin (what) · abeg (please) · sabi (know) | th is often t or d: tank you, dis, dat',
    tip: 'th becomes t or d: thank you → tank you, this → dis.',
    special: ['dey', 'wetin', 'abeg', 'oya'],
    rows: `a|a|abeg|please
b|b|broda|brother
ch|ch|chop|eat
d|d|dey|be, -ing
dis|this|dis one|this one
e|e|ehen|yes, right
f|f|fine|fine
g|g|go|will, go
i|i|im|he, she
j|j|jollof|rice dish
k|k|kobo|small coin
m|m|mama|mother
n|n|na|it is
o|o|oya|come on
p|p|pikin|child
s|s|sabi|know
t|t|tank you|thank you
u|u|una|you all
w|w|wetin|what
y|y|yarn|talk`,
  },
  kri: {
    name: 'Krio',
    intro: 'Krio has an official phonetic spelling that adds two letters to the Latin alphabet: ɛ (open e, as in “bed”) and ɔ (open o, as in “law”).',
    structure: 'ɛ = open e · ɔ = open o · e = closed e · o = closed o · ŋ = ng · tones are not written | English words are spelled by sound: tɛnki (thank you)',
    tip: 'no (know) and nɔ (not) differ only by the open ɔ.',
    special: ['ɛ', 'ɔ', 'ŋ', 'ch'],
    rows: `a|a|a|I
b|b|bodi|body
ch|ch|ticha|teacher
d|d|dɛn|they
e|closed e|de|be, -ing
ɛ|open e|tɛnki|thank you
f|f|fayn|fine
g|g|gɛt|have
i|i|it|eat
j|j|Jamani|Germany
k|k|kushɛ|hello
l|l|liv|live
m|m|mama|mother
n|n|nem|name
ŋ|ng|Fritɔŋ|Freetown
o|closed o|no|know
ɔ|open o|nɔ|not
p|p|pikin|child
r|r|rays|rice
s|s|sista|sister
t|t|tide|today
u|u|una|you all
w|w|wata|water
y|y|yu|you`,
  },
  kea: {
    name: 'Cape Verdean Creole',
    intro: 'Kriolu uses ALUPEC, a phonetic alphabet adopted in 2009. It writes sounds directly: k instead of qu or c, x for sh, dj and tx for the j and ch sounds.',
    structure: 'k = k (kaza) · x = sh (pexi) · tx = ch (katxupa) · dj = j (fidju) · nh = ny (nha) · lh = ly · é = open e · ô = closed o | final -u and -i are short',
    tip: 'Portuguese spellings become phonetic: queijo → keju, filho → fidju.',
    special: ['tx', 'dj', 'nh', 'x'],
    rows: `a|a|agu|water
b|b|bai|go
d|d|dés|ten
dj|j|fidju|child
e|e|el|he, she
é|open e|é|is
f|f|fidju|child
g|g|gentis|people
i|i|ilha|island
k|k|kaza|house
l|l|logu|soon
m|m|mai|mother
n|n|noti|night
nh|ny|nha|my
o|o|onti|yesterday
p|p|pai|father
r|r|arós|rice
s|s|sin|yes
t|t|tres|three
tx|ch|txau|bye
u|u|un|one
v|v|novi|nine
x|sh|pexi|fish
z|z|kaza|house`,
  },
  yue: {
    name: 'Cantonese',
    intro: 'Cantonese is written with Chinese characters, mostly traditional ones, plus some characters used only in Cantonese (係, 唔, 嘅, 咗). This course shows Jyutping, the standard romanization: a syllable is initial + final + tone number 1 to 6.',
    structure: 'Tones: 1 high · 2 rising · 3 mid · 4 low falling · 5 low rising · 6 low | initials: b p m f d t n l g k ng h gw kw w z c s j | j = y sound · z = dz · c = ts · eo, oe = rounded vowels',
    tip: 'si1 (poem), si2 (history), si3 (try), si4 (time), si5 (market), si6 (yes, is) are six different words.',
    special: ['係', '唔', '嘅', '咗'],
    rows: `b|b (unaspirated p)|爸爸 baa4 baa1|dad
p|p (with breath)|朋友 pang4 jau5|friend
m|m|媽媽 maa4 maa1|mum
f|f|飯 faan6|rice
d|d (unaspirated t)|多謝 do1 ze6|thank you
t|t (with breath)|聽日 ting1 jat6|tomorrow
n|n|你 nei5|you
l|l|老師 lou5 si1|teacher
g|g (unaspirated k)|幾多 gei2 do1|how much
k|k (with breath)|佢 keoi5|he, she
ng|ng|我 ngo5|I
h|h|好 hou2|good
gw|gw|廣東話 gwong2 dung1 waa2|Cantonese
w|w|唔該 m4 goi1|please
z|dz|做嘢 zou6 je5|work
c|ts (with breath)|茶 caa4|tea
s|s|食 sik6|eat
j|y|一 jat1|one
eo|rounded e|去 heoi3|go
oe|rounded o|兩 loeng5|two
1|high level tone|三 saam1|three
2|high rising tone|水 seoi2|water
3|mid level tone|四 sei3|four
4|low falling tone|人 jan4|person
5|low rising tone|五 ng5|five
6|low level tone|六 luk6|six`,
  },
  rom: {
    name: 'Romani',
    intro: 'Romani is written in the Latin alphabet in most countries, often with Czech-style háčeks: č, š, ž, and h after a consonant for breath (kh, ph, th, čh).',
    structure: 'č = ch · š = sh · ž = zh · dž = j · x = throaty h (as in Bach) · kh, ph, th, čh = with breath · rr = rolled r',
    tip: 'phral (brother) and kher (house) have a puff of air after p and k, as in English “pot” and “kit”.',
    special: ['č', 'š', 'čh', 'x'],
    rows: `a|a|anav|name
b|b|baxt|luck
č|ch|čaj|tea
čh|ch + breath|čhavo|son, boy
d|d|daj|mother
dž|j|džanav|I know
e|e|efta|seven
g|g|gelem|I went
h|h|haljol|understand
i|i|idž|yesterday
j|y|jekh|one
k|k|kon|who
kh|k + breath|kher|house
l|l|lačho|good
m|m|manro|bread
n|n|nane|there isn’t
o|o|oxto|eight
p|p|paji|water
ph|p + breath|phral|brother
r|r|rom|Roma man
s|s|so|what
š|sh|šov|six
t|t|trin|three
th|t + breath|thud|milk
v|v|vakerel|speak
x|throaty h|xal|eat
ž|zh|žuvli|woman`,
  },
  crs: {
    name: 'Seychellois Creole',
    intro: 'Kreol Seselwa has an official phonetic spelling, introduced when it became a national language in 1981. Words are written as they sound, not as in French.',
    structure: 'an, en, on = nasal vowels · ou = oo · ch = sh · z often replaces French j (zanfan = enfant) · k replaces c and qu · y = y',
    tip: 'Read French words by sound: aujourd’hui → ozordi, demain → demen.',
    special: ['an', 'ou', 'ch', 'z'],
    rows: `a|a|al|go
an|nasal a|manman|mother
b|b|bonzour|hello
ch|sh|chak|each
d|d|dilo|water
e|e|en|a, one
en|nasal e|demen|tomorrow
f|f|frer|brother
g|g|gran|big
i|i|diri|rice
k|k|kote|where
l|l|lakaz|house
m|m|mersi|thank you
n|n|nef|nine
o|o|ozordi|today
on|nasal o|mon|I
ou|oo|nou|we
p|p|pa|not
r|r|trwa|three
s|s|ser|sister
t|t|travay|work
v|v|vini|come
w|w|wi|yes
y|y|byen|well
z|z|zanfan|child`,
  },
  jam: {
    name: 'Jamaican Patois',
    intro: 'Patwa is usually written with English-based spellings that show the Jamaican sound. Linguists also use the phonetic Cassidy system (Mi a go = Mi a go, but di = the, dem = them).',
    structure: 'th → t or d: tree (three), dem (them), di (the) · h is often dropped or added · -er → -a: madda (mother), wata (water) · nuh = not · deh = be (at)',
    tip: 'Read English words the Jamaican way: “brother” → bredda, “little” → likkle.',
    special: ['nuh', 'deh', 'di', 'unu'],
    rows: `a|a|a|is, at, -ing
b|b|bredda|brother
ch|ch|chat|talk
d|d|dem|they
di|the|di yaad|the home
e|e|deh|be (at)
f|f|fi|for, to
g|g|gwaan|go on
h|h (often dropped)|have|have
i|i|im|he
k|k|kyaan|can’t
l|l|likkle|little
m|m|mi|I, my
n|n|nuh|not
ny|ny|nyam|eat
o|o|bwoy|boy
p|p|pickney|child
r|r|bredda|brother
s|s|sista|sister
t|t|tree|three
u|u|unu|you all
w|w|wah|what
y|y|yuh|you
z|z|zeen|understood`,
  },
  hwc: {
    name: 'Hawaiian Pidgin',
    intro: 'Pidgin is mostly written with English spellings that show local pronunciation, plus Hawaiian words with their own letters, including the ‘okina (‘) and the kahakō (ā).',
    structure: 'th → d or t: da (the), dat (that), tink (think) · -er → -a: bradda, madda · stay = be, -ing · wen = past · Hawaiian words: ‘okina (‘) = glottal stop, ā = long a',
    tip: 'Read “da kine” (the kind) as an all-purpose word: whatchamacallit.',
    special: ['da', 'stay', 'wen', '‘'],
    rows: `a|a|aloha|hello, love
b|b|brah|bro
d|d|da|the
e|e|ono|delicious
g|g|grind|eat
h|h|howzit|hello
i|i|keiki|child
k|k|kine|kind
l|l|laters|see you
m|m|mahalo|thank you
n|n|neva|didn’t
o|o|ohana|family
p|p|plenny|a lot
r|r|bradda|brother
s|s|stay|be, -ing
sh|sh|shoots|okay
t|t|talk story|chat
u|u|mauka|toward the mountains
w|w|wen|did (past)
‘|glottal stop|Hawai‘i|Hawaii`,
  },
  nan: {
    name: 'Taiwanese Hokkien',
    intro: 'Taiwanese is written with Chinese characters and with romanizations. This course uses Pe̍h-ōe-jī (POJ), developed in the 19th century: marks above the vowels show the tones, and a raised ⁿ marks a nasal vowel.',
    structure: 'Tones: a (high) · á (falling) · à (low) · ah (short, low) · â (rising) · ā (mid) · a̍h (short, high) | ⁿ = nasal vowel (saⁿ) · o͘ = open o · ch = ts · chh = ts with breath · ph, th, kh = with breath',
    tip: 'saⁿ (three) has a nasal vowel: say “sa” through the nose.',
    special: ['ⁿ', 'o͘', 'chh', 'a̍'],
    rows: `a|a|ah|(done)
b|b|bô|not have
ch|ts|chia̍h|eat
chh|ts + breath|chhiáⁿ|please
e|e|beh|will, want
g|g|guá|I
h|h|hó|good
i|i|i|he, she
j|dz|jī|two
k|k|káu|nine
kh|k + breath|khì|go
l|l|lí|you
m|m|mī|noodles
n|n|nn̄g|two (counting)
o|o|lo͘|road
o͘|open o|gō͘|five
p|p|pn̄g|rice
ph|p + breath|pháiⁿ-sè|sorry
s|s|sī|is
t|t|tòa|live
th|t + breath|thâu|head
u|u|ū|have
ⁿ|nasal vowel|saⁿ|three
á|falling tone|guá|I`,
  },
  io: {
    name: 'Ido',
    intro: 'Ido uses the 26 Latin letters without accents. Spelling is phonetic, and stress falls on the second-to-last syllable (except in infinitives: -ar, -ir, -or).',
    structure: 'c = ts · ch = ch · j = zh (as in measure) · sh = sh · qu = kw · x = ks · y = y | nouns -o, adjectives -a, adverbs -e, plural -i',
    tip: 'Ido replaced Esperanto’s hats with digraphs: ĉ → ch, ŝ → sh.',
    special: ['ch', 'sh', 'qu', 'j'],
    rows: `a|a|aquo|water
b|b|bona|good
c|ts|cent|hundred
ch|ch|che|at someone’s
d|d|danko|thanks
e|e|esas|is
f|f|fisho|fish
g|g|granda|big
h|h|hodie|today
i|i|iras|goes
j|zh|jorno|day
k|k|kin|five
l|l|la|the
m|m|me|I
n|n|nun|now
o|o|ok|eight
p|p|pano|bread
qu|kw|quo|what
r|r|rivido|seeing again
s|s|savas|knows
sh|sh|fisho|fish
t|t|tri|three
u|u|un|one
v|v|vu|you (polite)
x|ks|exemplo|example
y|y|yes|yes
z|z|zero|zero`,
  },
  isv: {
    name: 'Interslavic',
    intro: 'Interslavic can be written in Latin or Cyrillic. The Latin standard uses háčeks (č, š, ž) and a few etymological letters (ę, ų, ě) that each reader may pronounce the way their own Slavic language does.',
    structure: 'č = ch · š = sh · ž = zh · c = ts · j = y · y = i/y as in Polish | ě = e or je · ę = e or ja · ų = u | dž = j',
    tip: 'A Pole, a Czech and a Russian may read ę differently, and all are correct.',
    special: ['ě', 'ę', 'ų', 'č'],
    rows: `a|a|ana|Ana
b|b|brat|brother
c|ts|otec|father
č|ch|čto|what
d|d|dva|two
e|e|denj|day
ě|e / je|hlěb|bread
ę|e / ja|pęt|five
g|g|govoriti|speak
h|h / kh|hvala|thanks
i|i|imę|name
j|y|ja|I
k|k|kde|where
l|l|ljubiti|love
m|m|mati|mother
n|n|ne|not
o|o|on|he
p|p|piti|drink
r|r|ryba|fish
s|s|sestra|sister
š|sh|šest|six
t|t|tri|three
u|u|učitelj|teacher
ų|u|znajų|I know
v|v|voda|water
y|y (hard i)|syr|cheese
z|z|zavtra|tomorrow
ž|zh|živti|live`,
  },
  crh: {
    name: 'Crimean Tatar',
    intro: 'Crimean Tatar is written in a Latin alphabet close to Turkish, with extra letters: q (deep k), ğ (throaty g), ñ (ng). Cyrillic is also still used.',
    structure: 'ç = ch · ş = sh · c = j · ı = undotted i · ö, ü = rounded vowels · q = deep k · ğ = throaty g · ñ = ng · â = palatal a (selâm)',
    tip: 'Turkish speakers can read Crimean Tatar almost at once; watch q and ñ.',
    special: ['q', 'ñ', 'ğ', 'ı'],
    rows: `a|a|ana|mother
â|soft a|selâm|hello
b|b|bir|one
c|j|ocadır|is a teacher
ç|ch|çay|tea
d|d|dört|four
e|e|eki|two
f|f|Almaniya|Germany
g|g|degil|is not
ğ|throaty g|bazarğa|to the market
h|h|yahşı|good
ı|undotted i|qardaşım|my brother
i|i|iç-|drink
k|k|kim|who
l|l|lütfen|please
m|m|men|I
n|n|ne|what
ñ|ng|oluñız|(you) be
o|o|on|ten
ö|ö|ötmek|bread
p|p|para|money
q|deep k|qayda|where
r|r|yarın|tomorrow
s|s|suv|water
ş|sh|beş|five
t|t|talebe|student
u|u|suv|water
ü|ü|üç|three
y|y|yoq|no
z|z|biz|we`,
  },
  nl: {
    name: 'Dutch',
    intro: 'Dutch uses the 26 letters you know. A few letter pairs have their own sound: ij/ei sound like "eye" with an a-sound, ui is a sound you do not know from English, and g is a rough sound in the throat.',
    structure: 'g / ch = throaty h | ij, ei = "ay" | ui = "ow" with rounded lips | oe = "oo" | eu = like German ö | w = between v and w',
    tip: 'Double vowels are long: maan (moon) is longer than man (man).',
    special: ['g', 'ij', 'ui', 'oe'],
    rows: `a|a as in "father"|appel|apple
b|b (p at the end)|brood|bread
c|k, or s before e, i|cadeau|present
d|d (t at the end)|dag|day
e|e as in "bed"|eten|to eat
f|f|fiets|bicycle
g|rough h in the throat|goed|good
h|h|huis|house
i|i as in "bit"|ijs|ice cream
j|y|ja|yes
k|k|kaas|cheese
l|l|licht|light
m|m|melk|milk
n|n|nacht|night
o|o|oog|eye
p|p|paard|horse
q|k (qu = kw)|quiz|quiz
r|rolled or throaty r|regen|rain
s|s|stad|city
t|t|trein|train
u|like German ü|uur|hour
v|between f and v|vis|fish
w|soft v|water|water
x|ks|taxi|taxi
y|ee|yoghurt|yoghurt
z|z|zon|sun`,
  },
  no: {
    name: 'Norwegian',
    intro: 'Norwegian has the 26 letters you know plus æ, ø and å at the end of the alphabet. Words are mostly read as they are written.',
    structure: 'æ = "a" in "cat" | ø = like German ö | å = "aw" in "law" | kj = soft "sh" | sj, skj = "sh" | y = like German ü',
    tip: 'Before i and y, k and sk become soft: kino sounds like "shino", ski like "shee".',
    special: ['æ', 'ø', 'å', 'kj'],
    rows: `a|a as in "father"|appelsin|orange
b|b|bok|book
c|s or k (loanwords)|cafe|café
d|d (often silent at the end)|dag|day
e|e as in "bed"|eple|apple
f|f|fisk|fish
g|g, or y before i, y|god|good
h|h|hus|house
i|ee|is|ice
j|y|ja|yes
k|k, or soft sh before i, y|katt|cat
l|l|lys|light
m|m|melk|milk
n|n|natt|night
o|oo|ost|cheese
p|p|pære|pear
q|k (loanwords)|quiz|quiz
r|rolled r|regn|rain
s|s|sol|sun
t|t|tog|train
u|like a rounded "oo"|ulv|wolf
v|v|vann|water
w|v (loanwords)|wok|wok
x|ks|taxi|taxi
y|like German ü|ny|new
z|s (loanwords)|zebra|zebra
æ|a as in "cat"|ærlig|honest
ø|like German ö|øl|beer
å|aw as in "law"|år|year`,
  },
  pt: {
    name: 'Portuguese',
    intro: 'Portuguese has 26 letters plus ç and vowels with accents. The tilde (ã, õ) makes a vowel nasal, as if you speak through your nose.',
    structure: 'ã / õ = nasal | ç = s | lh = ly | nh = ny | j = zh | s at the end = sh',
    tip: 'In European Portuguese unstressed vowels are often very short or almost silent.',
    special: ['ã', 'ç', 'j', 'x'],
    rows: `a|a as in "father"|água|water
ã|nasal a|irmã|sister
b|b|bola|ball
c|k, or s before e, i|casa|house
ç|s|coração|heart
d|d|dia|day
e|eh, or almost silent at the end|escola|school
f|f|flor|flower
g|g, or zh before e, i|gato|cat
h|silent|hoje|today
i|ee|ilha|island
j|zh as in "measure"|janela|window
k|k|kiwi|kiwi
l|l|lua|moon
m|m (nasal at the end)|mãe|mother
n|n|noite|night
o|o, or oo at the end|olho|eye
p|p|pão|bread
q|k (qu)|queijo|cheese
r|tapped r, throaty at the start|rua|street
s|s, z between vowels, sh at the end|sol|sun
t|t|tempo|time
u|oo|uva|grape
v|v|vinho|wine
w|w|web|web
x|sh (often)|xícara|cup
y|ee|yoga|yoga
z|z|zero|zero`,
  },
  ru: {
    name: 'Russian',
    intro: 'Russian uses the Cyrillic alphabet with 33 letters. Some look like Latin letters but sound different (Р = r, Н = n, В = v, С = s). Once you know them, Russian is read almost as it is written.',
    structure: 'Look-alikes: В = v · Н = n · Р = r · С = s · У = oo · Х = kh | ъ ь have no sound of their own',
    tip: 'Unstressed о sounds like a: молоко (milk) is said "ma-la-KO".',
    special: ['в', 'р', 'ы', 'х'],
    rows: `а|a as in "father"|арбуз|watermelon
б|b|банк|bank
в|v|вода|water
г|g as in "go"|город|city
д|d|дом|house
е|ye as in "yes"|еда|food
ё|yo as in "yogurt"|ёлка|fir tree
ж|zh as in "measure"|жук|beetle
з|z|зима|winter
и|ee|игра|game
й|short y as in "boy"|йогурт|yogurt
к|k|кот|cat
л|l|лампа|lamp
м|m|мама|mum
н|n|нос|nose
о|o (stressed), a (unstressed)|окно|window
п|p|папа|dad
р|rolled r|рыба|fish
с|s|сок|juice
т|t|торт|cake
у|oo|утро|morning
ф|f|фото|photo
х|kh as in Scottish "loch"|хлеб|bread
ц|ts|цирк|circus
ч|ch as in "chair"|чай|tea
ш|sh|школа|school
щ|soft, long shch|щука|pike
ъ|hard sign (no sound)|подъезд|entrance
ы|deep "i", tongue pulled back|сыр|cheese
ь|soft sign: softens the letter before|соль|salt
э|e as in "bed"|это|this
ю|yu as in "you"|юг|south
я|ya as in "yard"|яблоко|apple`,
  },
  pl: {
    name: 'Polish',
    intro: 'Polish has 32 letters. The extra ones (ą, ć, ę, ł, ń, ó, ś, ź, ż) have their own sounds. Polish is read the way it is written, and the stress is almost always on the second-to-last syllable.',
    structure: 'ł = w | w = v | ą ę = nasal | c = ts | ó = u | sz = sh · cz = ch · rz = ż',
    tip: 'Letter pairs: sz (sh), cz (ch), rz (zh), ch (kh) and dz, dż, dź count as one sound.',
    special: ['ł', 'w', 'c', 'ą'],
    rows: `a|a as in "father"|auto|car
ą|nasal "on"|są|(they) are
b|b|brat|brother
c|ts|córka|daughter
ć|soft ch|ćma|moth
d|d|dom|house
e|e as in "bed"|ekran|screen
ę|nasal "en"|ręka|hand
f|f|foka|seal
g|g as in "go"|góra|mountain
h|h, like a soft kh|herbata|tea
i|ee|igła|needle
j|y as in "yes"|jabłko|apple
k|k|kot|cat
l|l|lato|summer
ł|w as in "water"|łódź|boat
m|m|mama|mum
n|n|noc|night
ń|ny as in "canyon"|koń|horse
o|o|okno|window
ó|oo (same as u)|ogród|garden
p|p|pies|dog
r|rolled r|ryba|fish
s|s|sok|juice
ś|soft sh|śnieg|snow
t|t|tata|dad
u|oo|ucho|ear
w|v|woda|water
y|deep "i" as in "bit"|my|we
z|z|zupa|soup
ź|soft zh|źle|badly
ż|zh as in "measure"|żaba|frog`,
  },
  sh: {
    name: 'Croatian',
    intro: 'Croatian has 30 letters, one for every sound. Read every letter as written – there are no silent letters.',
    structure: 'c = ts | č / ć = hard / soft ch | dž / đ = hard / soft j | lj = ly | nj = ny | š = sh | ž = zh',
    tip: 'dž, lj and nj are single letters: konj (horse) has 3 letters: k-o-nj.',
    special: ['c', 'č', 'ć', 'š'],
    rows: `a|a as in "father"|auto|car
b|b|brat|brother
c|ts|cvijet|flower
č|hard ch as in "church"|čaj|tea
ć|soft ch|kuća|house
d|d|dan|day
dž|hard j as in "jungle"|džep|pocket
đ|soft j|đak|pupil
e|e as in "bed"|evo|here is
f|f|film|film
g|g as in "go"|grad|city
h|kh as in "loch"|hvala|thanks
i|ee|ime|name
j|y as in "yes"|jabuka|apple
k|k|kava|coffee
l|l|lipa|linden tree
lj|ly as in "million"|ljubav|love
m|m|more|sea
n|n|noć|night
nj|ny as in "canyon"|konj|horse
o|o|oko|eye
p|p|pas|dog
r|rolled r|riba|fish
s|s|sir|cheese
š|sh|škola|school
t|t|tata|dad
u|oo|uho|ear
v|v|voda|water
z|z|zima|winter
ž|zh as in "measure"|žena|woman`,
  },
  id: {
    name: 'Indonesian',
    intro: 'Indonesian uses the Latin alphabet with 26 letters and is read exactly as it is written. Two letter pairs, ng and ny, count as single sounds. There are no accents and no silent letters.',
    structure: 'c = ch | j = j as in “jam” | e = “uh” or “e” | ng = as in “sing” | ny = ny as in “canyon” | r = rolled',
    tip: 'Letters like f, q, v, x and z appear mostly in loanwords: foto, visa, zaman.',
    special: ['c', 'e', 'ng', 'ny'],
    rows: `a|a as in "father"|apa|what
b|b|baik|good
c|ch as in "chat"|cari|to look for
d|d|dua|two
e|"uh" or "e" as in "bed"|enam|six
f|f (in loanwords)|foto|photo
g|g as in "go"|gula|sugar
h|h (soft at the end)|hari|day
i|ee|ikan|fish
j|j as in "jam"|jalan|street
k|k (at the end: a short stop)|kopi|coffee
l|l|lima|five
m|m|makan|to eat
n|n|nasi|rice
o|o as in "more"|orang|person
p|p (no puff of air)|pantai|beach
q|k (only in names)|Qatar|Qatar
r|rolled r|rumah|house
s|s|satu|one
t|t (soft)|tiga|three
u|oo|uang|money
v|f (mostly)|visa|visa
w|w|warung|small local eatery
x|ks (rare)|xilofon|xylophone
y|y as in "yes"|saya|I
z|z|zaman|era
ng|ng as in "sing"|ngopi|to have a coffee
ny|ny as in "canyon"|nyaman|comfortable`,
  },
  ga: {
    name: 'Irish',
    intro: 'The traditional Irish alphabet has 18 letters (no j, k, q, v, w, x, y, z except in loanwords). A long-mark called the fada (á, é, í, ó, ú) makes a vowel long.',
    structure: 'á é í ó ú = long vowels | s before e, i = sh | bh / mh = v or w | c = always k',
    tip: 'Consonants are "broad" next to a, o, u and "slender" (softer) next to e, i – that changes how they sound.',
    special: ['á', 'c', 'é', 'í'],
    rows: `a|a as in "cat"|arán|bread
á|aw as in "law"|lá|day
b|b|bó|cow
c|k (always hard)|cat|cat
d|d (softer before e, i)|doras|door
e|e as in "bed"|eala|swan
é|ay as in "day"|mé|me
f|f|fear|man
g|g as in "go"|gort|field
h|h (mostly after other letters)|hata|hat
i|i as in "bit"|im|butter
í|ee|sí|she
l|l|leabhar|book
m|m|madra|dog
n|n|nead|nest
o|o as in "hot"|oíche|night
ó|o as in "go"|ól|drink
p|p|póg|kiss
r|r|rón|seal
s|s, or sh before e, i|salann|salt
t|t|teach|house
u|u as in "put"|uisce|water
ú|oo|cú|hound`,
  },
};

function parseRows(rows: string): AlphabetLetter[] {
  return rows.split('\n').map((line) => {
    const [letter, sound, example, meaning] = line.split('|');
    return { letter, sound, example, meaning: meaning || undefined };
  });
}

/** "dž" → "Dž dž", "a" → "A a". */
export function letterPair(letter: string) {
  return `${letter[0].toLocaleUpperCase()}${letter.slice(1)} ${letter}`;
}

function alphabetLesson(courseId: string, spec: AlphabetSpec): Lesson & { alphabet: AlphabetLetter[] } {
  const letters = parseRows(spec.rows);
  return {
    id: `${courseId}-start0`,
    title: `The ${spec.name} alphabet`,
    rule: spec.intro,
    structure: spec.structure,
    examples: [],
    tip: spec.tip,
    alphabet: letters,
    // Reading only: learners look and listen, then continue to the next lesson.
    ex: [],
  };
}

export const alphabetLessons: Readonly<Record<string, Lesson>> = Object.fromEntries(
  Object.entries(specs).map(([courseId, spec]) => [courseId, alphabetLesson(courseId, spec)]),
);
