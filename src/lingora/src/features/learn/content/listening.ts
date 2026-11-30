import type { CefrLevel, Exercise, Lesson } from '../catalog';

// Listening lessons: short everyday dialogues. Each question plays one line
// (text hidden, 🔊 and 🐢 to replay) and asks what it means. Ids
// `${course}-l1` … must exist in private.learn_entries (*_listening_lessons.sql).

type Line = [text: string, translation: string];
type Question = [line: number, question: string, options: string[]];
type Dialogue = { title: string; level: CefrLevel; scene: string; lines: Line[]; questions: Question[]; phrases: Line[] };

const dialogues: Record<string, Dialogue[]> = {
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
      questions: [[1, 'What does João drink?', ['a milky coffee (galão)', 'an espresso', 'orange juice']], [1, 'What does he eat?', ['a custard tart', 'a sandwich', 'soup']], [2, 'What does the waiter ask?', ['if it is to take away', 'his name', 'the size']], [3, 'Where does João eat?', ['here', 'at home', 'at work']]],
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
};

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
