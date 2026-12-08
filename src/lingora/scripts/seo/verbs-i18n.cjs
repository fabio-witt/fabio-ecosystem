/**
 * Texts for the German verb pages in Russian (/verbs/ru/german/**) and German
 * (/verbs/de/german/**), see build-verb-pages.cjs: tense explanations, labels
 * and the Russian meaning of each of the 200 verbs.
 */
const TENSES = {
  ru: {
    'Präsens': 'настоящее время', 'Perfekt': 'прошедшее время в разговоре', 'Präteritum': 'прошедшее время в письменной речи',
    'Plusquamperfekt': 'предпрошедшее: что случилось раньше другого события', 'Futur I': 'будущее время', 'Futur II': 'будет сделано к какому-то моменту',
    'Konjunktiv II': 'сослагательное наклонение: желания, вежливые просьбы', 'Konjunktiv II mit würde': 'сослагательное с würde – как русское «бы»',
    'Konjunktiv II Vergangenheit': '«сделал бы» – нереальное прошлое', 'Konjunktiv I': 'косвенная речь (новости, официальный стиль)', 'Imperativ': 'повелительное наклонение',
  },
  de: {
    'Präsens': 'Gegenwart', 'Perfekt': 'Vergangenheit, vor allem gesprochen', 'Präteritum': 'Vergangenheit, vor allem geschrieben',
    'Plusquamperfekt': 'Vorvergangenheit', 'Futur I': 'Zukunft, Vermutung', 'Futur II': 'vollendete Zukunft',
    'Konjunktiv II': 'Wünsche, höfliche Bitten, Irreales', 'Konjunktiv II mit würde': 'Umschreibung mit würde',
    'Konjunktiv II Vergangenheit': 'Irreales in der Vergangenheit', 'Konjunktiv I': 'indirekte Rede', 'Imperativ': 'Aufforderungen',
  },
};
const EXTRA = {
  ru: { 'Partizip I': 'Причастие I', 'Partizip II': 'Причастие II', 'Hilfsverb': 'Вспомогательный глагол в Perfekt' },
  de: { 'Partizip I': 'Partizip I', 'Partizip II': 'Partizip II', 'Hilfsverb': 'Hilfsverb im Perfekt' },
};

const RU_MEANING = {
  sein: 'быть', haben: 'иметь', werden: 'становиться; вспомогательный для будущего', können: 'мочь, уметь', müssen: 'быть должным, приходиться',
  sagen: 'сказать, говорить', machen: 'делать', geben: 'давать', kommen: 'приходить, приезжать', sollen: 'быть должным (по чужой воле)',
  wollen: 'хотеть', gehen: 'идти, ходить', wissen: 'знать (факты)', sehen: 'видеть', lassen: 'оставлять; позволять',
  stehen: 'стоять', finden: 'находить; считать', bleiben: 'оставаться', liegen: 'лежать', heißen: 'называться, зваться',
  denken: 'думать', nehmen: 'брать', tun: 'делать', dürfen: 'иметь разрешение, можно', glauben: 'верить, полагать',
  halten: 'держать; останавливаться', nennen: 'называть', mögen: 'любить, нравиться', zeigen: 'показывать', führen: 'вести, руководить',
  sprechen: 'говорить', bringen: 'приносить', leben: 'жить', fahren: 'ехать, водить', meinen: 'иметь в виду, считать',
  fragen: 'спрашивать', kennen: 'знать (людей, места)', gelten: 'считаться, быть действительным', stellen: 'ставить (вертикально)', spielen: 'играть',
  arbeiten: 'работать', brauchen: 'нуждаться', folgen: 'следовать', lernen: 'учить, учиться', bestehen: 'сдать (экзамен); состоять',
  verstehen: 'понимать', setzen: 'сажать, ставить', bekommen: 'получать', beginnen: 'начинать', erzählen: 'рассказывать',
  versuchen: 'пытаться, пробовать', schreiben: 'писать', laufen: 'бежать, идти пешком', erklären: 'объяснять', sitzen: 'сидеть',
  ziehen: 'тянуть; переезжать', scheinen: 'светить; казаться', fallen: 'падать', gehören: 'принадлежать', entstehen: 'возникать',
  erhalten: 'получать', treffen: 'встречать', suchen: 'искать', legen: 'класть', vorstellen: 'представлять (кого-то)',
  erreichen: 'достигать', tragen: 'нести; носить (одежду)', schaffen: 'справиться, успеть', lesen: 'читать', verlieren: 'терять, проигрывать',
  erkennen: 'узнавать, распознавать', entwickeln: 'развивать', reden: 'говорить, разговаривать', aussehen: 'выглядеть', erscheinen: 'появляться',
  bilden: 'образовывать', anfangen: 'начинать', erwarten: 'ожидать', wohnen: 'жить, проживать', warten: 'ждать',
  helfen: 'помогать', gewinnen: 'выигрывать', schließen: 'закрывать', fühlen: 'чувствовать', bieten: 'предлагать',
  interessieren: 'интересовать', 'sich erinnern': 'помнить, вспоминать', anbieten: 'предлагать', studieren: 'учиться в вузе, изучать', verbinden: 'соединять',
  ansehen: 'смотреть на', fehlen: 'отсутствовать, не хватать', bedeuten: 'значить', vergleichen: 'сравнивать', essen: 'есть',
  trinken: 'пить', schlafen: 'спать', kaufen: 'покупать', verkaufen: 'продавать', bezahlen: 'платить',
  kosten: 'стоить', öffnen: 'открывать', waschen: 'мыть, стирать', kochen: 'готовить, варить', putzen: 'убирать, чистить',
  tanzen: 'танцевать', singen: 'петь', schwimmen: 'плавать', reisen: 'путешествовать', fliegen: 'летать, лететь',
  wandern: 'ходить в походы', besuchen: 'посещать, навещать', einladen: 'приглашать', anrufen: 'звонить (по телефону)', aufstehen: 'вставать',
  einkaufen: 'делать покупки', ankommen: 'прибывать', mitkommen: 'идти вместе', zurückkommen: 'возвращаться', fernsehen: 'смотреть телевизор',
  aufmachen: 'открывать', zumachen: 'закрывать', ausgehen: 'выходить (развлекаться)', abfahren: 'отправляться, уезжать', umziehen: 'переезжать',
  vergessen: 'забывать', sterben: 'умирать', wachsen: 'расти', werfen: 'бросать', fangen: 'ловить',
  rufen: 'звать, кричать', schreien: 'кричать', lachen: 'смеяться', weinen: 'плакать', lieben: 'любить',
  hoffen: 'надеяться', wünschen: 'желать', danken: 'благодарить', antworten: 'отвечать', hören: 'слышать, слушать',
  schauen: 'смотреть', zählen: 'считать (числа)', rechnen: 'считать, вычислять', malen: 'рисовать красками', zeichnen: 'рисовать, чертить',
  bauen: 'строить', regnen: 'идти (о дожде)', schneien: 'идти (о снеге)', stimmen: 'быть верным', passen: 'подходить',
  gefallen: 'нравиться', schmecken: 'быть на вкус, нравиться (о еде)', bitten: 'просить', empfehlen: 'рекомендовать', beschreiben: 'описывать',
  benutzen: 'использовать', verbieten: 'запрещать', erlauben: 'разрешать', entscheiden: 'решать', wählen: 'выбирать; голосовать',
  ändern: 'изменять', wechseln: 'менять, обменивать', schicken: 'посылать', holen: 'приносить, забирать', drücken: 'нажимать',
  springen: 'прыгать', rennen: 'бежать, мчаться', steigen: 'подниматься', frieren: 'мёрзнуть', brennen: 'гореть',
  messen: 'измерять', reparieren: 'ремонтировать', telefonieren: 'разговаривать по телефону', fotografieren: 'фотографировать', diskutieren: 'обсуждать',
  passieren: 'случаться', probieren: 'пробовать', lügen: 'лгать', streiten: 'спорить, ссориться', leiden: 'страдать',
  schneiden: 'резать', greifen: 'хватать', beißen: 'кусать', riechen: 'пахнуть; нюхать', genießen: 'наслаждаться',
  verlassen: 'покидать', übersetzen: 'переводить', wiederholen: 'повторять', 'sich erholen': 'отдыхать, восстанавливаться', 'sich freuen': 'радоваться',
  'sich ärgern': 'злиться', 'sich beeilen': 'спешить', 'sich kümmern': 'заботиться', 'sich setzen': 'садиться', 'sich waschen': 'умываться, мыться',
  'sich fühlen': 'чувствовать себя', 'sich treffen': 'встречаться', 'sich vorstellen': 'представлять себе; представляться', 'sich interessieren': 'интересоваться', 'sich entschuldigen': 'извиняться',
};

module.exports = { TENSES, EXTRA, RU_MEANING };
