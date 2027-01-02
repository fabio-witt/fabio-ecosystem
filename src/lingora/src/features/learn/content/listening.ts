import type { CefrLevel, Exercise, Lesson } from '../catalog';
import { moreDialogues } from './listening-more';

// Listening lessons: short everyday dialogues. Each question plays one line
// (text hidden, 🔊 and 🐢 to replay) and asks what it means. Ids
// `${course}-l1` … must exist in private.learn_entries (*_listening_lessons.sql).

type Line = [text: string, translation: string];
type Question = [line: number, question: string, options: string[]];
export type Dialogue = { title: string; level: CefrLevel; scene: string; lines: Line[]; questions: Question[]; phrases: Line[] };

const firstDialogues: Record<string, Dialogue[]> = {
  de: [
    { title: 'Im Café', level: 'A1', scene: 'Lena orders in a café in Zurich.',
      lines: [['Guten Tag, was darf es sein?', 'Hello, what can I get you?'], ['Einen Cappuccino und ein Gipfeli, bitte.', 'A cappuccino and a croissant, please.'], ['Zum Mitnehmen oder hier?', 'To take away or here?'], ['Hier, bitte. Kann ich mit Karte zahlen?', 'Here, please. Can I pay by card?']],
      questions: [[1, 'What does Lena order?', ['a cappuccino and a croissant', 'a tea and a cake', 'two coffees']], [2, 'What does the waiter ask?', ['take away or eat here', 'which size', 'how she wants to pay']], [3, 'How does Lena want to pay?', ['by card', 'in cash', 'with an app']], [0, 'What does the waiter say first?', ['what can I get you', 'goodbye', 'we are closed']]],
      phrases: [['Was darf es sein?', 'What can I get you?'], ['zum Mitnehmen', 'to take away'], ['mit Karte zahlen', 'to pay by card']] },
    { title: 'Der Weg zum Bahnhof', level: 'A2', scene: 'A tourist asks for the way.',
      lines: [['Entschuldigung, wie komme ich zum Bahnhof?', 'Excuse me, how do I get to the station?'], ['Gehen Sie geradeaus und dann die zweite Straße links.', 'Go straight on and then the second street on the left.'], ['Ist das weit?', 'Is it far?'], ['Nein, nur etwa fünf Minuten zu Fuß.', 'No, only about five minutes on foot.']],
      questions: [[0, 'Where does the tourist want to go?', ['to the station', 'to the museum', 'to the hotel']], [1, 'Which street?', ['the second on the left', 'the first on the right', 'straight on only']], [3, 'How far is it?', ['about five minutes on foot', 'half an hour by bus', 'very far']], [2, 'What does the tourist ask?', ['if it is far', 'what time it is', 'how much it costs']]],
      phrases: [['Wie komme ich zum …?', 'How do I get to …?'], ['geradeaus', 'straight on'], ['zu Fuß', 'on foot']] },
    { title: 'Ein Termin beim Arzt', level: 'B1', scene: 'Marco calls a doctor’s practice.',
      lines: [['Praxis Dr. Meier, guten Morgen.', 'Dr Meier’s practice, good morning.'], ['Guten Morgen, ich hätte gern einen Termin. Ich habe seit drei Tagen Halsschmerzen.', 'Good morning, I’d like an appointment. I’ve had a sore throat for three days.'], ['Können Sie heute um halb drei kommen?', 'Can you come today at half past two?'], ['Ja, das passt mir gut. Vielen Dank!', 'Yes, that suits me well. Thank you!']],
      questions: [[1, 'What is Marco’s problem?', ['a sore throat', 'a headache', 'back pain']], [1, 'Since when?', ['for three days', 'since yesterday', 'for a week']], [2, 'When is the appointment?', ['today at 2:30', 'tomorrow at 3:00', 'today at 3:30']], [3, 'Does the time suit him?', ['yes', 'no', 'he does not say']]],
      phrases: [['einen Termin', 'an appointment'], ['seit drei Tagen', 'for three days'], ['Das passt mir.', 'That suits me.']] },
  ],
  en: [
    { title: 'At the coffee shop', level: 'A1', scene: 'Sam orders a drink in London.',
      lines: [['Hi, what can I get you?', 'Hallo, was darf es sein?'], ['A large latte with oat milk, please.', 'Einen großen Latte mit Hafermilch, bitte.'], ['Anything else?', 'Sonst noch etwas?'], ['No, that’s all, thanks.', 'Nein, das ist alles, danke.']],
      questions: [[1, 'What size is the latte?', ['large', 'small', 'medium']], [1, 'Which milk?', ['oat milk', 'cow’s milk', 'no milk']], [2, 'What does the barista ask?', ['if Sam wants anything else', 'Sam’s name', 'where Sam lives']], [3, 'Does Sam order more?', ['no', 'yes, a muffin', 'yes, water']]],
      phrases: [['What can I get you?', 'Was darf es sein?'], ['Anything else?', 'Sonst noch etwas?'], ['That’s all.', 'Das ist alles.']] },
    { title: 'Checking in', level: 'A2', scene: 'Anna arrives at a hotel.',
      lines: [['Good evening, I have a reservation under Weber.', 'Guten Abend, ich habe eine Reservierung auf den Namen Weber.'], ['Yes, a double room for three nights.', 'Ja, ein Doppelzimmer für drei Nächte.'], ['Breakfast is from seven to ten in the restaurant.', 'Frühstück gibt es von sieben bis zehn im Restaurant.'], ['Great. What’s the Wi-Fi password?', 'Super. Wie lautet das WLAN-Passwort?']],
      questions: [[0, 'Whose name is the reservation under?', ['Weber', 'Anna', 'Smith']], [1, 'How many nights?', ['three', 'two', 'one week']], [2, 'When is breakfast?', ['from seven to ten', 'from six to nine', 'all day']], [3, 'What does Anna ask for?', ['the Wi-Fi password', 'a taxi', 'a bigger room']]],
      phrases: [['a reservation under …', 'eine Reservierung auf den Namen …'], ['a double room', 'ein Doppelzimmer'], ['the Wi-Fi password', 'das WLAN-Passwort']] },
    { title: 'Rescheduling a meeting', level: 'B1', scene: 'Two colleagues talk on the phone.',
      lines: [['Hi Tom, I’m afraid I can’t make the meeting on Thursday.', 'Hallo Tom, leider kann ich am Donnerstag nicht zum Meeting.'], ['No problem. Would Friday morning work for you?', 'Kein Problem. Würde dir Freitagvormittag passen?'], ['Friday’s fine, but could we do it after ten?', 'Freitag geht, aber könnten wir es nach zehn machen?'], ['Sure, let’s say half past ten. I’ll send an invite.', 'Klar, sagen wir halb elf. Ich schicke eine Einladung.']],
      questions: [[0, 'What is the problem?', ['she can’t come on Thursday', 'the meeting is cancelled', 'Tom is ill']], [1, 'What does Tom suggest?', ['Friday morning', 'Monday afternoon', 'Thursday evening']], [2, 'What does she want?', ['to meet after ten', 'to meet before nine', 'an online meeting']], [3, 'When will they meet?', ['10:30', '10:00', '11:30']]],
      phrases: [['I’m afraid I can’t make it.', 'Leider schaffe ich es nicht.'], ['Would … work for you?', 'Würde dir … passen?'], ['I’ll send an invite.', 'Ich schicke eine Einladung.']] },
  ],
  es: [
    { title: 'En el bar', level: 'A1', scene: 'Lucía orders tapas in Madrid.',
      lines: [['Hola, ¿qué te pongo?', 'Hi, what can I get you?'], ['Una caña y una ración de patatas bravas, por favor.', 'A small beer and a portion of patatas bravas, please.'], ['¿Algo más?', 'Anything else?'], ['No, gracias. ¿Cuánto es?', 'No, thanks. How much is it?']],
      questions: [[1, 'What does Lucía drink?', ['a small beer', 'a glass of wine', 'water']], [1, 'What does she eat?', ['patatas bravas', 'paella', 'a sandwich']], [3, 'What does she ask at the end?', ['how much it is', 'where the toilet is', 'what time it is']], [2, 'What does the waiter ask?', ['anything else', 'her name', 'inside or outside']]],
      phrases: [['¿Qué te pongo?', 'What can I get you?'], ['una caña', 'a small beer'], ['¿Cuánto es?', 'How much is it?']] },
    { title: 'Buscando el museo', level: 'A2', scene: 'A tourist asks for directions in Seville.',
      lines: [['Perdone, ¿dónde está el museo de Bellas Artes?', 'Excuse me, where is the Fine Arts Museum?'], ['Siga todo recto y gire a la derecha en la plaza.', 'Go straight on and turn right at the square.'], ['¿Está lejos?', 'Is it far?'], ['No, está a unos diez minutos andando.', 'No, it’s about ten minutes on foot.']],
      questions: [[0, 'What is the tourist looking for?', ['a museum', 'the station', 'a pharmacy']], [1, 'Where to turn?', ['right at the square', 'left at the church', 'nowhere, straight on']], [3, 'How far is it?', ['ten minutes on foot', 'half an hour', 'very far']], [2, 'What does the tourist ask?', ['if it is far', 'if it is open', 'how much it costs']]],
      phrases: [['todo recto', 'straight on'], ['gire a la derecha', 'turn right'], ['andando', 'on foot']] },
    { title: 'Una reserva por teléfono', level: 'B1', scene: 'Carlos books a table.',
      lines: [['Restaurante El Puerto, dígame.', 'El Puerto restaurant, hello.'], ['Quería reservar una mesa para cuatro personas el sábado a las nueve.', 'I’d like to book a table for four people on Saturday at nine.'], ['Lo siento, a las nueve está completo. ¿Le va bien a las nueve y media?', 'Sorry, nine is full. Does half past nine suit you?'], ['Sí, perfecto. A nombre de Carlos Ruiz.', 'Yes, perfect. Under the name Carlos Ruiz.']],
      questions: [[1, 'For how many people?', ['four', 'two', 'six']], [1, 'Which day?', ['Saturday', 'Friday', 'Sunday']], [2, 'What is the problem?', ['nine o’clock is full', 'the restaurant is closed', 'there is no fish']], [3, 'What time do they agree on?', ['9:30', '9:00', '10:00']]],
      phrases: [['Quería reservar …', 'I’d like to book …'], ['Está completo.', 'It’s full.'], ['a nombre de …', 'under the name …']] },
  ],
  fr: [
    { title: 'À la boulangerie', level: 'A1', scene: 'Paul buys bread in Lyon.',
      lines: [['Bonjour monsieur, qu’est-ce qu’il vous faut ?', 'Hello sir, what would you like?'], ['Une baguette et deux croissants, s’il vous plaît.', 'A baguette and two croissants, please.'], ['Ça fait trois euros quarante.', 'That’s three euros forty.'], ['Voilà. Bonne journée !', 'Here you are. Have a nice day!']],
      questions: [[1, 'How many croissants?', ['two', 'one', 'three']], [1, 'What else does Paul buy?', ['a baguette', 'a cake', 'a coffee']], [2, 'How much is it?', ['€3.40', '€4.30', '€2.40']], [3, 'What does Paul say at the end?', ['have a nice day', 'good night', 'see you tomorrow']]],
      phrases: [['s’il vous plaît', 'please'], ['Ça fait …', 'That’s … (price)'], ['Bonne journée !', 'Have a nice day!']] },
    { title: 'À la gare', level: 'A2', scene: 'Claire buys a train ticket.',
      lines: [['Bonjour, un aller-retour pour Genève, s’il vous plaît.', 'Hello, a return ticket to Geneva, please.'], ['Pour quand ?', 'For when?'], ['Pour demain matin, vers huit heures.', 'For tomorrow morning, around eight.'], ['Il y a un train à huit heures douze, voie trois.', 'There is a train at 8:12, platform three.']],
      questions: [[0, 'What kind of ticket?', ['a return ticket', 'a single ticket', 'a weekly pass']], [0, 'Where is Claire going?', ['Geneva', 'Paris', 'Lyon']], [2, 'When does she want to travel?', ['tomorrow morning', 'tonight', 'next week']], [3, 'Which platform?', ['three', 'eight', 'twelve']]],
      phrases: [['un aller-retour', 'a return ticket'], ['vers huit heures', 'around eight'], ['la voie', 'the platform']] },
    { title: 'Un entretien', level: 'B1', scene: 'A short job interview.',
      lines: [['Pourquoi souhaitez-vous travailler chez nous ?', 'Why would you like to work for us?'], ['Votre entreprise est innovante et j’aimerais utiliser mon expérience en logistique.', 'Your company is innovative and I’d like to use my experience in logistics.'], ['Combien d’années d’expérience avez-vous ?', 'How many years of experience do you have?'], ['J’ai travaillé cinq ans dans une entreprise internationale.', 'I worked for five years in an international company.']],
      questions: [[1, 'In which field does she have experience?', ['logistics', 'marketing', 'medicine']], [1, 'How does she describe the company?', ['innovative', 'small', 'expensive']], [3, 'How many years of experience?', ['five', 'three', 'ten']], [3, 'What kind of company was it?', ['international', 'family-run', 'public']]],
      phrases: [['travailler chez nous', 'to work for us'], ['l’expérience', 'experience'], ['une entreprise', 'a company']] },
  ],
  it: [
    { title: 'Al bar', level: 'A1', scene: 'Giulia has breakfast at a bar in Rome.',
      lines: [['Buongiorno, cosa prende?', 'Good morning, what will you have?'], ['Un cappuccino e un cornetto alla crema, per favore.', 'A cappuccino and a cream croissant, please.'], ['Al banco o al tavolo?', 'At the counter or at a table?'], ['Al banco, grazie.', 'At the counter, thanks.']],
      questions: [[1, 'What does Giulia drink?', ['a cappuccino', 'an espresso', 'a tea']], [1, 'What kind of croissant?', ['with cream', 'with chocolate', 'plain']], [2, 'What does the barista ask?', ['counter or table', 'small or large', 'here or to go']], [3, 'Where does Giulia stay?', ['at the counter', 'at a table', 'outside']]],
      phrases: [['Cosa prende?', 'What will you have?'], ['al banco', 'at the counter'], ['un cornetto', 'a croissant']] },
    { title: 'In albergo', level: 'A2', scene: 'Marco asks at a hotel reception.',
      lines: [['Buonasera, avete una camera singola per stanotte?', 'Good evening, do you have a single room for tonight?'], ['Sì, costa ottanta euro con colazione.', 'Yes, it costs eighty euros with breakfast.'], ['Va bene. A che ora è la colazione?', 'Fine. What time is breakfast?'], ['Dalle sette alle dieci, al primo piano.', 'From seven to ten, on the first floor.']],
      questions: [[0, 'What kind of room?', ['a single room', 'a double room', 'a suite']], [1, 'How much is it?', ['€80', '€18', '€100']], [1, 'What is included?', ['breakfast', 'dinner', 'parking']], [3, 'Where is breakfast?', ['on the first floor', 'in the room', 'outside']]],
      phrases: [['una camera singola', 'a single room'], ['con colazione', 'with breakfast'], ['al primo piano', 'on the first floor']] },
    { title: 'Dal medico', level: 'B1', scene: 'Sara explains her symptoms.',
      lines: [['Che cosa si sente?', 'How are you feeling?'], ['Ho mal di testa e un po’ di febbre da ieri sera.', 'I’ve had a headache and a slight fever since last night.'], ['Prenda queste compresse due volte al giorno.', 'Take these tablets twice a day.'], ['Devo restare a casa dal lavoro?', 'Do I have to stay home from work?']],
      questions: [[1, 'What hurts?', ['her head', 'her stomach', 'her back']], [1, 'Since when?', ['since last night', 'for a week', 'since this morning']], [2, 'How often does she take the tablets?', ['twice a day', 'once a day', 'three times a day']], [3, 'What does Sara ask?', ['if she must stay home from work', 'where the pharmacy is', 'how much it costs']]],
      phrases: [['mal di testa', 'headache'], ['due volte al giorno', 'twice a day'], ['restare a casa', 'to stay at home']] },
  ],
  pt: [
    { title: 'Na pastelaria', level: 'A1', scene: 'João orders in a Lisbon pastry shop.',
      lines: [['Bom dia, o que deseja?', 'Good morning, what would you like?'], ['Um galão e um pastel de nata, por favor.', 'A milky coffee and a custard tart, please.'], ['É para levar?', 'Is it to take away?'], ['Não, é para comer aqui.', 'No, it’s to eat here.']],
      questions: [[1, 'What does João drink?', ['a milky coffee (galão)', 'a strong espresso (bica)', 'a fresh orange juice']], [1, 'What does he eat?', ['a custard tart', 'a sandwich', 'soup']], [2, 'What does the waiter ask?', ['if it is to take away', 'if he wants some cake', 'what his name is']], [3, 'Where does João eat?', ['here', 'at home', 'at work']]],
      phrases: [['O que deseja?', 'What would you like?'], ['para levar', 'to take away'], ['um pastel de nata', 'a custard tart']] },
    { title: 'No metro', level: 'A2', scene: 'A tourist asks the way in Lisbon.',
      lines: [['Desculpe, como vou para o Oceanário?', 'Excuse me, how do I get to the Oceanarium?'], ['Apanhe a linha vermelha até ao Oriente.', 'Take the red line to Oriente.'], ['Quantas paragens são?', 'How many stops is it?'], ['São seis paragens, mais ou menos quinze minutos.', 'It’s six stops, about fifteen minutes.']],
      questions: [[0, 'Where does the tourist want to go?', ['the Oceanarium', 'the castle', 'the airport']], [1, 'Which line?', ['the red line', 'the blue line', 'the green line']], [3, 'How many stops?', ['six', 'sixteen', 'two']], [3, 'How long does it take?', ['about 15 minutes', 'about 5 minutes', 'an hour']]],
      phrases: [['Apanhe a linha …', 'Take the … line'], ['a paragem', 'the stop'], ['mais ou menos', 'about, roughly']] },
    { title: 'Alugar um apartamento', level: 'B1', scene: 'Inês calls about a flat.',
      lines: [['Bom dia, estou a ligar por causa do anúncio do T2.', 'Good morning, I’m calling about the advert for the two-bedroom flat.'], ['Sim, a renda é de novecentos euros por mês.', 'Yes, the rent is nine hundred euros a month.'], ['As despesas estão incluídas?', 'Are the bills included?'], ['A água sim, a luz e o gás não.', 'Water yes, electricity and gas no.']],
      questions: [[0, 'Why is Inês calling?', ['about a flat advert', 'about a job', 'about a car']], [1, 'How much is the rent?', ['€900 a month', '€900 a week', '€1,900 a month']], [2, 'What does she ask?', ['if the bills are included', 'if pets are allowed', 'when she can move in']], [3, 'What is included?', ['water', 'electricity', 'gas']]],
      phrases: [['por causa do anúncio', 'about the advert'], ['a renda', 'the rent'], ['as despesas', 'the bills']] },
  ],
  ru: [
    { title: 'В кафе', level: 'A1', scene: 'Anna orders in a Moscow café.',
      lines: [['Здравствуйте! Что будете заказывать?', 'Zdrávstvujte! Što búdete zakázyvat’? – Hello! What would you like to order?'], ['Чёрный чай с лимоном и пирожок с капустой, пожалуйста.', 'Čórnyj čaj s limónom i pirožók s kapústoj, požálujsta. – Black tea with lemon and a cabbage pie, please.'], ['Что-нибудь ещё?', 'Što-nibúd’ ješčó? – Anything else?'], ['Нет, спасибо. Можно карточкой?', 'Net, spasíbo. Móžno kártočkoj? – No, thanks. Can I pay by card?']],
      questions: [[1, 'What does Anna drink?', ['black tea with lemon', 'coffee with milk', 'juice']], [1, 'What does she eat?', ['a cabbage pie', 'soup', 'a sandwich']], [2, 'What does the waiter ask?', ['anything else', 'her name', 'inside or outside']], [3, 'How does she want to pay?', ['by card', 'in cash', 'later']]],
      phrases: [['Что будете заказывать?', 'What would you like to order?'], ['Что-нибудь ещё?', 'Anything else?'], ['Можно карточкой?', 'Can I pay by card?']] },
    { title: 'Как пройти к метро?', level: 'A2', scene: 'A tourist asks the way in St Petersburg.',
      lines: [['Извините, как пройти к метро?', 'Izviníte, kak projtí k metró? – Excuse me, how do I get to the metro?'], ['Идите прямо, потом поверните налево.', 'Idíte prjámo, potóm povernite nalévo. – Go straight on, then turn left.'], ['Это далеко?', 'Éto dalekó? – Is it far?'], ['Нет, минут пять пешком.', 'Net, minút pjat’ peškóm. – No, about five minutes on foot.']],
      questions: [[0, 'Where does the tourist want to go?', ['to the metro', 'to the museum', 'to the hotel']], [1, 'Which way?', ['straight on, then left', 'right, then straight on', 'back']], [3, 'How far is it?', ['about five minutes on foot', 'about half an hour by bus', 'too far to go on foot']], [2, 'What does the tourist ask?', ['if it is far', 'what time it is', 'how much it costs']]],
      phrases: [['Как пройти к …?', 'How do I get to …?'], ['налево / направо', 'left / right'], ['пешком', 'on foot']] },
    { title: 'Запись к врачу', level: 'B1', scene: 'Igor calls a clinic.',
      lines: [['Поликлиника, слушаю вас.', 'Poliklínika, slúšaju vas. – Clinic, how can I help?'], ['Я хотел бы записаться к терапевту. У меня температура со вчерашнего дня.', 'Ja chotél by zapísat’sja k terapévtu. U menjá temperatúra so včerášnego dnja. – I’d like an appointment with a GP. I’ve had a temperature since yesterday.'], ['Можете прийти завтра в десять утра?', 'Móžete prijtí závtra v désjat’ utrá? – Can you come tomorrow at ten in the morning?'], ['Да, мне подходит. Спасибо.', 'Da, mne podchódit. Spasíbo. – Yes, that suits me. Thank you.']],
      questions: [[1, 'What is Igor’s problem?', ['a temperature', 'a toothache', 'a broken arm']], [1, 'Since when?', ['since yesterday', 'for a week', 'since this morning']], [2, 'When is the appointment?', ['tomorrow at 10 a.m.', 'today at 10 p.m.', 'tomorrow at 2 p.m.']], [3, 'Does the time suit him?', ['yes', 'no', 'he doesn’t say']]],
      phrases: [['записаться к врачу', 'to make a doctor’s appointment'], ['со вчерашнего дня', 'since yesterday'], ['Мне подходит.', 'That suits me.']] },
  ],
  pl: [
    { title: 'W kawiarni', level: 'A1', scene: 'Ola orders in a Kraków café.',
      lines: [['Dzień dobry, co podać?', 'Hello, what can I get you?'], ['Poproszę kawę z mlekiem i sernik.', 'I’d like a coffee with milk and a cheesecake, please.'], ['Na miejscu czy na wynos?', 'To eat here or take away?'], ['Na miejscu, dziękuję.', 'Here, thank you.']],
      questions: [[1, 'What does Ola drink?', ['coffee with milk', 'tea', 'hot chocolate']], [1, 'What cake does she order?', ['cheesecake', 'apple pie', 'doughnut']], [2, 'What does the waiter ask?', ['here or take away', 'which size', 'how she pays']], [3, 'Where does Ola eat?', ['here', 'at home', 'outside']]],
      phrases: [['Co podać?', 'What can I get you?'], ['Poproszę …', 'I’d like …, please'], ['na wynos', 'to take away']] },
    { title: 'Na dworcu', level: 'A2', scene: 'Tomek buys a train ticket.',
      lines: [['Dzień dobry, poproszę bilet do Gdańska.', 'Hello, a ticket to Gdańsk, please.'], ['W jedną stronę czy powrotny?', 'Single or return?'], ['Powrotny. Na którą godzinę jest najbliższy pociąg?', 'Return. When is the next train?'], ['O czternastej dwadzieścia z peronu drugiego.', 'At 14:20 from platform two.']],
      questions: [[0, 'Where is Tomek going?', ['to Gdańsk', 'to Warsaw', 'to Kraków']], [2, 'What kind of ticket?', ['a return ticket', 'a single ticket', 'a monthly pass']], [3, 'When is the train?', ['14:20', '12:40', '4:20']], [3, 'Which platform?', ['two', 'four', 'twenty']]],
      phrases: [['w jedną stronę', 'one way, single'], ['powrotny', 'return'], ['peron', 'platform']] },
    { title: 'Rozmowa o pracę', level: 'B1', scene: 'A short job interview.',
      lines: [['Dlaczego chce pan pracować w naszej firmie?', 'Why do you want to work in our company?'], ['Bo interesuję się logistyką i chciałbym się rozwijać.', 'Because I’m interested in logistics and I’d like to develop.'], ['Ile lat doświadczenia pan ma?', 'How many years of experience do you have?'], ['Pracowałem cztery lata w międzynarodowej firmie.', 'I worked for four years in an international company.']],
      questions: [[1, 'What is he interested in?', ['logistics', 'marketing', 'IT']], [3, 'How many years of experience?', ['four', 'two', 'fourteen']], [3, 'What kind of company was it?', ['international', 'family-run', 'state-owned']], [1, 'What would he like to do?', ['develop', 'travel', 'retire']]],
      phrases: [['interesuję się …', 'I’m interested in …'], ['doświadczenie', 'experience'], ['rozwijać się', 'to develop, grow']] },
  ],
  sh: [
    { title: 'U kafiću', level: 'A1', scene: 'Ana orders in a café in Split.',
      lines: [['Dobar dan, izvolite?', 'Hello, what would you like?'], ['Jednu kavu s mlijekom i čašu vode, molim.', 'A coffee with milk and a glass of water, please.'], ['Želite li još nešto?', 'Would you like anything else?'], ['Ne, hvala. Mogu li platiti karticom?', 'No, thanks. Can I pay by card?']],
      questions: [[1, 'What does Ana order?', ['a coffee with milk and water', 'a tea and a cake', 'two beers']], [2, 'What does the waiter ask?', ['anything else', 'her name', 'which table']], [3, 'How does Ana want to pay?', ['by card', 'in cash', 'later']], [0, 'What does the waiter say first?', ['what would you like', 'goodbye', 'we are closed']]],
      phrases: [['Izvolite?', 'What would you like? / Here you are'], ['s mlijekom', 'with milk'], ['platiti karticom', 'to pay by card']] },
    { title: 'Trajekt za Brač', level: 'A2', scene: 'A tourist at the ferry port.',
      lines: [['Oprostite, kad polazi trajekt za Brač?', 'Excuse me, when does the ferry to Brač leave?'], ['Sljedeći polazi u dva sata.', 'The next one leaves at two.'], ['Gdje mogu kupiti kartu?', 'Where can I buy a ticket?'], ['Na blagajni lijevo od ulaza.', 'At the ticket office to the left of the entrance.']],
      questions: [[0, 'Where is the tourist going?', ['to Brač', 'to Hvar', 'to Zagreb']], [1, 'When does the ferry leave?', ['at two', 'at ten', 'at twelve']], [2, 'What does the tourist ask?', ['where to buy a ticket', 'how much it costs', 'if there is a café']], [3, 'Where is the ticket office?', ['left of the entrance', 'on the ferry', 'in town']]],
      phrases: [['Kad polazi …?', 'When does … leave?'], ['kupiti kartu', 'to buy a ticket'], ['blagajna', 'ticket office']] },
    { title: 'Najam stana', level: 'B1', scene: 'Marko calls about a flat.',
      lines: [['Dobar dan, zovem u vezi oglasa za stan.', 'Hello, I’m calling about the flat advert.'], ['Da, stan je dvosoban, sedamsto eura mjesečno.', 'Yes, it has two rooms, seven hundred euros a month.'], ['Jesu li režije uključene?', 'Are the utilities included?'], ['Nisu, ali internet je uključen.', 'No, but the internet is included.']],
      questions: [[0, 'Why is Marko calling?', ['about a flat advert', 'about a job', 'about a car']], [1, 'How much is the rent?', ['€700 a month', '€70 a month', '€700 a week']], [2, 'What does he ask?', ['if utilities are included', 'if pets are allowed', 'when he can move in']], [3, 'What is included?', ['the internet', 'the utilities', 'nothing']]],
      phrases: [['u vezi oglasa', 'about the advert'], ['mjesečno', 'per month'], ['režije', 'utilities']] },
  ],
  id: [
    { title: 'Di warung', level: 'A1', scene: 'Sarah orders food at a warung in Bali.',
      lines: [['Mau pesan apa, Kak?', 'What would you like to order?'], ['Nasi goreng satu, tidak pedas, sama es teh manis.', 'One fried rice, not spicy, and a sweet iced tea.'], ['Makan di sini atau dibungkus?', 'Eat here or take away?'], ['Makan di sini. Berapa semuanya?', 'Eat here. How much is it altogether?']],
      questions: [[1, 'What does Sarah eat?', ['fried rice', 'fried noodles', 'chicken soup']], [1, 'How spicy?', ['not spicy', 'very spicy', 'a little spicy']], [2, 'What does the seller ask?', ['eat here or take away', 'her name', 'if she wants rice']], [3, 'What does Sarah ask at the end?', ['how much it is', 'where the toilet is', 'what time it is']]],
      phrases: [['Mau pesan apa?', 'What would you like to order?'], ['dibungkus', 'to take away'], ['Berapa semuanya?', 'How much altogether?']] },
    { title: 'Naik ojek', level: 'A2', scene: 'A tourist takes a motorbike taxi.',
      lines: [['Pak, ke Pantai Kuta berapa?', 'Sir, how much to Kuta Beach?'], ['Tiga puluh ribu, Bu.', 'Thirty thousand, madam.'], ['Dua puluh lima, boleh?', 'Twenty-five, is that okay?'], ['Ya sudah, boleh. Ayo naik!', 'Alright, okay. Hop on!']],
      questions: [[0, 'Where does she want to go?', ['to Kuta Beach', 'to the airport', 'to the market']], [1, 'What is the first price?', ['30,000 rupiah', '13,000 rupiah', '300,000 rupiah']], [2, 'What does she offer?', ['25,000', '20,000', '35,000']], [3, 'Does the driver agree?', ['yes', 'no', 'he wants more']]],
      phrases: [['ke … berapa?', 'how much to …?'], ['boleh?', 'is that okay?'], ['Ayo naik!', 'Hop on!']] },
    { title: 'Memperpanjang visa', level: 'B1', scene: 'At the immigration office.',
      lines: [['Selamat pagi, saya mau memperpanjang visa.', 'Good morning, I want to extend my visa.'], ['Silakan isi formulir ini dan lampirkan fotokopi paspor.', 'Please fill in this form and attach a copy of your passport.'], ['Berapa lama prosesnya?', 'How long does the process take?'], ['Sekitar lima hari kerja.', 'About five working days.']],
      questions: [[0, 'What does she want?', ['to extend her visa', 'a new passport', 'a work permit']], [1, 'What must she attach?', ['a copy of her passport', 'a photo', 'a bank statement']], [2, 'What does she ask?', ['how long it takes', 'how much it costs', 'where to go']], [3, 'How long does it take?', ['about five working days', 'less than one day', 'more than a month']]],
      phrases: [['memperpanjang visa', 'to extend a visa'], ['isi formulir', 'fill in a form'], ['hari kerja', 'working days']] },
  ],
  gsw: [
    { title: 'Im Kafi', level: 'A1', scene: 'Lena orders in a café in Zurich.',
      lines: [['Grüezi, was dörf’s sii?', 'Hello, what can I get you?'], ['Ich hett gärn en Kafi Crème und es Gipfeli.', 'I’d like a coffee with cream and a croissant.'], ['Zum Mitnää oder hie?', 'To take away or here?'], ['Hie, merci. Chan ich mit Twint zahle?', 'Here, thanks. Can I pay with Twint?']],
      questions: [[1, 'What does Lena order?', ['a coffee and a croissant', 'a tea and a cake', 'two beers']], [2, 'What does the waiter ask?', ['take away or here', 'which size', 'her name']], [3, 'How does Lena want to pay?', ['with Twint', 'in cash', 'by invoice']], [0, 'What does the waiter say first?', ['what can I get you', 'goodbye', 'we are closed']]],
      phrases: [['Was dörf’s sii?', 'What can I get you?'], ['zum Mitnää', 'to take away'], ['Ich hett gärn …', 'I’d like …']] },
    { title: 'Am HB', level: 'A2', scene: 'A tourist asks at Zurich main station.',
      lines: [['Exgüsi, wo fahrt de Zug uf Luzern?', 'Excuse me, where does the train to Lucerne leave?'], ['Uf Gleis sächzäh, i zäh Minute.', 'From track sixteen, in ten minutes.'], ['Mues ich umstiige?', 'Do I have to change?'], ['Nei, dä Zug fahrt direkt.', 'No, that train goes direct.']],
      questions: [[0, 'Where is the tourist going?', ['to Lucerne', 'to Bern', 'to Basel']], [1, 'Which track?', ['sixteen', 'six', 'sixty']], [1, 'When does the train leave?', ['in ten minutes', 'in an hour', 'now']], [3, 'Does the tourist have to change?', ['no, it’s direct', 'yes, in Zug', 'yes, twice']]],
      phrases: [['Exgüsi', 'excuse me'], ['umstiige', 'to change trains'], ['direkt', 'direct']] },
    { title: 'E Wohnig bsichtige', level: 'B1', scene: 'Tom views a flat in Zurich.',
      lines: [['D Wohnig hät drüüehalb Zimmer und en Balkon.', 'The flat has three and a half rooms and a balcony.'], ['Wie höch isch d Mieti?', 'How high is the rent?'], ['Zwäituusigföifhundert plus Nebechöste.', 'Two thousand five hundred plus utilities.'], ['Und wänn isch si frei?', 'And when is it available?']],
      questions: [[0, 'How many rooms?', ['three and a half', 'two and a half', 'five and a half']], [0, 'What else does it have?', ['a balcony', 'a garden', 'a garage']], [2, 'How much is the rent?', ['2,500 plus utilities', '1,500 all in', '2,050']], [3, 'What does Tom ask last?', ['when it is available', 'if pets are allowed', 'where the laundry is']]],
      phrases: [['d Mieti', 'the rent'], ['Nebechöste', 'utilities'], ['frei sii', 'to be available']] },
  ],
  nl: [
    { title: 'In het café', level: 'A1', scene: 'Sanne orders in a café in Utrecht.',
      lines: [['Goedemiddag, wat mag het zijn?', 'Good afternoon, what can I get you?'], ['Een koffie verkeerd en een stuk appeltaart, alstublieft.', 'A latte and a piece of apple pie, please.'], ['Met slagroom?', 'With whipped cream?'], ['Ja, graag. Kan ik pinnen?', 'Yes, please. Can I pay by card?']],
      questions: [[1, 'What does Sanne order to eat?', ['apple pie', 'a sandwich', 'soup']], [2, 'What does the waiter ask?', ['if she wants whipped cream', 'if she wants sugar', 'where she sits']], [3, 'How does Sanne want to pay?', ['by card', 'in cash', 'later']], [0, 'What does the waiter say first?', ['what can I get you', 'goodbye', 'we are full']]],
      phrases: [['Wat mag het zijn?', 'What can I get you?'], ['koffie verkeerd', 'latte (milky coffee)'], ['pinnen', 'to pay by card']] },
    { title: 'De weg vragen', level: 'A2', scene: 'A visitor looks for the station in Amsterdam.',
      lines: [['Pardon, hoe kom ik bij het Centraal Station?', 'Excuse me, how do I get to Central Station?'], ['Loop rechtdoor en neem dan de tweede straat rechts.', 'Walk straight on and then take the second street on the right.'], ['Is het ver lopen?', 'Is it a long walk?'], ['Nee hoor, een minuut of tien.', 'No, about ten minutes.']],
      questions: [[0, 'Where does the visitor want to go?', ['to Central Station', 'to a museum', 'to the market']], [1, 'Which street?', ['the second on the right', 'the first on the left', 'the third on the right']], [3, 'How long does it take?', ['about ten minutes', 'two minutes', 'an hour']], [2, 'What does the visitor ask?', ['if it is far to walk', 'what time it is', 'where the bus stops']]],
      phrases: [['Hoe kom ik bij …?', 'How do I get to …?'], ['rechtdoor', 'straight on'], ['een minuut of tien', 'about ten minutes']] },
    { title: 'Een afspraak verzetten', level: 'B1', scene: 'Two colleagues move a meeting.',
      lines: [['Hoi Pieter, ik kan donderdag helaas niet.', 'Hi Pieter, unfortunately I can’t make Thursday.'], ['Geen probleem. Komt vrijdagochtend je beter uit?', 'No problem. Does Friday morning suit you better?'], ['Vrijdag is prima, maar liever na tienen.', 'Friday is fine, but preferably after ten.'], ['Prima, half elf dan. Ik stuur je een uitnodiging.', 'Fine, half past ten then. I’ll send you an invitation.']],
      questions: [[0, 'Which day can’t she make?', ['Thursday', 'Friday', 'Monday']], [1, 'What does Pieter suggest?', ['Friday morning', 'Friday afternoon', 'next week']], [2, 'What does she prefer?', ['after ten', 'before nine', 'online']], [3, 'When will they meet?', ['10:30', '11:30', '10:00']]],
      phrases: [['Komt dat je uit?', 'Does that suit you?'], ['helaas', 'unfortunately'], ['een uitnodiging', 'an invitation']] },
  ],
  sv: [
    { title: 'På kaféet', level: 'A1', scene: 'Elin has fika in Stockholm.',
      lines: [['Hej, vad får det vara?', 'Hi, what can I get you?'], ['En kaffe och en kanelbulle, tack.', 'A coffee and a cinnamon bun, please.'], ['Vill du ha påtår?', 'Would you like a refill?'], ['Ja tack! Kan jag betala med kort?', 'Yes, please! Can I pay by card?']],
      questions: [[1, 'What does Elin order?', ['a coffee and a cinnamon bun', 'a tea and a piece of cake', 'two coffees to take away']], [2, 'What is offered?', ['a refill', 'a bigger cup', 'a sandwich']], [3, 'How does she pay?', ['by card', 'in cash', 'with Swish']], [0, 'What does the barista say first?', ['what can I get you', 'goodbye', 'we are closed']]],
      phrases: [['Vad får det vara?', 'What can I get you?'], ['påtår', 'a refill'], ['betala med kort', 'pay by card']] },
    { title: 'Vägen till stationen', level: 'A2', scene: 'A tourist asks for the way in Gothenburg.',
      lines: [['Ursäkta, hur kommer jag till centralstationen?', 'Excuse me, how do I get to the central station?'], ['Gå rakt fram och sväng vänster vid kyrkan.', 'Go straight on and turn left at the church.'], ['Är det långt?', 'Is it far?'], ['Nej, bara fem minuter till fots.', 'No, just five minutes on foot.']],
      questions: [[0, 'Where does the tourist want to go?', ['to the central station', 'to the harbour', 'to a hotel']], [1, 'Where to turn?', ['left at the church', 'right at the bank', 'nowhere']], [3, 'How far is it?', ['five minutes on foot', 'half an hour', 'very far']], [2, 'What does the tourist ask?', ['if it is far', 'what it costs', 'what time it is']]],
      phrases: [['Hur kommer jag till …?', 'How do I get to …?'], ['rakt fram', 'straight on'], ['till fots', 'on foot']] },
    { title: 'Hos läkaren', level: 'B1', scene: 'Johan calls the health centre.',
      lines: [['Vårdcentralen, det är Anna.', 'Health centre, this is Anna.'], ['Hej, jag har haft feber i tre dagar och skulle vilja få en tid.', 'Hi, I’ve had a fever for three days and would like an appointment.'], ['Kan du komma i morgon klockan nio?', 'Can you come tomorrow at nine?'], ['Ja, det passar bra. Tack så mycket!', 'Yes, that suits me well. Thank you very much!']],
      questions: [[1, 'What is Johan’s problem?', ['a fever', 'a broken arm', 'toothache']], [1, 'For how long?', ['three days', 'one day', 'a week']], [2, 'When is the appointment?', ['tomorrow at nine', 'today at three', 'tomorrow at noon']], [3, 'Does the time suit him?', ['yes', 'no', 'he does not say']]],
      phrases: [['få en tid', 'get an appointment'], ['i tre dagar', 'for three days'], ['Det passar bra.', 'That suits me.']] },
  ],
  no: [
    { title: 'På kafeen', level: 'A1', scene: 'Ingrid orders in a café in Oslo.',
      lines: [['Hei, hva skal det være?', 'Hi, what will it be?'], ['En kaffe og en skolebolle, takk.', 'A coffee and a custard bun, please.'], ['Spise her eller ta med?', 'Eat here or take away?'], ['Ta med, takk. Kan jeg betale med kort?', 'Take away, please. Can I pay by card?']],
      questions: [[1, 'What does Ingrid order?', ['a coffee and a custard bun', 'tea and a waffle', 'two coffees']], [2, 'What does the waiter ask?', ['eat here or take away', 'which size she wants', 'what her name is']], [3, 'Where will she eat?', ['she takes it away', 'in the café', 'at work']], [0, 'What does the waiter say first?', ['what will it be', 'goodbye', 'welcome back']]],
      phrases: [['Hva skal det være?', 'What will it be?'], ['ta med', 'take away'], ['betale med kort', 'pay by card']] },
    { title: 'Veien til stasjonen', level: 'A2', scene: 'A visitor asks the way in Bergen.',
      lines: [['Unnskyld, hvordan kommer jeg til jernbanestasjonen?', 'Excuse me, how do I get to the railway station?'], ['Gå rett fram og ta til høyre ved torget.', 'Go straight on and turn right at the square.'], ['Er det langt?', 'Is it far?'], ['Nei, bare ti minutter å gå.', 'No, only a ten-minute walk.']],
      questions: [[0, 'Where does the visitor want to go?', ['to the railway station', 'to the fish market', 'to the airport']], [1, 'Where to turn?', ['right at the square', 'left at the church', 'nowhere']], [3, 'How long is the walk?', ['ten minutes', 'two minutes', 'an hour']], [2, 'What does the visitor ask?', ['if it is far', 'what it costs', 'where the toilet is']]],
      phrases: [['Hvordan kommer jeg til …?', 'How do I get to …?'], ['rett fram', 'straight on'], ['til høyre', 'to the right']] },
    { title: 'Et møte flyttes', level: 'B1', scene: 'Two colleagues move a meeting.',
      lines: [['Hei Lars, jeg kan dessverre ikke på torsdag.', 'Hi Lars, unfortunately I can’t on Thursday.'], ['Det går fint. Passer det på fredag formiddag?', 'That’s fine. Does Friday morning suit you?'], ['Fredag går bra, men helst etter klokka ti.', 'Friday works, but preferably after ten.'], ['Da sier vi halv elleve. Jeg sender en invitasjon.', 'Then let’s say half past ten. I’ll send an invitation.']],
      questions: [[0, 'Which day can’t she make?', ['Thursday', 'Friday', 'Monday']], [1, 'What does Lars suggest?', ['Friday morning', 'Friday evening', 'next week']], [2, 'What does she prefer?', ['after ten', 'before eight', 'online']], [3, 'When will they meet?', ['10:30', '11:30', '10:00']]],
      phrases: [['dessverre', 'unfortunately'], ['Passer det?', 'Does it suit you?'], ['halv elleve', 'half past ten']] },
  ],
  tr: [
    { title: 'Kafede', level: 'A1', scene: 'Elif orders in a café in Istanbul.',
      lines: [['Hoş geldiniz, ne alırsınız?', 'Welcome, what would you like?'], ['Bir çay ve bir simit, lütfen.', 'A tea and a simit, please.'], ['Başka bir şey ister misiniz?', 'Would you like anything else?'], ['Hayır, teşekkürler. Kartla ödeyebilir miyim?', 'No, thank you. Can I pay by card?']],
      questions: [[1, 'What does Elif order?', ['a tea and a simit', 'a coffee and cake', 'two teas']], [2, 'What does the waiter ask?', ['if she wants anything else', 'where she is from', 'which size']], [3, 'How does she want to pay?', ['by card', 'in cash', 'later']], [0, 'What does the waiter say first?', ['welcome, what would you like', 'goodbye and see you tomorrow', 'sorry, we are closed today']]],
      phrases: [['Ne alırsınız?', 'What would you like?'], ['Başka bir şey?', 'Anything else?'], ['kartla ödemek', 'to pay by card']] },
    { title: 'Yol sormak', level: 'A2', scene: 'A tourist asks for the way in Izmir.',
      lines: [['Affedersiniz, otogara nasıl gidebilirim?', 'Excuse me, how can I get to the bus station?'], ['Düz gidin, ikinci sokaktan sola dönün.', 'Go straight on and turn left at the second street.'], ['Uzak mı?', 'Is it far?'], ['Hayır, yürüyerek on dakika.', 'No, ten minutes on foot.']],
      questions: [[0, 'Where does the tourist want to go?', ['to the bus station', 'to the harbour', 'to a hotel']], [1, 'Where to turn?', ['left at the second street', 'right at the first street', 'nowhere']], [3, 'How far is it?', ['ten minutes on foot', 'an hour by bus', 'very far']], [2, 'What does the tourist ask?', ['if it is far', 'what it costs', 'what time it is']]],
      phrases: [['… nasıl gidebilirim?', 'How can I get to …?'], ['düz gidin', 'go straight on'], ['yürüyerek', 'on foot']] },
    { title: 'Doktordan randevu', level: 'B1', scene: 'Murat calls a clinic.',
      lines: [['Merhaba, randevu almak istiyorum.', 'Hello, I would like to make an appointment.'], ['Şikayetiniz nedir?', 'What is your complaint?'], ['Üç gündür boğazım ağrıyor.', 'My throat has been hurting for three days.'], ['Yarın saat onda gelebilir misiniz?', 'Can you come tomorrow at ten?']],
      questions: [[0, 'What does Murat want?', ['an appointment', 'a prescription', 'a taxi']], [2, 'What is his problem?', ['a sore throat', 'a headache', 'back pain']], [2, 'Since when?', ['for three days', 'since yesterday', 'for a week']], [3, 'When is the appointment?', ['tomorrow at ten', 'today at three', 'tomorrow at two']]],
      phrases: [['randevu almak', 'to make an appointment'], ['Şikayetiniz nedir?', 'What is your complaint?'], ['üç gündür', 'for three days']] },
  ],
};

const dialogues: Record<string, Dialogue[]> = Object.fromEntries(
  [...new Set([...Object.keys(firstDialogues), ...Object.keys(moreDialogues)])]
    .map((id) => [id, [...(firstDialogues[id] ?? []), ...(moreDialogues[id] ?? [])]]),
);

function dialogueLesson(courseId: string, index: number, dialogue: Dialogue): Lesson {
  const ex: Exercise[] = dialogue.questions.map(([line, question, options]) => ({
    type: 'choice', prompt: `Listen: ${question}`, audio: dialogue.lines[line][0], options, answer: 0,
    explain: `${dialogue.lines[line][0]} = ${dialogue.lines[line][1]}`,
  }));
  ex.push({ type: 'match', prompt: 'Match the phrases', pairs: dialogue.phrases });
  return {
    id: `${courseId}-l${index + 1}`,
    title: `Listening: ${dialogue.title}`,
    rule: `${dialogue.scene} Listen to each line – the text stays hidden until you answer. Use 🔊 to replay and 🐢 to hear it slowly.`,
    structure: dialogue.phrases.map(([text, meaning]) => `${text} = ${meaning}`).join(' · '),
    examples: dialogue.phrases.slice(0, 2),
    tip: 'Listen for the key words first – you don’t need to understand every word.',
    ex,
  };
}

type Unit = { title: string; level: CefrLevel; lessons: Lesson[] };

/** One listening unit per level that has dialogues. */
export function listeningUnits(courseId: string): Unit[] {
  const list = dialogues[courseId] ?? [];
  const levels = [...new Set(list.map((dialogue) => dialogue.level))];
  return levels.map((level) => ({
    title: 'Listening',
    level,
    lessons: list.map((dialogue, index) => ({ dialogue, index }))
      .filter(({ dialogue }) => dialogue.level === level)
      .map(({ dialogue, index }) => dialogueLesson(courseId, index, dialogue)),
  }));
}

export const listeningCourses = Object.keys(dialogues);
