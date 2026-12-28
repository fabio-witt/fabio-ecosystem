import type { CefrLevel, Lesson } from '../catalog';

import { make, type Spec } from './endangered-europe';

// Holiday lessons set where the language lives: Romansh in St. Moritz, Spanish
// in Seville, Japanese in Kyoto … Each lesson teaches the words and sentences
// you need on such a trip, with the local food, places and customs, so the
// vocabulary comes with its culture. Examples in non-Latin scripts carry a
// transliteration. Ids `${course}-trip1` … must exist in private.learn_entries
// (*_culture_trips.sql).

const trips: Record<string, Spec[]> = {
  rm: [
    ['rm-trip1', 'Vacanzas a San Murezzan',
      'A winter holiday in St. Moritz (San Murezzan) in the Engadin, where Romansh is spoken in everyday life. You arrive by the Rhaetian Railway, go skiing and walk on the frozen lake.',
      'Nus essan en vacanzas a San Murezzan. | il lai · la muntogna · la naiv · ir cun skis',
      [['Nus essan en vacanzas a San Murezzan.', 'We are on holiday in St. Moritz.'], ['Il tren va da Cuira a San Murezzan.', 'The train goes from Chur to St. Moritz.'], ['Damaun giain nus cun skis.', 'Tomorrow we go skiing.'], ['Il lai è glatschà.', 'The lake is frozen.']],
      'Place names have Romansh forms: San Murezzan (St. Moritz), Cuira (Chur), Engiadina (Engadin).',
      [['“San Murezzan” is …', ['St. Moritz', 'Chur', 'the Engadin']], ['“la naiv” means …', ['the snow', 'the lake', 'the mountain']], ['Tomorrow we go skiing:', ['Damaun giain nus cun skis.', 'Damaun essan nus skis.', 'Nus avain skis damaun.']]],
      [['il lai', 'the lake'], ['la muntogna', 'the mountain'], ['la naiv', 'the snow'], ['il tren', 'the train']]],
    ['rm-trip2', 'En l’Engiadina: food and traditions',
      'In the Engadin you eat capuns (chard parcels), pizokel and the famous Engadiner nut cake (tuorta da nusch). On 1 March children ring bells for Chalandamarz to chase away the winter.',
      'capuns · pizokel · la tuorta da nusch | Chalandamarz (1 March)',
      [['Ils capuns ma plaschan fitg.', 'I really like capuns.'], ['La tuorta da nusch è fitg buna.', 'The nut cake is very good.'], ['Il prim da mars è Chalandamarz.', 'The first of March is Chalandamarz.'], ['Ils uffants sunan las zampuognas.', 'The children ring the cowbells.']],
      '“Chalandamarz” comes from the Latin “calendae Martii” – the first day of March.',
      [['Chalandamarz is on …', ['1 March', '1 May', 'Christmas']], ['“la tuorta da nusch” is …', ['the nut cake', 'the cheese', 'the soup']], ['“ma plaschan” means …', ['I like (them)', 'I am hungry', 'I cook']]],
      [['capuns', 'chard parcels'], ['la tuorta da nusch', 'nut cake'], ['ils uffants', 'the children'], ['Chalandamarz', 'spring festival']]],
  ],
  de: [
    ['de-trip1', 'Urlaub an der Ostsee',
      'A summer week on the island of Rügen on the Baltic Sea: you rent a beach chair (Strandkorb), eat a fish roll (Fischbrötchen) and walk to the chalk cliffs.',
      'Wir machen Urlaub an der Ostsee. | der Strandkorb · das Fischbrötchen · die Kreidefelsen',
      [['Wir machen Urlaub auf Rügen.', 'We are on holiday on Rügen.'], ['Kann ich einen Strandkorb mieten?', 'Can I rent a beach chair?'], ['Ein Fischbrötchen, bitte!', 'A fish roll, please!'], ['Morgen wandern wir zu den Kreidefelsen.', 'Tomorrow we hike to the chalk cliffs.']],
      'A Strandkorb is a roofed wicker beach chair – a classic of the German coast.',
      [['“der Strandkorb” is …', ['a roofed beach chair', 'a beach bag', 'a boat']], ['Can I rent …? → Kann ich … ___?', ['mieten', 'kaufen', 'essen']], ['“die Kreidefelsen” are …', ['the chalk cliffs', 'the sand dunes', 'the lighthouses']]],
      [['der Strand', 'the beach'], ['das Meer', 'the sea'], ['der Strandkorb', 'beach chair'], ['das Fischbrötchen', 'fish roll']]],
  ],
  en: [
    ['en-trip1', 'A weekend in Edinburgh',
      'Edinburgh in August: the Festival Fringe fills the streets with theatre and comedy. You walk up the Royal Mile to the castle, hear bagpipes and try haggis.',
      'the Royal Mile · the castle · the Fringe · bagpipes · haggis | We’re staying for the weekend.',
      [['We’re staying near the Royal Mile.', 'Wir wohnen in der Nähe der Royal Mile.'], ['How much is a ticket for the castle?', 'Wie viel kostet ein Ticket für die Burg?'], ['Have you ever tried haggis?', 'Hast du schon mal Haggis probiert?'], ['The Fringe is the biggest arts festival in the world.', 'Das Fringe ist das größte Kulturfestival der Welt.']],
      'In Scotland you may hear “wee” for small: a wee dram, a wee bit.',
      [['“bagpipes” are …', ['a musical instrument', 'a kind of food', 'a castle']], ['Have you ever ___ haggis?', ['tried', 'try', 'trying']], ['The Fringe takes place in …', ['August', 'December', 'March']]],
      [['castle', 'Burg'], ['bagpipes', 'Dudelsack'], ['ticket', 'Eintrittskarte'], ['festival', 'Festival']]],
  ],
  es: [
    ['es-trip1', 'Vacaciones en Sevilla',
      'Spring in Seville: orange trees, tapas bars, flamenco in Triana and the Alcázar palace. In the evening everyone goes out late – dinner at ten is normal.',
      'Vamos de tapas. · ¿Dónde está el Alcázar? | la tapa · el flamenco · el naranjo',
      [['Esta noche vamos de tapas por Triana.', 'Tonight we go out for tapas in Triana.'], ['¿A qué hora abre el Alcázar?', 'What time does the Alcázar open?'], ['Me encanta el flamenco.', 'I love flamenco.'], ['En Sevilla se cena muy tarde.', 'In Seville people have dinner very late.']],
      '“Ir de tapas” means going from bar to bar, eating a small tapa at each one.',
      [['“ir de tapas” means …', ['going out for tapas', 'cooking tapas', 'paying the bill']], ['What time does it open? → ¿A qué hora ___?', ['abre', 'cierra', 'come']], ['Dinner in Seville is usually …', ['late', 'at five', 'at noon']]],
      [['la tapa', 'small dish'], ['el flamenco', 'flamenco'], ['abrir', 'to open'], ['cenar', 'to have dinner']]],
  ],
  fr: [
    ['fr-trip1', 'Vacances en Provence',
      'July in Provence: lavender fields, a morning market, a game of pétanque under the plane trees and dinner on the terrace with ratatouille.',
      'On va au marché. · Une partie de pétanque ? | la lavande · le marché · la terrasse',
      [['Le samedi, on va au marché d’Apt.', 'On Saturday we go to the market in Apt.'], ['Les champs de lavande sont magnifiques.', 'The lavender fields are magnificent.'], ['Tu veux faire une partie de pétanque ?', 'Do you want to play a game of pétanque?'], ['On mange sur la terrasse ce soir ?', 'Shall we eat on the terrace tonight?']],
      '“On” is very common in spoken French and often means “we”.',
      [['“la lavande” is …', ['lavender', 'the market', 'the beach']], ['“on va” here means …', ['we go', 'they went', 'you will go']], ['pétanque is …', ['a ball game', 'a cheese', 'a dance']]],
      [['le marché', 'the market'], ['la lavande', 'lavender'], ['la terrasse', 'terrace'], ['une partie', 'a game']]],
  ],
  it: [
    ['it-trip1', 'Vacanze in Toscana',
      'A week in Tuscany: a day in Florence, a cycling tour through the hills of Chianti, gelato in Siena’s Piazza del Campo and pasta at an agriturismo.',
      'Siamo in vacanza in Toscana. | le colline · l’agriturismo · il gelato',
      [['Domani andiamo a Firenze in treno.', 'Tomorrow we go to Florence by train.'], ['Dormiamo in un agriturismo tra le colline.', 'We are sleeping at a farm stay in the hills.'], ['Un gelato al pistacchio, per favore.', 'A pistachio ice cream, please.'], ['La piazza di Siena è bellissima.', 'The square in Siena is very beautiful.']],
      'An agriturismo is a farm that rents rooms and cooks with its own produce.',
      [['“le colline” are …', ['the hills', 'the beaches', 'the churches']], ['We sleep → ___', ['dormiamo', 'dormo', 'dormono']], ['An agriturismo is …', ['a farm stay', 'a museum', 'a train']]],
      [['la collina', 'hill'], ['il gelato', 'ice cream'], ['la piazza', 'square'], ['il treno', 'train']]],
  ],
  pt: [
    ['pt-trip1', 'Férias em Lisboa',
      'Lisbon: the yellow tram 28 rattles up to the castle, viewpoints (miradouros) look over the river Tagus, and in the evening you hear fado in Alfama.',
      'Vamos apanhar o elétrico 28. | o miradouro · o pastel de nata · o fado',
      [['Vamos apanhar o elétrico 28.', 'Let’s take tram 28.'], ['A vista do miradouro é linda.', 'The view from the viewpoint is lovely.'], ['Um pastel de nata e um café, por favor.', 'A custard tart and a coffee, please.'], ['À noite ouvimos fado em Alfama.', 'In the evening we listen to fado in Alfama.']],
      'In Portugal a short black coffee is “uma bica” in Lisbon and “um cimbalino” in Porto.',
      [['“o elétrico” is …', ['the tram', 'the bus', 'the ferry']], ['“o miradouro” is …', ['a viewpoint', 'a bakery', 'a castle']], ['fado is …', ['a style of song', 'a dish', 'a district']]],
      [['o elétrico', 'tram'], ['o miradouro', 'viewpoint'], ['o pastel de nata', 'custard tart'], ['a vista', 'view']]],
  ],
  ru: [
    ['ru-trip1', 'Белые ночи в Петербурге',
      'St Petersburg in June: during the White Nights it never gets dark. You visit the Hermitage, walk along the Neva and watch the bridges open at night.',
      'Эрмитаж · Нева · белые ночи · разводные мосты',
      [['Мы идём в Эрмитаж.', 'My idyom v Ermitazh. – We are going to the Hermitage.'], ['Ночью мосты разводят.', 'Noch’yu mosty razvodyat. – At night the bridges are raised.'], ['В июне ночи белые.', 'V iyune nochi belye. – In June the nights are white.'], ['Давай погуляем по Невскому!', 'Davay pogulyaem po Nevskomu! – Let’s walk along Nevsky Prospect!']],
      'Nevsky Prospect is the main street – locals just say “Невский”.',
      [['“белые ночи” are …', ['the White Nights', 'cold nights', 'long winters']], ['“мост” means …', ['bridge', 'river', 'museum']], ['“Давай погуляем!” means …', ['Let’s go for a walk!', 'Let’s eat!', 'Let’s go home!']]],
      [['мост', 'bridge'], ['река', 'river'], ['ночь', 'night'], ['музей', 'museum']]],
  ],
  pl: [
    ['pl-trip1', 'Wakacje w Zakopanem',
      'A holiday in Zakopane at the foot of the Tatra Mountains: hiking to Morskie Oko, smoked sheep’s cheese (oscypek) at the market and a mountain hut for dinner.',
      'Jedziemy w Tatry. | szlak · schronisko · oscypek · góry',
      [['Jutro idziemy nad Morskie Oko.', 'Tomorrow we hike to Morskie Oko.'], ['Kupię oscypek na targu.', 'I’ll buy an oscypek at the market.'], ['Nocujemy w schronisku.', 'We are staying overnight in a mountain hut.'], ['W górach jest dziś zimno.', 'It is cold in the mountains today.']],
      'Zakopane is called the winter capital of Poland.',
      [['“schronisko” is …', ['a mountain hut', 'a castle', 'a church']], ['“oscypek” is …', ['a smoked cheese', 'a soup', 'a dance']], ['“góry” means …', ['mountains', 'lakes', 'forests']]],
      [['góry', 'mountains'], ['szlak', 'trail'], ['schronisko', 'mountain hut'], ['targ', 'market']]],
  ],
  nl: [
    ['nl-trip1', 'Een dagje Amsterdam',
      'A day in Amsterdam: a boat trip on the canals, a bike ride through the Vondelpark, the Rijksmuseum and a warm stroopwafel at the market.',
      'Zullen we een rondvaart maken? | de gracht · de fiets · de stroopwafel',
      [['Zullen we een rondvaart door de grachten maken?', 'Shall we take a boat tour through the canals?'], ['We huren een fiets voor de hele dag.', 'We are renting a bike for the whole day.'], ['Het Rijksmuseum is vandaag open tot vijf uur.', 'The Rijksmuseum is open until five today.'], ['Een verse stroopwafel, alsjeblieft.', 'A fresh syrup waffle, please.']],
      '“Gezellig” – cosy, nice, sociable – is the word you will hear most.',
      [['“de gracht” is …', ['the canal', 'the bridge', 'the bike']], ['Shall we …? → ___ we …?', ['Zullen', 'Willen', 'Moeten']], ['“huren” means …', ['to rent', 'to buy', 'to ride']]],
      [['de gracht', 'canal'], ['de fiets', 'bike'], ['huren', 'to rent'], ['de rondvaart', 'boat tour']]],
  ],
  sv: [
    ['sv-trip1', 'Midsommar i skärgården',
      'Midsummer in the Stockholm archipelago: you take the boat to an island, dance around the maypole, eat herring and new potatoes, and the sun hardly sets.',
      'Glad midsommar! | skärgården · båten · midsommarstången · sill och färskpotatis',
      [['Vi tar båten ut i skärgården.', 'We take the boat out to the archipelago.'], ['Alla dansar runt midsommarstången.', 'Everyone dances around the maypole.'], ['Vi äter sill och färskpotatis.', 'We eat herring and new potatoes.'], ['Glad midsommar!', 'Happy Midsummer!']],
      'Midsommarafton (Midsummer Eve) is on the Friday between 19 and 25 June.',
      [['“skärgården” is …', ['the archipelago', 'the forest', 'the old town']], ['Happy Midsummer!', ['Glad midsommar!', 'God jul allihop!', 'Gott nytt år!']], ['“sill” is …', ['herring', 'salmon', 'cheese']]],
      [['båten', 'the boat'], ['ön', 'the island'], ['sill', 'herring'], ['dansa', 'to dance']]],
  ],
  no: [
    ['no-trip1', 'Fjordferie på Vestlandet',
      'A holiday in Western Norway: the ferry across the fjord, the view from Geiranger, a weekend in a cabin (hytte) and waffles with brown cheese.',
      'Vi tar ferja over fjorden. | fjorden · hytta · brunost · fossen',
      [['Vi tar ferja over fjorden.', 'We take the ferry across the fjord.'], ['Vi bor på hytta hele uka.', 'We are staying at the cabin all week.'], ['Se på fossen der borte!', 'Look at the waterfall over there!'], ['Vafler med brunost er best.', 'Waffles with brown cheese are the best.']],
      'Many Norwegians spend weekends at their hytte – often without running water, but with a view.',
      [['“hytta” is …', ['the cabin', 'the ferry', 'the fjord']], ['“fossen” is …', ['the waterfall', 'the mountain', 'the lake']], ['“brunost” is …', ['brown cheese', 'bread', 'salmon']]],
      [['fjorden', 'the fjord'], ['ferja', 'the ferry'], ['hytta', 'the cabin'], ['fossen', 'the waterfall']]],
  ],
  tr: [
    ['tr-trip1', 'Kapadokya’da tatil',
      'Cappadocia: at sunrise hundreds of hot-air balloons rise over the fairy chimneys. You stay in a cave hotel and drink tea with the family who runs it.',
      'Balona binmek istiyorum. | peribacaları · mağara otel · gün doğumu',
      [['Sabah balona bineceğiz.', 'In the morning we will go up in a balloon.'], ['Mağara otelde kalıyoruz.', 'We are staying in a cave hotel.'], ['Gün doğumu çok güzel.', 'The sunrise is very beautiful.'], ['Bir çay daha alır mısınız?', 'Would you like another tea?']],
      'Tea (çay) is served in small tulip-shaped glasses – offering one is a sign of hospitality.',
      [['“gün doğumu” means …', ['sunrise', 'sunset', 'midday']], ['“peribacaları” are …', ['fairy chimneys', 'balloons', 'caves']], ['“Bir çay daha?” means …', ['Another tea?', 'One tea only?', 'Where is the tea?']]],
      [['balon', 'balloon'], ['mağara', 'cave'], ['gün doğumu', 'sunrise'], ['çay', 'tea']]],
  ],
  el: [
    ['el-trip1', 'Διακοπές στη Σαντορίνη',
      'Santorini: white houses above the blue sea, a swim at the black beach, sunset in Oia and grilled octopus at a taverna by the harbour.',
      'το ηλιοβασίλεμα · η παραλία · η ταβέρνα · το χταπόδι',
      [['Πάμε στην Οία για το ηλιοβασίλεμα.', 'Páme stin Oía gia to iliovasílema. – Let’s go to Oia for the sunset.'], ['Η παραλία έχει μαύρη άμμο.', 'I paralía échei mávri ámmo. – The beach has black sand.'], ['Ένα χταπόδι στα κάρβουνα, παρακαλώ.', 'Éna chtapódi sta kárvouna, parakaló. – A grilled octopus, please.'], ['Η θάλασσα είναι πολύ ζεστή.', 'I thálassa íne polý zestí. – The sea is very warm.']],
      'Greeks often eat late and share plates (mezedes) in the middle of the table.',
      [['“το ηλιοβασίλεμα” means …', ['the sunset', 'the sunrise', 'the harbour']], ['“η παραλία” is …', ['the beach', 'the island', 'the church']], ['“η θάλασσα” is …', ['the sea', 'the sand', 'the sky']]],
      [['η θάλασσα', 'the sea'], ['η παραλία', 'the beach'], ['το νησί', 'the island'], ['η ταβέρνα', 'the taverna']]],
  ],
  ja: [
    ['ja-trip1', 'きょうと りょこう – A trip to Kyoto',
      'Kyoto: thousands of red gates at Fushimi Inari, a temple garden, matcha tea and a night in a ryokan (traditional inn) with a hot bath.',
      'じんじゃ · おてら · まっちゃ · りょかん',
      [['きょうと に いきます。', 'Kyōto ni ikimasu. – I am going to Kyoto.'], ['じんじゃ で しゃしん を とりました。', 'Jinja de shashin o torimashita. – I took photos at the shrine.'], ['まっちゃ を のみたい です。', 'Matcha o nomitai desu. – I want to drink matcha.'], ['こんばん は りょかん に とまります。', 'Konban wa ryokan ni tomarimasu. – Tonight I stay at a ryokan.']],
      'Shrines (じんじゃ) are Shinto, temples (おてら) are Buddhist – Kyoto has many of both.',
      [['“じんじゃ” is …', ['a shrine', 'a hotel', 'a station']], ['“りょかん” is …', ['a traditional inn', 'a Buddhist temple', 'a small garden']], ['I want to drink matcha → まっちゃ を ___', ['のみたい です', 'のみました', 'のみます か']]],
      [['じんじゃ', 'shrine'], ['おてら', 'temple'], ['りょかん', 'traditional inn'], ['しゃしん', 'photo']]],
  ],
  zh: [
    ['zh-trip1', '去北京旅游 – A trip to Beijing',
      'Beijing: a walk on the Great Wall, the Forbidden City, a ride through the old hutong lanes and Peking duck for dinner.',
      '长城 · 故宫 · 胡同 · 烤鸭',
      [['明天我们去爬长城。', 'Míngtiān wǒmen qù pá Chángchéng. – Tomorrow we go and climb the Great Wall.'], ['故宫几点开门？', 'Gùgōng jǐ diǎn kāimén? – What time does the Forbidden City open?'], ['我们坐三轮车逛胡同。', 'Wǒmen zuò sānlúnchē guàng hútòng. – We tour the hutongs by pedicab.'], ['北京烤鸭非常好吃！', 'Běijīng kǎoyā fēicháng hǎochī! – Peking duck is delicious!']],
      'People say 不到长城非好汉 – “you are not a hero until you have climbed the Great Wall”.',
      [['“长城” is …', ['the Great Wall', 'the Forbidden City', 'a lane']], ['“几点开门？” asks …', ['what time it opens', 'how much it costs', 'where it is']], ['“烤鸭” is …', ['roast duck', 'noodles', 'tea']]],
      [['长城', 'Great Wall'], ['故宫', 'Forbidden City'], ['胡同', 'old lane'], ['烤鸭', 'roast duck']]],
  ],
  ar: [
    ['ar-trip1', 'رحلة إلى القاهرة – A trip to Cairo',
      'Cairo: the pyramids of Giza at sunrise, a felucca on the Nile, mint tea and bargaining in the Khan el-Khalili bazaar.',
      'الأهرامات · النيل · السوق · الشاي بالنعناع',
      [['سنزور الأهرامات غداً.', 'sa-nazūru l-ahrāmāt ghadan. – Tomorrow we will visit the pyramids.'], ['نركب فلوكة على النيل.', 'narkabu filūka ʿalā n-nīl. – We ride a felucca on the Nile.'], ['بكم هذا؟', 'bi-kam hādhā? – How much is this?'], ['كوب شاي بالنعناع، من فضلك.', 'kūb shāy bi-n-naʿnāʿ, min faḍlik. – A glass of mint tea, please.']],
      'Bargaining in the bazaar is normal – start at half the price and smile.',
      [['“الأهرامات” are …', ['the pyramids', 'the bazaar', 'the river']], ['“بكم هذا؟” means …', ['How much is this?', 'Where is this?', 'What is this?']], ['“النيل” is …', ['the Nile', 'the desert', 'the sea']]],
      [['الأهرامات', 'the pyramids'], ['النيل', 'the Nile'], ['السوق', 'the market'], ['الشاي', 'the tea']]],
  ],
  id: [
    ['id-trip1', 'Liburan di Bali',
      'Bali: rice terraces in Ubud, a temple ceremony with offerings, surfing at Kuta and nasi goreng at a warung (small local restaurant).',
      'sawah · pura · pantai · warung',
      [['Kami menginap di Ubud dekat sawah.', 'We are staying in Ubud near the rice fields.'], ['Besok kami ke pura untuk upacara.', 'Tomorrow we go to the temple for a ceremony.'], ['Ayo ke pantai sore ini!', 'Let’s go to the beach this afternoon!'], ['Saya pesan nasi goreng di warung.', 'I order fried rice at the warung.']],
      'Balinese temples ask visitors to wear a sarong – often you can borrow one at the entrance.',
      [['“sawah” is …', ['a rice field', 'a beach', 'a temple']], ['“pura” is …', ['a temple', 'a market', 'a hotel']], ['“Ayo ke pantai!” means …', ['Let’s go to the beach!', 'The beach is far!', 'Where is the beach?']]],
      [['pantai', 'beach'], ['pura', 'temple'], ['sawah', 'rice field'], ['warung', 'small restaurant']]],
  ],
  sh: [
    ['sh-trip1', 'Ljeto u Dubrovniku',
      'Summer in Dubrovnik: a walk on the city walls, a ferry to the island of Lokrum, a swim in the clear Adriatic and grilled fish in the old town.',
      'Idemo na more! | zidine · trajekt · otok · riba na žaru',
      [['Ujutro šećemo po zidinama.', 'In the morning we walk on the city walls.'], ['Trajekt za Lokrum kreće u deset.', 'The ferry to Lokrum leaves at ten.'], ['More je čisto i toplo.', 'The sea is clean and warm.'], ['Za večeru jedemo ribu na žaru.', 'For dinner we eat grilled fish.']],
      '“Idemo na more!” – Let’s go to the seaside! – is the summer motto of half the country.',
      [['“otok” is …', ['an island', 'a ferry', 'a wall']], ['“trajekt” is …', ['a ferry', 'a beach', 'a train']], ['“riba na žaru” is …', ['grilled fish', 'fish soup', 'fried bread']]],
      [['more', 'sea'], ['otok', 'island'], ['trajekt', 'ferry'], ['zidine', 'city walls']]],
  ],
  sk: [
    ['sk-trip1', 'Výlet do Vysokých Tatier',
      'The High Tatras: a hike to a mountain lake, a night in a chalet (chata) and bryndzové halušky – potato dumplings with sheep’s cheese.',
      'Ideme do Tatier. | túra · chata · pleso · bryndzové halušky',
      [['Zajtra ideme na túru k Štrbskému plesu.', 'Tomorrow we go hiking to Štrbské pleso.'], ['Spíme na chate.', 'We sleep in a mountain chalet.'], ['Na obed si dám bryndzové halušky.', 'For lunch I’ll have bryndzové halušky.'], ['Výhľad je nádherný!', 'The view is wonderful!']],
      'A “pleso” is a mountain lake – the Tatras have more than a hundred of them.',
      [['“pleso” is …', ['a mountain lake', 'a wooden hut', 'a rocky peak']], ['“túra” is …', ['a hike', 'a train', 'a dish']], ['“Výhľad je nádherný!” means …', ['The view is wonderful!', 'The weather is bad!', 'The food is good!']]],
      [['túra', 'hike'], ['chata', 'chalet'], ['pleso', 'mountain lake'], ['výhľad', 'view']]],
  ],
  ca: [
    ['ca-trip1', 'Vacances a la Costa Brava',
      'The Costa Brava: little coves (cales), the coastal path (camí de ronda), pa amb tomàquet for breakfast and the sardana danced in the square.',
      'Anem a la platja! | la cala · el camí de ronda · pa amb tomàquet · la sardana',
      [['Avui anem a una cala petita.', 'Today we are going to a small cove.'], ['Caminem pel camí de ronda.', 'We walk along the coastal path.'], ['Per esmorzar, pa amb tomàquet.', 'For breakfast, bread with tomato.'], ['A la plaça ballen sardanes.', 'In the square they dance sardanes.']],
      'The sardana is danced in a closed circle, hands joined – anyone may join.',
      [['“la cala” is …', ['a small cove', 'a castle', 'a market']], ['“pa amb tomàquet” is …', ['bread with tomato', 'tomato soup', 'a salad']], ['The sardana is …', ['a circle dance', 'a fishing boat', 'an almond cake']]],
      [['la platja', 'beach'], ['la cala', 'cove'], ['esmorzar', 'breakfast'], ['ballar', 'to dance']]],
  ],
};

type Unit = { title: string; level: CefrLevel; lessons: Lesson[] };

/** One “holiday” unit per course that has trip lessons, at A2 (A1 in courses without A2). */
export function cultureUnits(courseId: string, level: CefrLevel = 'A2'): Unit[] {
  const list = trips[courseId];
  return list?.length ? [{ title: 'Holiday and culture', level, lessons: list.map(make) }] : [];
}

/** All trip lesson ids, for the server registration. */
export const cultureTripIds = Object.entries(trips).flatMap(([course, list]) => list.map((spec) => [spec[0], course] as const));
