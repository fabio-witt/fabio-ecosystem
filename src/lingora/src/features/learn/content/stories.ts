import type { CefrLevel, Exercise, Lesson } from '../catalog';

// Short stories with Captain Fabio: 5–6 sentences, then questions about the
// text and the key words. Read-only – no typing, no audio needed. Ids
// `${course}-s1` … must exist in private.learn_entries (*_stories.sql).

type Story = {
  title: string; level: CefrLevel;
  text: string[]; translation: string;
  questions: [question: string, options: string[]][];
  words: [string, string][];
};

const stories: Record<string, Story[]> = {
  de: [
    { title: 'Der Papagei ist weg', level: 'A1',
      text: ['Kapitän Fabio hat einen Papagei.', 'Der Papagei heißt Kiko.', 'Heute Morgen ist Kiko nicht da.', 'Fabio sucht in der Küche und auf dem Schiff.', 'Dann hört er Musik: Kiko sitzt im Radio und singt!'],
      translation: 'Captain Fabio has a parrot. The parrot is called Kiko. This morning Kiko isn’t there. Fabio searches in the kitchen and on the ship. Then he hears music: Kiko is sitting in the radio and singing!',
      questions: [['What is the parrot called?', ['Kiko', 'Fabio', 'Radio']], ['Where does Fabio search first?', ['in the kitchen', 'in the sea', 'in the bank']], ['Where is Kiko in the end?', ['in the radio', 'on the roof', 'in the kitchen']]],
      words: [['der Papagei', 'the parrot'], ['suchen', 'to search'], ['singen', 'to sing']] },
    { title: 'Ein Tag in Zürich', level: 'A2',
      text: ['Am Samstag fährt Fabio mit dem Zug nach Zürich.', 'Zuerst trinkt er einen Kaffee am See.', 'Danach kauft er Schokolade für seine Mannschaft.', 'Am Nachmittag regnet es, deshalb geht er ins Museum.', 'Am Abend ist er müde, aber glücklich.'],
      translation: 'On Saturday Fabio takes the train to Zurich. First he drinks a coffee by the lake. Then he buys chocolate for his crew. In the afternoon it rains, so he goes to the museum. In the evening he is tired but happy.',
      questions: [['How does Fabio travel?', ['by train', 'by ship', 'by bike']], ['What does he buy?', ['chocolate', 'a map', 'cheese']], ['Why does he go to the museum?', ['because it rains', 'because it is free', 'because his crew is there']]],
      words: [['zuerst', 'first'], ['deshalb', 'so, therefore'], ['müde', 'tired']] },
    { title: 'Die alte Karte', level: 'B1',
      text: ['Auf dem Flohmarkt findet Fabio eine alte Karte, die nach Kaffee riecht.', 'Der Verkäufer behauptet, sie zeige den Weg zu einem verlorenen Schatz.', 'Obwohl Fabio skeptisch ist, kauft er sie für zehn Franken.', 'Zu Hause merkt er, dass auf der Rückseite ein Rezept steht.', 'Der „Schatz“ ist also der beste Apfelkuchen der Welt – und den backt er sofort.'],
      translation: 'At the flea market Fabio finds an old map that smells of coffee. The seller claims it shows the way to a lost treasure. Although Fabio is sceptical, he buys it for ten francs. At home he notices that there is a recipe on the back. So the “treasure” is the best apple cake in the world – and he bakes it at once.',
      questions: [['Where does Fabio find the map?', ['at a flea market', 'in a library', 'on the ship']], ['How much does it cost?', ['ten francs', 'a hundred francs', 'nothing']], ['What is the “treasure”?', ['a recipe for apple cake', 'gold coins', 'an island']]],
      words: [['der Flohmarkt', 'the flea market'], ['behaupten', 'to claim'], ['obwohl', 'although']] },
  ],
  en: [
    { title: 'The missing parrot', level: 'A1',
      text: ['Captain Fabio has a green parrot.', 'Its name is Kiko.', 'This morning Kiko is not in its cage.', 'Fabio looks in the kitchen and under the table.', 'Then he hears a song: Kiko is on the radio shelf, singing!'],
      translation: 'Kapitän Fabio hat einen grünen Papagei. Er heißt Kiko. Heute Morgen ist Kiko nicht in seinem Käfig. Fabio sucht in der Küche und unter dem Tisch. Dann hört er ein Lied: Kiko sitzt auf dem Radioregal und singt!',
      questions: [['What colour is the parrot?', ['green', 'red', 'blue']], ['Where is Kiko usually?', ['in its cage', 'in the kitchen', 'on the ship’s mast']], ['What is Kiko doing at the end?', ['singing', 'sleeping', 'eating']]],
      words: [['cage', 'Käfig'], ['to look', 'suchen, schauen'], ['shelf', 'Regal']] },
    { title: 'A rainy day in London', level: 'A2',
      text: ['Last Saturday Fabio visited London.', 'He wanted to see the river, but it was raining all day.', 'So he went to a museum and then to a small bookshop.', 'There he found a book about famous pirates.', 'He read it on the train home and missed his stop!'],
      translation: 'Letzten Samstag besuchte Fabio London. Er wollte den Fluss sehen, aber es regnete den ganzen Tag. Also ging er in ein Museum und dann in eine kleine Buchhandlung. Dort fand er ein Buch über berühmte Piraten. Er las es im Zug nach Hause und verpasste seine Haltestelle!',
      questions: [['Why didn’t Fabio see the river?', ['it was raining', 'it was closed', 'he was late']], ['What did he find in the bookshop?', ['a book about pirates', 'a map of London', 'a cookbook']], ['What happened on the train?', ['he missed his stop', 'he lost the book', 'he fell asleep']]],
      words: [['to miss a stop', 'eine Haltestelle verpassen'], ['bookshop', 'Buchhandlung'], ['famous', 'berühmt']] },
    { title: 'The job interview', level: 'B1',
      text: ['Fabio had applied for a job as a ship’s cook, although he had never cooked for more than four people.', 'During the interview, the captain asked him what his signature dish was.', 'Fabio panicked and said, “Fish soup with chocolate.”', 'To his surprise, the captain laughed and asked him to cook it the next day.', 'The crew loved it, and Fabio has been the ship’s cook ever since.'],
      translation: 'Fabio hatte sich als Schiffskoch beworben, obwohl er nie für mehr als vier Personen gekocht hatte. Im Vorstellungsgespräch fragte ihn der Kapitän nach seinem Spezialgericht. Fabio geriet in Panik und sagte: „Fischsuppe mit Schokolade.“ Zu seiner Überraschung lachte der Kapitän und bat ihn, es am nächsten Tag zu kochen. Die Mannschaft liebte es, und seitdem ist Fabio der Schiffskoch.',
      questions: [['What job did Fabio apply for?', ['ship’s cook', 'captain', 'sailor']], ['What dish did he name?', ['fish soup with chocolate', 'pizza with pineapple', 'apple cake with cream']], ['How did the crew react?', ['they loved it', 'they refused to eat', 'they laughed at him']]],
      words: [['to apply for', 'sich bewerben um'], ['signature dish', 'Spezialgericht'], ['ever since', 'seitdem']] },
  ],
  es: [
    { title: 'El loro perdido', level: 'A1',
      text: ['El capitán Fabio tiene un loro verde.', 'El loro se llama Kiko.', 'Esta mañana Kiko no está en su jaula.', 'Fabio busca en la cocina y debajo de la mesa.', 'Luego oye una canción: ¡Kiko está en la radio, cantando!'],
      translation: 'Captain Fabio has a green parrot. The parrot is called Kiko. This morning Kiko isn’t in its cage. Fabio looks in the kitchen and under the table. Then he hears a song: Kiko is on the radio, singing!',
      questions: [['What colour is the parrot?', ['green', 'yellow', 'red']], ['Where does Fabio look?', ['in the kitchen and under the table', 'in the garden and behind the tree', 'on the beach and under the towel']], ['What is Kiko doing?', ['singing', 'flying away', 'sleeping']]],
      words: [['el loro', 'the parrot'], ['la jaula', 'the cage'], ['buscar', 'to look for']] },
    { title: 'Un día en Sevilla', level: 'A2',
      text: ['El verano pasado Fabio viajó a Sevilla.', 'Hacía mucho calor, así que salía por la mañana y por la noche.', 'Visitó la catedral y comió tapas en un bar pequeño.', 'Allí conoció a una guitarrista que le enseñó a bailar flamenco.', 'Fabio bailó fatal, pero se rio mucho.'],
      translation: 'Last summer Fabio travelled to Seville. It was very hot, so he went out in the morning and at night. He visited the cathedral and ate tapas in a small bar. There he met a guitarist who taught him to dance flamenco. Fabio danced terribly, but he laughed a lot.',
      questions: [['Why did Fabio go out only morning and night?', ['it was very hot', 'it was raining', 'he worked all day']], ['What did he learn?', ['to dance flamenco', 'to play guitar', 'to cook paella']], ['How did he dance?', ['terribly', 'very well', 'all night']]],
      words: [['hacía calor', 'it was hot'], ['conocer a', 'to meet'], ['fatal', 'terribly']] },
    { title: 'El mapa del tesoro', level: 'B1',
      text: ['En un mercadillo, Fabio encontró un mapa antiguo que olía a café.', 'El vendedor le aseguró que indicaba el camino a un tesoro perdido.', 'Aunque Fabio no se lo creía, lo compró por diez euros.', 'En casa se dio cuenta de que por detrás había una receta.', 'El «tesoro» era la mejor tarta de manzana del mundo, y la preparó enseguida.'],
      translation: 'At a flea market Fabio found an old map that smelled of coffee. The seller assured him it showed the way to a lost treasure. Although Fabio didn’t believe it, he bought it for ten euros. At home he realised there was a recipe on the back. The “treasure” was the best apple cake in the world, and he made it straight away.',
      questions: [['What did the map smell of?', ['coffee', 'the sea', 'chocolate']], ['Did Fabio believe the seller?', ['no', 'yes', 'at first yes']], ['What was on the back?', ['a recipe', 'a phone number', 'a poem']]],
      words: [['el mercadillo', 'the flea market'], ['darse cuenta de', 'to realise'], ['enseguida', 'straight away']] },
  ],
  fr: [
    { title: 'Le perroquet perdu', level: 'A1',
      text: ['Le capitaine Fabio a un perroquet vert.', 'Le perroquet s’appelle Kiko.', 'Ce matin, Kiko n’est pas dans sa cage.', 'Fabio cherche dans la cuisine et sous la table.', 'Puis il entend une chanson : Kiko est sur la radio et il chante !'],
      translation: 'Captain Fabio has a green parrot. The parrot is called Kiko. This morning Kiko is not in its cage. Fabio looks in the kitchen and under the table. Then he hears a song: Kiko is on the radio and he is singing!',
      questions: [['What is the parrot called?', ['Kiko', 'Fabio', 'Coco']], ['Where is Kiko usually?', ['in its cage', 'in the kitchen', 'on the table']], ['What does Fabio hear?', ['a song', 'a bell', 'the sea']]],
      words: [['le perroquet', 'the parrot'], ['chercher', 'to look for'], ['entendre', 'to hear']] },
    { title: 'Un dimanche à Paris', level: 'A2',
      text: ['Dimanche dernier, Fabio est allé à Paris.', 'Il voulait monter à la tour Eiffel, mais il y avait trop de monde.', 'Alors il s’est promené le long de la Seine.', 'Il a acheté un livre ancien chez un bouquiniste.', 'Le soir, il a mangé une crêpe et il est rentré très content.'],
      translation: 'Last Sunday Fabio went to Paris. He wanted to go up the Eiffel Tower, but there were too many people. So he walked along the Seine. He bought an old book from a bookseller. In the evening he ate a crêpe and went home very happy.',
      questions: [['Why didn’t he go up the Eiffel Tower?', ['too many people', 'it was raining', 'it was closed']], ['What did he do instead?', ['walked along the Seine', 'took a boat', 'visited a museum']], ['What did he eat in the evening?', ['a crêpe', 'a pizza', 'a sandwich']]],
      words: [['il y avait', 'there was / were'], ['se promener', 'to go for a walk'], ['le bouquiniste', 'second-hand bookseller']] },
    { title: 'La carte au trésor', level: 'B1',
      text: ['Au marché aux puces, Fabio a trouvé une vieille carte qui sentait le café.', 'Le vendeur lui a assuré qu’elle menait à un trésor perdu.', 'Bien qu’il soit sceptique, Fabio l’a achetée pour dix euros.', 'Chez lui, il s’est rendu compte qu’il y avait une recette au dos.', 'Le « trésor » était la meilleure tarte aux pommes du monde, et il l’a préparée aussitôt.'],
      translation: 'At the flea market Fabio found an old map that smelled of coffee. The seller assured him that it led to a lost treasure. Although he was sceptical, Fabio bought it for ten euros. At home he realised there was a recipe on the back. The “treasure” was the best apple tart in the world, and he made it at once.',
      questions: [['Where did Fabio find the map?', ['at the flea market', 'in a library', 'in the attic']], ['How much did it cost?', ['ten euros', 'a hundred euros', 'nothing']], ['What did he make?', ['an apple tart', 'a coffee', 'a map']]],
      words: [['le marché aux puces', 'the flea market'], ['bien que', 'although (+ subjunctive)'], ['se rendre compte', 'to realise']] },
  ],
  it: [
    { title: 'Il pappagallo scomparso', level: 'A1',
      text: ['Il capitano Fabio ha un pappagallo verde.', 'Il pappagallo si chiama Kiko.', 'Stamattina Kiko non è nella sua gabbia.', 'Fabio cerca in cucina e sotto il tavolo.', 'Poi sente una canzone: Kiko è sulla radio e canta!'],
      translation: 'Captain Fabio has a green parrot. The parrot is called Kiko. This morning Kiko isn’t in its cage. Fabio looks in the kitchen and under the table. Then he hears a song: Kiko is on the radio and singing!',
      questions: [['What colour is the parrot?', ['green', 'white', 'red']], ['Where does Fabio look?', ['in the kitchen and under the table', 'in the garden and behind the tree', 'on the beach and under the towel']], ['Where is Kiko?', ['on the radio', 'in the cage', 'on the roof']]],
      words: [['il pappagallo', 'the parrot'], ['la gabbia', 'the cage'], ['cercare', 'to look for']] },
    { title: 'Una giornata a Roma', level: 'A2',
      text: ['Sabato scorso Fabio è andato a Roma.', 'La mattina ha visitato il Colosseo con una guida.', 'A pranzo ha mangiato una carbonara buonissima.', 'Il pomeriggio faceva molto caldo, quindi ha preso un gelato.', 'Prima di partire ha lanciato una moneta nella Fontana di Trevi.'],
      translation: 'Last Saturday Fabio went to Rome. In the morning he visited the Colosseum with a guide. For lunch he ate a delicious carbonara. In the afternoon it was very hot, so he had an ice cream. Before leaving he threw a coin into the Trevi Fountain.',
      questions: [['What did he visit in the morning?', ['the Colosseum', 'the Vatican', 'a market']], ['What did he eat for lunch?', ['carbonara', 'pizza', 'risotto']], ['What did he do before leaving?', ['threw a coin into a fountain', 'bought a hat for his mother', 'took a taxi to the airport']]],
      words: [['la guida', 'the guide'], ['faceva caldo', 'it was hot'], ['lanciare', 'to throw']] },
    { title: 'La mappa del tesoro', level: 'B1',
      text: ['Al mercatino, Fabio ha trovato una vecchia mappa che profumava di caffè.', 'Il venditore gli ha assicurato che portava a un tesoro perduto.', 'Anche se era scettico, Fabio l’ha comprata per dieci euro.', 'A casa si è accorto che sul retro c’era una ricetta.', 'Il «tesoro» era la torta di mele più buona del mondo, e l’ha preparata subito.'],
      translation: 'At the flea market Fabio found an old map that smelled of coffee. The seller assured him it led to a lost treasure. Even though he was sceptical, Fabio bought it for ten euros. At home he noticed there was a recipe on the back. The “treasure” was the best apple cake in the world, and he made it straight away.',
      questions: [['What did the map smell of?', ['coffee', 'the sea', 'flowers']], ['What did the seller claim?', ['it led to a lost treasure', 'it was very old', 'it belonged to a king']], ['What was on the back?', ['a recipe', 'a name', 'a drawing']]],
      words: [['il mercatino', 'the flea market'], ['accorgersi', 'to notice'], ['subito', 'immediately']] },
  ],
  pt: [
    { title: 'O papagaio desaparecido', level: 'A1',
      text: ['O capitão Fabio tem um papagaio verde.', 'O papagaio chama-se Kiko.', 'Hoje de manhã, o Kiko não está na gaiola.', 'O Fabio procura na cozinha e debaixo da mesa.', 'Depois ouve uma canção: o Kiko está no rádio a cantar!'],
      translation: 'Captain Fabio has a green parrot. The parrot is called Kiko. This morning Kiko isn’t in the cage. Fabio looks in the kitchen and under the table. Then he hears a song: Kiko is on the radio, singing!',
      questions: [['What is the parrot called?', ['Kiko', 'Fabio', 'Lisboa']], ['Where is Kiko usually?', ['in the cage', 'in the kitchen', 'outside']], ['What is Kiko doing?', ['singing', 'eating', 'sleeping']]],
      words: [['o papagaio', 'the parrot'], ['a gaiola', 'the cage'], ['procurar', 'to look for']] },
    { title: 'Um dia em Lisboa', level: 'A2',
      text: ['No sábado passado, o Fabio foi a Lisboa.', 'Apanhou o elétrico 28 e subiu até ao castelo.', 'Ao almoço comeu sardinhas assadas num restaurante pequeno.', 'À tarde ouviu fado numa tasca em Alfama.', 'Voltou para casa cansado, mas com saudades de Lisboa.'],
      translation: 'Last Saturday Fabio went to Lisbon. He took tram 28 and went up to the castle. For lunch he ate grilled sardines in a small restaurant. In the afternoon he listened to fado in a tavern in Alfama. He came home tired, but already missing Lisbon.',
      questions: [['How did he get to the castle?', ['by tram 28', 'on foot', 'by taxi']], ['What did he eat?', ['grilled sardines', 'cod', 'a custard tart']], ['What did he listen to?', ['fado', 'jazz', 'the radio']]],
      words: [['o elétrico', 'the tram'], ['a tasca', 'small traditional tavern'], ['ter saudades', 'to miss']] },
    { title: 'O mapa do tesouro', level: 'B1',
      text: ['Na feira da ladra, o Fabio encontrou um mapa antigo que cheirava a café.', 'O vendedor garantiu-lhe que levava a um tesouro perdido.', 'Embora estivesse desconfiado, o Fabio comprou-o por dez euros.', 'Em casa, reparou que no verso havia uma receita.', 'O «tesouro» era o melhor bolo de maçã do mundo, e fê-lo logo.'],
      translation: 'At the flea market Fabio found an old map that smelled of coffee. The seller assured him it led to a lost treasure. Although he was suspicious, Fabio bought it for ten euros. At home he noticed there was a recipe on the back. The “treasure” was the best apple cake in the world, and he made it at once.',
      questions: [['Where did Fabio find the map?', ['at the flea market', 'in a bookshop', 'on a ship']], ['How did Fabio feel about it?', ['suspicious', 'excited', 'angry']], ['What did he bake?', ['an apple cake', 'bread', 'custard tarts']]],
      words: [['a feira da ladra', 'Lisbon’s flea market'], ['desconfiado', 'suspicious'], ['reparar', 'to notice']] },
  ],
};

function storyLesson(courseId: string, index: number, story: Story): Lesson {
  const ex: Exercise[] = story.questions.map(([question, options]) => ({
    type: 'choice', prompt: question, options, answer: 0, explain: story.translation,
  }));
  ex.push({ type: 'match', prompt: 'Match the words from the story', pairs: story.words });
  return {
    id: `${courseId}-s${index + 1}`,
    title: `Story: ${story.title}`,
    rule: story.text.join(' '),
    structure: story.words.map(([word, meaning]) => `${word} = ${meaning}`).join(' · '),
    examples: story.text.slice(0, 2).map((sentence, i) => [sentence, i === 0 ? story.translation.split(/(?<=[.!?])\s/)[0] : story.translation.split(/(?<=[.!?])\s/)[1] ?? ''] as [string, string]),
    tip: 'Read the whole story once without stopping. Then answer – you can always look at the story again.',
    ex,
  };
}

type Unit = { title: string; level: CefrLevel; lessons: Lesson[] };

/** One “Stories” unit per level that has stories. */
export function storyUnits(courseId: string): Unit[] {
  const list = stories[courseId] ?? [];
  return [...new Set(list.map((story) => story.level))].map((level) => ({
    title: 'Stories with Captain Fabio',
    level,
    lessons: list.map((story, index) => ({ story, index }))
      .filter(({ story }) => story.level === level)
      .map(({ story, index }) => storyLesson(courseId, index, story)),
  }));
}

export const storyCourses = Object.keys(stories);
