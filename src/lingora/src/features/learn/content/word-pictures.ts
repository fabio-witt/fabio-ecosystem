// Pictures for concrete words, keyed by the English meaning used in the
// vocabulary themes. Only words a picture shows without doubt are listed, so
// "Which word is this? 🍞" has exactly one right answer.

export const wordPictures: Readonly<Record<string, string>> = {
  // food and drink
  bread: '🍞', cheese: '🧀', milk: '🥛', egg: '🥚', meat: '🥩', fish: '🐟', chicken: '🍗', potato: '🥔',
  rice: '🍚', pasta: '🍝', tomato: '🍅', cucumber: '🥒', carrot: '🥕', onion: '🧅', garlic: '🧄', apple: '🍎',
  fruit: '🍇', vegetables: '🥦', butter: '🧈', soup: '🍲', cake: '🎂', coffee: '☕', tea: '🍵', juice: '🧃',
  beer: '🍺', wine: '🍷', water: '💧', bottle: '🍾', salt: '🧂', breakfast: '🥐',
  // home
  house: '🏠', key: '🔑', door: '🚪', window: '🪟', chair: '🪑', bed: '🛏️', bathroom: '🛁', stairs: '🪜',
  elevator: '🛗', garden: '🌷',
  // travel and city
  train: '🚆', tram: '🚋', car: '🚗', bus: '🚌', subway: '🚇', taxi: '🚕', bicycle: '🚲', motorcycle: '🏍️',
  airplane: '✈️', plane: '✈️', airport: '🛫', ticket: '🎫', passport: '🛂', suitcase: '🧳',
  map: '🗺️', hotel: '🏨', hospital: '🏥', pharmacy: '💊', police: '👮', bank: '🏦', 'post office': '🏤',
  school: '🏫', library: '📚', museum: '🏛️', cinema: '🎬', lake: '🏞️', park: '🌳', supermarket: '🛒', 'fire brigade': '🚒',
  ambulance: '🚑', fire: '🔥', thief: '🦹',
  // people and family
  mother: '👩', father: '👨', child: '🧒', baby: '👶', grandmother: '👵', grandfather: '👴', family: '👪',
  doctor: '🧑‍⚕️', teacher: '🧑‍🏫', boy: '👦', girl: '👧', 
  // school, work, tech
  book: '📖', notebook: '📓', pen: '🖊️', pencil: '✏️', paper: '📄', email: '📧', phone: '📞', computer: '💻',
  smartphone: '📱', keyboard: '⌨️', mouse: '🖱️', printer: '🖨️', camera: '📷', headphones: '🎧',
  microphone: '🎤', battery: '🔋', newspaper: '📰', radio: '📻', television: '📺',
  // body
  eye: '👁️', ear: '👂', nose: '👃', mouth: '👄', tooth: '🦷', hand: '✋', leg: '🦵', arm: '💪', foot: '🦶',
  // clothes
  'T-shirt': '👕', shirt: '👔', dress: '👗', trousers: '👖', shoe: '👞', sneaker: '👟', boot: '🥾',
  sock: '🧦', hat: '🎩', cap: '🧢', coat: '🧥',
  // nature and weather
  sun: '☀️', moon: '🌙', star: '⭐', cloud: '☁️', rain: '🌧️', snow: '❄️', wind: '💨', storm: '⛈️',
  fog: '🌫️', forest: '🌲', ocean: '🌊',
  // animals
  dog: '🐕', cat: '🐈', bird: '🐦', horse: '🐎', cow: '🐄', pig: '🐖', sheep: '🐑', goat: '🐐', duck: '🦆',
  rabbit: '🐇', lion: '🦁', tiger: '🐅', bear: '🐻', wolf: '🐺', fox: '🦊', deer: '🦌',
  // sport and celebrations
  football: '⚽', basketball: '🏀', tennis: '🎾', volleyball: '🏐', swimming: '🏊', cycling: '🚴', skiing: '⛷️',
  climbing: '🧗', yoga: '🧘', present: '🎁', candle: '🕯️', fireworks: '🎆', Christmas: '🎄', music: '🎵',
  money: '💰', coin: '🪙', banknote: '💵', card: '💳', wedding: '💒', party: '🎉',
};

/** The picture for a word's English meaning, if there is one. */
export function pictureFor(meaning: string) {
  const key = meaning.replace(/\s*\(.*\)$/, '').trim();
  return wordPictures[key] ?? wordPictures[key.toLowerCase()];
}
