/**
 * More questions about what happens in the reading texts ("Who…? Why…? What
 * happens at the end?"). Many texts of the main courses only had one question
 * about the content and two about grammar; these are added in front of their
 * own exercises, so every story is first about the story.
 */
import type { Exercise } from '../catalog';
import { choice } from './helpers';

export const storyQuestions: Record<string, Exercise[]> = {
  // ---- German
  'de-r1': [
    choice('Wie alt ist Anna?', ['25', '28', '32'], 1, 'Ich bin 28 Jahre alt.'),
    choice('Wie ist die Wohnung?', ['alt und dunkel', 'schön', 'sehr groß'], 1, 'Das Haus ist alt, aber die Wohnung ist schön.'),
  ],
  'de-r2': [
    choice('Wo arbeitet die Person heute?', ['im Büro', 'von zu Hause', 'im Café'], 1, 'Heute arbeite ich von zu Hause.'),
    choice('Was macht sie um acht Uhr?', ['Sie trinkt einen Kaffee.', 'Sie ruft einen Kunden an.', 'Sie geht nach Hause.'], 0, 'Um acht Uhr trinke ich einen Kaffee.'),
  ],
  'de-r3': [
    choice('Wohin fährt der Bruder?', ['nach Berlin', 'nach München', 'nach Zürich'], 1, 'Am Samstag fährt mein Bruder nach München.'),
    choice('Warum hat die Person keine Zeit?', ['Sie arbeitet.', 'Sie hilft ihrer Mutter.', 'Sie fährt auch nach München.'], 1, 'Ich helfe meiner Mutter.'),
  ],
  'de-r4': [
    choice('Warum geht die Person zum Arzt?', ['Sie hat Bauchschmerzen.', 'Sie hat Kopfschmerzen.', 'Sie braucht ein Attest.'], 1, 'Ich habe Kopfschmerzen.'),
    choice('Was soll sie laut Arzt tun?', ['jeden Morgen eine Stunde Sport im Park machen', 'zwei Tage zu Hause bleiben und viel Wasser trinken', 'sofort ins Spital gehen und dort übernachten'], 1, 'Bleiben Sie zwei Tage zu Hause und trinken Sie viel Wasser.'),
  ],
  'de-r6': [
    choice('Was glaubt die Person?', ['dass sie die Stelle bekommt', 'dass das Gespräch schlecht war', 'dass die Firma zu klein ist'], 0, 'Ich glaube, dass ich die Stelle bekomme.'),
    choice('Wann soll sie den Chef anrufen?', ['heute', 'am Montag', 'am Freitag'], 1, '„Rufen Sie mich am Montag an!“'),
  ],
  'de-r7': [
    choice('Wann ist die Person nach Zürich gezogen?', ['vor zwei Jahren', 'letzte Woche', 'vor zehn Jahren'], 0, 'Vor zwei Jahren bin ich nach Zürich gezogen.'),
    choice('Wer hat ihr mit Schweizerdeutsch geholfen?', ['ein Nachbar aus Bern', 'eine Kollegin aus Genf', 'ihr Chef aus Zürich'], 1, 'Meine Kollegin, die aus Genf kommt, hat mir geholfen.'),
  ],
  // ---- English
  'en-r3': [
    choice('Where did the person go on Saturday?', ['to the cinema', 'to the market', 'to the lake'], 1, 'On Saturday I went to the market.'),
    choice('What did they eat in the evening?', ['pasta', 'pizza', 'fish'], 1, 'In the evening I ate pizza with my children.'),
  ],
  'en-r5': [
    choice('Where is the person going to travel next year?', ['to Japan', 'to China', 'to Zurich'], 0, 'Next year I’m going to travel there – to Japan.'),
    choice('What happened with the film yesterday?', ['It was boring.', 'They couldn’t understand it.', 'They watched it twice.'], 1, 'I couldn’t understand the film I watched yesterday.'),
  ],
  'en-r6': [
    choice('What would the person buy with the lottery money?', ['a very fast car', 'a house by the lake', 'a boat for his father'], 1, 'I would buy a house by the lake.'),
    choice('What does the grandmother always say?', ['Money makes you happy.', 'If you work hard, you’ll be fine.', 'Buy a house early.'], 1, '“If you work hard, you’ll be fine.”'),
  ],
  // ---- Spanish
  'es-r1': [
    choice('¿Por qué está Lucía en Zúrich?', ['de vacaciones', 'por trabajo', 'para estudiar'], 1, 'Estoy en Zúrich por trabajo.'),
    choice('¿Cómo está Lucía hoy?', ['muy cansada', 'muy contenta', 'enferma'], 0, 'Hoy estoy muy cansada.'),
  ],
  'es-r2': [
    choice('¿Cuántos hermanos tiene la persona?', ['uno', 'dos', 'tres'], 1, 'Tengo dos hermanos.'),
    choice('¿A quién no le gusta el fútbol?', ['a Pablo', 'a Elena', 'a la persona que habla'], 1, 'A Elena no le gusta nada.'),
  ],
  'es-r3': [
    choice('¿Dónde está su bar favorito?', ['en la plaza', 'en la playa', 'en la estación'], 0, 'Mi bar favorito está en la plaza.'),
    choice('¿Qué quiere ver?', ['una película', 'un concierto', 'un partido'], 1, 'Quiero ver un concierto.'),
  ],
  'es-r4': [
    choice('¿Dónde prefiere tomar el café Diego?', ['en casa', 'en el bar', 'en la oficina'], 1, 'Prefiere el café del bar.'),
    choice('¿Qué le pregunta su madre?', ['si tiene las llaves', 'si tiene hambre', 'a qué hora vuelve'], 0, '«¿Tienes las llaves?»'),
  ],
  'es-r5': [
    choice('¿Con quién viajó a México?', ['con su madre', 'con su novia', 'solo'], 1, 'Viajé con mi novia.'),
    choice('¿Qué pasó una noche durante la cena?', ['Empezó a llover.', 'Se fue la luz.', 'Llegaron amigos.'], 0, 'Mientras cenábamos, empezó a llover.'),
  ],
  'es-r6': [
    choice('¿Cuándo es mejor venir a Zúrich?', ['en invierno', 'en verano', 'en otoño'], 1, 'Si vienes a Zúrich, ven en verano.'),
    choice('¿Qué comida no debes olvidar probar?', ['la paella', 'la fondue', 'las tapas'], 1, 'No olvides probar la fondue.'),
  ],
  'es-r7': [
    choice('¿Qué le habría gustado a la persona?', ['ver la casa una última vez', 'comprar la casa', 'vivir en el pueblo'], 0, 'Me habría gustado verla una última vez.'),
    choice('¿Qué se come en el pueblo los domingos?', ['tapas', 'paella', 'tacos'], 1, 'Se come paella todos los domingos.'),
  ],
  // ---- French
  'fr-r1': [
    choice('Quelles langues parle Claire ?', ['français et anglais', 'français et allemand', 'seulement français'], 0, 'Je parle français et anglais.'),
    choice('Que font-ils le soir ?', ['Ils vont au restaurant ou au théâtre en ville.', 'Ils regardent un film ou écoutent de la musique.', 'Ils font du sport ou jouent dans le jardin.'], 1, 'Le soir, nous regardons un film ou nous écoutons de la musique.'),
  ],
  'fr-r2': [
    choice('Pourquoi Marc ne mange-t-il qu’un sandwich ?', ['Il n’a pas beaucoup de temps.', 'Il n’a pas faim.', 'Il n’a pas d’argent.'], 0, 'Il n’a pas beaucoup de temps.'),
    choice('Qu’est-ce que Marc demande à la fin ?', ['du thé', 'du café', 'l’addition'], 1, '« Vous avez du café ? »'),
  ],
  'fr-r3': [
    choice('Qu’est-ce qu’ils vont faire ?', ['une randonnée', 'du ski', 'une visite au musée'], 0, 'Nous allons faire une randonnée.'),
    choice('Qu’est-ce que la copine prend ?', ['un grand sac à dos rouge', 'une petite tente verte', 'du fromage et du pain'], 1, 'Ma copine prend une petite tente verte.'),
  ],
  'fr-r4': [
    choice('Que veut acheter Sophie au marché ?', ['des fruits', 'du pain', 'du poisson'], 0, 'Elle veut acheter des fruits.'),
    choice('Pourquoi n’achète-t-elle pas les pommes ?', ['Elles ne sont pas belles.', 'Elle les trouve trop chères.', 'Il n’y en a plus.'], 1, 'Elle les trouve trop chères.'),
  ],
  'fr-r5': [
    choice('Où sont-ils partis une année ?', ['en Espagne', 'en Italie', 'en Suisse'], 1, 'Une année, nous sommes partis en Italie.'),
    choice('Avec qui retournera-t-il en Bretagne ?', ['avec ses parents', 'avec ses enfants', 'seul'], 1, 'Je retournerai en Bretagne avec mes enfants.'),
  ],
  'fr-r6': [
    choice('Quelle est la meilleure saison pour venir ?', ['l’hiver', 'l’été', 'le printemps'], 1, 'Viens en été, c’est la meilleure saison.'),
    choice('Comment est Genève comparée à Paris ?', ['plus grande', 'plus petite', 'aussi grande'], 1, 'Genève est plus petite que Paris.'),
  ],
  'fr-r7': [
    choice('Qui lui a demandé où était le voisin ?', ['sa fille', 'sa femme', 'le facteur'], 0, 'Sa fille m’a demandé si je savais où il était.'),
    choice('Qu’est-ce qu’il lui a répondu ?', ['qu’il était en voyage', 'qu’il n’en savait rien', 'qu’il allait l’appeler'], 1, 'Je lui ai dit que je n’en savais rien.'),
  ],
  // ---- Italian
  'it-r1': [
    choice('Dove ha un negozio il ragazzo di Giulia?', ['a Milano', 'a Lugano', 'a Zurigo'], 1, 'Ha un negozio a Lugano.'),
    choice('Che animale hanno?', ['un cane', 'un gatto', 'un pesce'], 1, 'Abbiamo un gatto.'),
  ],
  'it-r2': [
    choice('Con chi parla al telefono il sabato?', ['con sua madre', 'con suo fratello', 'con un amico'], 0, 'Il sabato parlo con mia madre al telefono.'),
    choice('Che cosa non piace al fratello?', ['i dolci', 'il caffè', 'cucinare'], 1, 'A lui non piace il caffè, ma lo prepara benissimo!'),
  ],
  'it-r3': [
    choice('Con chi va in centro?', ['con sua sorella', 'con i suoi amici', 'da solo'], 1, 'Oggi vado in centro con i miei amici.'),
    choice('Dove prendono l’aperitivo?', ['al bar della stazione', 'in piazza del Duomo', 'a casa di un amico'], 0, 'Prendiamo un aperitivo al bar della stazione.'),
  ],
  'it-r4': [
    choice('Perché Luca non prende un taxi?', ['È troppo caro.', 'I taxi sono tutti occupati.', 'Non gli piacciono i taxi.'], 1, 'I taxi sono tutti occupati.'),
    choice('Come va al lavoro alla fine?', ['in autobus', 'in bicicletta', 'a piedi'], 1, 'Alla fine prende la bicicletta.'),
  ],
  'it-r5': [
    choice('Dove andava ogni estate da bambino?', ['in Sardegna', 'in Sicilia', 'in Toscana'], 1, 'Andavo ogni estate in Sicilia dai nonni.'),
    choice('Con chi tornerà l’anno prossimo?', ['con i bambini', 'con i nonni', 'con gli amici'], 0, 'L’anno prossimo ci torneremo con i bambini.'),
  ],
  'it-r6': [
    choice('Quale città è la più bella secondo l’autore?', ['Firenze', 'Roma', 'Milano'], 1, 'Secondo me è la più bella.'),
    choice('Che cosa consiglia per muoversi?', ['il taxi', 'la metro', 'la macchina'], 1, 'Prendi la metro e non prendere il taxi.'),
  ],
  'it-r7': [
    choice('Che cosa gli ha dato la nonna?', ['un regalo', 'una lettera', 'una foto'], 1, 'Mi ha dato una lettera.'),
    choice('Che cosa si dice in paese della nonna?', ['che era la prima donna a guidare una macchina', 'che cucinava meglio di tutte le altre donne', 'che era la donna più ricca di tutto il paese'], 0, 'Si dice che la nonna fu la prima donna a guidare una macchina.'),
  ],
  // ---- Russian
  'ru-r1': [
    choice('Где живёт Анна?', ['в Москве', 'в Цюрихе', 'в Берлине'], 1, 'Это мой город, Цюрих.'),
    choice('Какой у неё дом?', ['большой', 'маленький', 'новый'], 1, 'Мой дом маленький.'),
  ],
  'ru-r2': [
    choice('Что делает папа?', ['читает книгу', 'делает ужин', 'смотрит фильм'], 1, 'Папа делает ужин.'),
    choice('Где они живут?', ['в большом доме', 'в маленькой квартире', 'на даче'], 1, 'Мы живём в маленькой квартире.'),
  ],
  'ru-r3': [
    choice('Где работает брат?', ['в банке', 'на почте', 'в больнице'], 1, 'Брат работает на почте.'),
    choice('Кто мама по профессии?', ['учитель', 'врач', 'инженер'], 1, 'Наша мама — врач.'),
  ],
  'ru-r4': [
    choice('Куда он едет в субботу?', ['на дачу', 'на работу', 'в город'], 0, 'Я еду с другом на дачу.'),
    choice('Кто всегда едет с ними?', ['собака', 'кот', 'сестра'], 1, 'Кот всегда едет с нами.'),
  ],
  'ru-r5': [
    choice('Что он прочитал потом?', ['целую книгу', 'газету', 'письмо'], 0, 'Потом прочитал целую книгу.'),
    choice('Что он будет делать в Петербурге?', ['учиться в университете', 'найдёт работу', 'отдыхать'], 1, 'Там я найду работу.'),
  ],
  'ru-r6': [
    choice('Откуда лучший вид?', ['с Исаакиевского собора', 'из окна Эрмитажа', 'с Дворцового моста'], 0, 'С Исаакиевского собора.'),
    choice('Какая погода зимой в Петербурге?', ['теплее, чем в Москве', 'холоднее', 'очень жарко'], 1, 'Зимой там холоднее.'),
  ],
  'ru-r7': [
    choice('Как часто он ходил на курсы немецкого?', ['каждый день', 'три раза в неделю', 'раз в месяц'], 1, 'Три раза в неделю.'),
    choice('Сколько собак живёт в их доме?', ['две', 'пять', 'ни одной'], 1, 'В нашем доме живёт много детей и пять собак.'),
  ],
  // ---- Polish
  'pl-r1': [
    choice('Gdzie teraz mieszka Ola?', ['w Krakowie', 'w Zurychu', 'w Warszawie'], 1, 'Teraz mieszkam w Zurychu.'),
    choice('Jakie zwierzę ma Ola?', ['psa', 'kota', 'konia'], 1, 'To jest mój kot.'),
  ],
  'pl-r2': [
    choice('Co robi mąż?', ['czyta gazetę', 'słucha muzyki', 'gotuje'], 1, 'Mój mąż słucha muzyki.'),
    choice('Gdzie jedzą obiad?', ['w domu', 'w restauracji', 'w ogrodzie'], 1, 'Nie mam ochoty gotować, więc jemy w restauracji.'),
  ],
  'pl-r3': [
    choice('Jakie jest nowe mieszkanie?', ['duże i drogie', 'małe, ale tanie', 'z balkonem'], 1, 'Mieszkanie jest małe, ale tanie.'),
    choice('Co mówią sąsiedzi o okolicy?', ['że jest cicha', 'że jest głośna', 'że jest droga'], 0, 'Sąsiedzi mówią, że okolica jest cicha.'),
  ],
  'pl-r4': [
    choice('Jaka jest jej szkoła?', ['nowa', 'stara', 'mała'], 1, 'Moja szkoła jest stara.'),
    choice('Czego uczą jej koledzy?', ['niemieckiego', 'angielskiego', 'matematyki'], 1, 'Dwóch kolegów, którzy też uczą angielskiego.'),
  ],
  'pl-r5': [
    choice('Kto był z nią nad morzem?', ['jej brat', 'jej mama', 'koleżanka'], 0, 'Mój brat był ze mną.'),
    choice('Dokąd pojadą w przyszłym roku?', ['nad morze', 'w góry', 'do Krakowa'], 1, 'W przyszłym roku będziemy jechać w góry.'),
  ],
  'pl-r6': [
    choice('Które miasto jest większe?', ['Kraków', 'Gdańsk', 'oba są takie same'], 1, 'Gdańsk jest większy.'),
    choice('Skąd jest najlepszy widok?', ['z wieży kościoła', 'z murów zamku', 'z mostu nad Wisłą'], 0, 'Z wieży kościoła.'),
  ],
  'pl-r7': [
    choice('Jak zwykle jeździ do pracy?', ['autobusem', 'rowerem', 'samochodem'], 1, 'Od miesiąca jeżdżę do pracy rowerem.'),
    choice('Ile osób pracuje w biurze?', ['dziesięć', 'dwadzieścia', 'pięć'], 1, 'W biurze pracuje dwudziestu ludzi.'),
  ],
  'pl-r8': [
    choice('Kto pyta babcię o dom?', ['Kasia', 'dziadek', 'sąsiad'], 0, '– pyta Kasia.'),
    choice('Co trzeba dziś zrobić z domem?', ['sprzedać go', 'odnowić go', 'zburzyć go'], 1, 'Dziś trzeba go odnowić.'),
  ],
  // ---- Zurich German
  'gsw-r1': [
    choice('Was bstellt d Fründin?', ['es Bier', 'au es Kafi', 'e Gipfeli'], 1, '„Für mich au.“'),
  ],
  'gsw-r3': [
    choice('Was chauft d Person uf em Märt?', ['Chäs und Rüebli', 'Brot und Öpfel', 'Fleisch'], 0, 'Ich chaufe de Chäs und d Rüebli.'),
    choice('Wieso wott si nüt meh?', ['Si hät kei Gäld meh.', 'Ires Täschli isch scho voll.', 'De Märt macht zue.'], 1, 'Mis Täschli isch scho voll.'),
  ],
  'gsw-r4': [
    choice('Was mues mer no chaufe?', ['s Zugbillet', 'Wanderschue', 'Proviant'], 0, 'Ich mues nur no s Zugbillet chaufe.'),
  ],
  'gsw-r6': [
    choice('Wänn wott d Person s Dessert?', ['grad jetzt', 'spöter', 'gar nöd'], 1, '„Spöter, merci.“'),
    choice('Was wott d Fründin am Telefon?', ['Si wott au cho.', 'Si isch chrank.', 'Si hät kei Ziit.'], 0, '„Ich würd au gärn cho!“'),
  ],
  'gsw-r7': [
    choice('Wie findet d Frau Züri im Vergliich zu New York?', ['vill sauberer', 'vill lüter', 'gliich'], 0, 'Züri seig vill sauberer wie New York.'),
    choice('Wieso cha si nöd zrugg uf Amerika?', ['Si mues schaffe.', 'Si hät kei Gäld.', 'Si hät Angst vor em Flüüge.'], 0, 'Si chönn nöd, will si mues schaffe.'),
  ],
};
