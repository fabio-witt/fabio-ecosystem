/**
 * Items for the free practice tools (/practice/**), see build-tools.cjs.
 * Each item: [sentence with ___, options (first is right), explanation].
 * The der/die/das trainer takes its nouns from the app's vocabulary
 * (src/features/vocabulary/de-nouns.ts) instead.
 */
const caseTrainer = [
  ['Ich sehe ___ Mann.', ['den', 'dem', 'der'], 'sehen + accusative; masculine accusative = den.'],
  ['Ich helfe ___ Frau.', ['der', 'die', 'den'], 'helfen takes the dative; feminine dative = der.'],
  ['Wir fahren mit ___ Bus.', ['dem', 'den', 'der'], 'mit always takes the dative; masculine dative = dem.'],
  ['Das Geschenk ist für ___ Vater.', ['den', 'dem', 'der'], 'für always takes the accusative.'],
  ['Ich gebe ___ Kind das Buch.', ['dem', 'das', 'den'], 'The receiver (wem?) is dative; neuter dative = dem.'],
  ['Er wohnt bei ___ Eltern.', ['seinen', 'seine', 'seiner'], 'bei + dative; dative plural adds -n: seinen Eltern.'],
  ['Ich lege das Handy auf ___ Tisch.', ['den', 'dem', 'der'], 'Movement (wohin?) with auf → accusative.'],
  ['Das Handy liegt auf ___ Tisch.', ['dem', 'den', 'der'], 'Location (wo?) with auf → dative.'],
  ['Wir gehen durch ___ Park.', ['den', 'dem', 'des'], 'durch always takes the accusative.'],
  ['Sie kommt aus ___ Schweiz.', ['der', 'die', 'den'], 'aus + dative; die Schweiz → aus der Schweiz.'],
  ['Kannst du ___ helfen?', ['mir', 'mich', 'ich'], 'helfen + dative: mir.'],
  ['Ruf ___ morgen an!', ['mich', 'mir', 'ich'], 'anrufen + accusative: mich.'],
  ['Ich danke ___ für die Hilfe.', ['dir', 'dich', 'du'], 'danken takes the dative: dir.'],
  ['Ich habe ___ Bruder angerufen.', ['meinen', 'meinem', 'mein'], 'anrufen + accusative; masculine: meinen.'],
  ['Das gehört ___ Lehrerin.', ['der', 'die', 'den'], 'gehören + dative; feminine dative: der.'],
  ['Ich gehe in ___ Kino.', ['das', 'dem', 'den'], 'Movement into → accusative: in das (ins) Kino.'],
  ['Ich bin in ___ Kino.', ['dem', 'das', 'den'], 'Location → dative: in dem (im) Kino.'],
  ['Wir warten seit ___ Stunde.', ['einer', 'eine', 'einen'], 'seit + dative; feminine: einer.'],
  ['Ohne ___ Jacke ist es kalt.', ['eine', 'einer', 'einen'], 'ohne + accusative; feminine accusative = eine.'],
  ['Ich schreibe ___ Freund eine Nachricht.', ['meinem', 'meinen', 'mein'], 'The receiver is dative: meinem Freund.'],
  ['Die Katze springt auf ___ Sofa.', ['das', 'dem', 'den'], 'Movement onto the sofa (wohin?) → accusative: auf das Sofa.'],
  ['Wir treffen uns nach ___ Arbeit.', ['der', 'die', 'den'], 'nach + dative; feminine dative = der.'],
  ['Hast du ___ Schlüssel gefunden?', ['den', 'dem', 'der'], 'finden + accusative; der Schlüssel → den.'],
  ['Das Bild hängt an ___ Wand.', ['der', 'die', 'den'], 'hängen (location) → dative; feminine: der.'],
  ['Ich hänge das Bild an ___ Wand.', ['die', 'der', 'den'], 'hängen (action, wohin?) → accusative; feminine: die.'],
];

const serEstar = [
  ['Mi hermana ___ médica.', ['es', 'está'], 'Profession → ser.'],
  ['Hoy ___ muy cansado.', ['estoy', 'soy'], 'A temporary state → estar.'],
  ['Madrid ___ en España.', ['está', 'es'], 'Location of a place or thing → estar.'],
  ['La fiesta ___ en mi casa.', ['es', 'está'], 'Where an event takes place → ser.'],
  ['___ las tres y media.', ['Son', 'Están'], 'Time → ser.'],
  ['Nosotros ___ de Argentina.', ['somos', 'estamos'], 'Origin → ser.'],
  ['La sopa ___ fría.', ['está', 'es'], 'Current condition → estar.'],
  ['Juan ___ muy simpático.', ['es', 'está'], 'Personality → ser.'],
  ['¿Dónde ___ las llaves?', ['están', 'son'], 'Location → estar.'],
  ['La mesa ___ de madera.', ['es', 'está'], 'Material → ser.'],
  ['Mis padres ___ trabajando.', ['están', 'son'], 'estar + gerund for an action in progress.'],
  ['El concierto ___ mañana.', ['es', 'está'], 'When an event takes place → ser.'],
  ['Ana ___ lista para salir.', ['está', 'es'], 'estar listo = ready (ser listo = clever).'],
  ['Este libro ___ aburrido.', ['es', 'está'], 'ser aburrido = boring (a characteristic).'],
  ['Los niños ___ aburridos en clase.', ['están', 'son'], 'estar aburrido = bored (a state).'],
  ['Hoy ___ lunes.', ['es', 'está'], 'Days and dates → ser.'],
  ['El café ___ para ti.', ['es', 'está'], 'Recipient / purpose → ser.'],
  ['La ventana ___ abierta.', ['está', 'es'], 'Result of an action / state → estar.'],
  ['Mi abuelo ya ___ muerto.', ['está', 'es'], 'estar muerto – death is treated as a resulting state.'],
  ['Esta paella ___ riquísima.', ['está', 'es'], 'estar rico = tasty (ser rico = rich).'],
  ['___ importante dormir bien.', ['Es', 'Está'], 'Impersonal expression es + adjective → ser.'],
  ['Mi casa ___ cerca de la playa.', ['está', 'es'], 'Location → estar.'],
  ['Ella ___ mi mejor amiga.', ['es', 'está'], 'Relationship → ser.'],
  ['¿Cómo ___ (tú)?', ['estás', 'eres'], '¿Cómo estás? asks how you are now → estar.'],
  ['Tu novio ___ muy alto.', ['es', 'está'], 'Physical description → ser.'],
];

module.exports = { caseTrainer, serEstar };
