// Interactive decision trees for the rule pairs learners confuse most.
// Key = "<language page folder>/<rule page name>" as written by build-grammar-pages.cjs.
// A node either asks (q + options that go to another node) or answers (answer + why + ex).
module.exports = {
  'spanish/ser-or-estar': {
    start: 'what',
    nodes: {
      what: { q: 'What do you want to say?', options: [
        { label: 'Where someone or something is', go: 'place' },
        { label: 'Who or what it is: name, job, origin, material, time', go: 'ser_identity' },
        { label: 'What it is like (an adjective)', go: 'adjective' },
        { label: 'What is happening right now (-ando / -iendo)', go: 'estar_progress' },
      ] },
      place: { q: 'Is it a thing/person – or an event (party, concert, meeting)?', options: [
        { label: 'A thing or a person', go: 'estar_place' },
        { label: 'An event that takes place', go: 'ser_event' },
      ] },
      adjective: { q: 'Is it a defining trait – or a state, mood or result of a change?', options: [
        { label: 'Defining trait (how it is in general)', go: 'ser_trait' },
        { label: 'State right now / result of a change', go: 'estar_state' },
        { label: 'Not sure – the meaning might change', go: 'meaning' },
      ] },
      ser_identity: { answer: 'ser', why: 'Identity, profession, origin, material, time and date always take ser.', ex: 'Soy profesora. Son las tres.' },
      ser_event: { answer: 'ser', why: 'Where or when an event takes place uses ser.', ex: 'La fiesta es en mi casa.' },
      ser_trait: { answer: 'ser', why: 'A characteristic that defines the person or thing takes ser.', ex: 'Ana es alta.' },
      estar_place: { answer: 'estar', why: 'The location of people and things takes estar.', ex: 'El libro está en la mesa.' },
      estar_state: { answer: 'estar', why: 'Moods, conditions and results of a change take estar.', ex: 'Ana está cansada. La sopa está fría.' },
      estar_progress: { answer: 'estar + gerundio', why: 'An action in progress is estar + -ando / -iendo.', ex: 'Estoy comiendo.' },
      meaning: { answer: 'Both – with different meanings', why: 'Some adjectives change their meaning: ser listo = clever, estar listo = ready; ser aburrido = boring, estar aburrido = bored.', ex: 'Es muy listo. ¿Estás listo?' },
    },
  },
  'spanish/por-or-para': {
    start: 'direction',
    nodes: {
      direction: { q: 'Does the word point ahead to a goal – or back to a cause, route or exchange?', options: [
        { label: '→ Ahead: goal, purpose, destination, recipient, deadline', go: 'goal' },
        { label: '← Behind or through: cause, route, exchange, means, duration', go: 'cause' },
      ] },
      goal: { q: 'Which goal?', options: [
        { label: 'Purpose ("in order to")', go: 'para_purpose' },
        { label: 'Destination', go: 'para_destination' },
        { label: 'Recipient ("for someone")', go: 'para_recipient' },
        { label: 'Deadline', go: 'para_deadline' },
      ] },
      cause: { q: 'Which one?', options: [
        { label: 'Reason, cause ("because of")', go: 'por_cause' },
        { label: 'Movement through or along a place', go: 'por_route' },
        { label: 'Exchange, price ("in return for")', go: 'por_exchange' },
        { label: 'Means (phone, post) or duration', go: 'por_means' },
      ] },
      para_purpose: { answer: 'para', why: 'Purpose: para + infinitive.', ex: 'Estudio para aprobar el examen.' },
      para_destination: { answer: 'para', why: 'The place you are heading to.', ex: 'Mañana salgo para Madrid.' },
      para_recipient: { answer: 'para', why: 'The person something is meant for.', ex: 'Este regalo es para ti.' },
      para_deadline: { answer: 'para', why: 'A point in time by which something must be done.', ex: 'Lo necesito para el lunes.' },
      por_cause: { answer: 'por', why: 'The reason or motive behind something.', ex: 'Lo hago por ti. Cancelaron el partido por la lluvia.' },
      por_route: { answer: 'por', why: 'Movement through, along or around a place.', ex: 'Paseamos por el parque.' },
      por_exchange: { answer: 'por', why: 'Price or exchange.', ex: 'Lo compré por diez euros.' },
      por_means: { answer: 'por', why: 'The means of communication or a stretch of time.', ex: 'Te llamo por teléfono. Estuve allí por dos semanas.' },
    },
  },
  'spanish/indefinido-or-imperfecto': {
    start: 'kind',
    nodes: {
      kind: { q: 'What does the past verb do in your sentence?', options: [
        { label: 'Tells a finished event – or the next step in a story', go: 'ind_event' },
        { label: 'Names a closed period (dos años, toda la tarde)', go: 'ind_period' },
        { label: 'Describes a habit ("used to")', go: 'imp_habit' },
        { label: 'Sets the scene: background, age, time, weather, feelings', go: 'imp_background' },
        { label: 'Something was going on – and something else happened', go: 'interrupt' },
      ] },
      ind_event: { answer: 'indefinido', why: 'Completed events, one after another, move the story forward.', ex: 'Ayer me levanté, desayuné y fui al cine.' },
      ind_period: { answer: 'indefinido', why: 'A period with a clear start and end counts as finished.', ex: 'Viví dos años en Lima.' },
      imp_habit: { answer: 'imperfecto', why: 'Repeated actions and habits in the past.', ex: 'De niño jugaba al fútbol cada tarde.' },
      imp_background: { answer: 'imperfecto', why: 'Descriptions and the background of a story.', ex: 'Era de noche y llovía. Tenía diez años.' },
      interrupt: { answer: 'imperfecto + indefinido', why: 'The ongoing action is imperfecto, the action that interrupts it is indefinido.', ex: 'Leía cuando sonó el teléfono.' },
    },
  },
  'german/two-way-prepositions': {
    start: 'kind',
    nodes: {
      kind: { q: 'What does the preposition (an, auf, hinter, in, neben, über, unter, vor, zwischen) express?', options: [
        { label: 'A place', go: 'place' },
        { label: 'A point in time (am Montag, vor einer Woche)', go: 'dat_time' },
        { label: 'It belongs to a fixed verb (warten auf, denken an)', go: 'verb' },
      ] },
      place: { q: 'Ask the question: Wohin? (where to) – or Wo? (where)', options: [
        { label: 'Wohin? – movement to a new place', go: 'akk' },
        { label: 'Wo? – position, or moving around within the place', go: 'dat' },
      ] },
      akk: { answer: 'Akkusativ', why: 'A change of place answers "Wohin?". Typical verbs: legen, stellen, setzen, hängen (put).', ex: 'Ich lege das Buch auf den Tisch. Wir gehen in die Stadt.' },
      dat: { answer: 'Dativ', why: 'A position answers "Wo?" – also when you move around inside the place. Typical verbs: liegen, stehen, sitzen, hängen (be hanging).', ex: 'Das Buch liegt auf dem Tisch. Ich laufe im Park.' },
      dat_time: { answer: 'Dativ', why: 'an, in and vor with time take the dative.', ex: 'Am Montag habe ich frei. Vor einer Woche war ich in Berlin.' },
      verb: { answer: 'Learn it with the verb', why: 'The case is fixed by the verb, not by "Wo?/Wohin?". With auf and über it is usually Akkusativ.', ex: 'Ich warte auf den Bus. Ich denke an dich. Wir sprechen über den Film.' },
    },
  },
};
