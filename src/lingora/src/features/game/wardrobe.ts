/**
 * Captain Fabio's pirate outfits, bought with gems.
 * Items with `art` are drawn into Captain Fabio (see components/pirate-parts.tsx);
 * older emoji items from before the pirate theme stay wearable for their owners.
 */
export type WardrobeSlot = 'hat' | 'deco' | 'glasses' | 'scarf' | 'shirt' | 'coat' | 'weapon' | 'gun' | 'pet' | 'item' | 'bg' | 'banner';
export type WardrobeItem = {
  id: string; slot: WardrobeSlot; icon: string; name: string; price: number;
  color?: string; plus?: boolean; level?: number;
  /** Drawn part (pirate theme). Without it the emoji icon sits on top of the drawing. */
  art?: string;
  /** Sold before the pirate theme: only shown to people who own it. */
  legacy?: boolean;
  /** Culture reward: free once the final exam of this course is passed. */
  course?: string;
};

/** Courses with a banner reward (all courses; a test checks the list). */
export const bannerCourses = [
  'de', 'en', 'es', 'fr', 'ru', 'pl', 'gsw', 'it', 'ga', 'pt', 'sh', 'id', 'nl', 'no', 'ar', 'zh', 'ja', 'tr', 'el', 'sv', 'sk', 'cs', 'uk', 'da', 'ro', 'ko', 'fi', 'hu', 'io', 'isv', 'crh', 'jam', 'hwc', 'nan', 'yue', 'rom', 'crs', 'pcm', 'kri', 'kea', 'hmn', 'srn', 'mfe', 'ckb', 'ps', 'ug', 'ia', 'cha', 'pdt', 'tok', 'ty', 'ay', 'pap', 'bi', 'sco', 'si', 'or', 'as', 'lo', 'km', 'my', 'ml', 'hil', 'ss', 'gu', 'te', 'kn', 'mr', 'pa', 'ta', 'ku', 'scn', 'vec', 'tk', 'ba', 'nso', 'tt', 'ts', 'lad', 'su', 'rn', 'ee', 'ny', 'lg', 'tet', 'ilo', 'bm', 'to', 'tw', 'tpi', 'fj', 'ht', 'sm', 'ln', 'om', 'tn', 'wo', 'ig', 'st', 'sn', 'jv', 'ceb', 'rw', 'so', 'xh', 'mg', 'fy', 'fo', 'ha', 'lb', 'zu', 'be', 'gl', 'mt', 'af', 'tg', 'ne', 'yo', 'mn', 'am', 'ky', 'kk', 'uz', 'eo', 'ka', 'hy', 'az', 'mk', 'ms', 'bn', 'lv', 'sq', 'ur', 'fa', 'lt', 'sl', 'th', 'tl', 'is', 'he', 'hi', 'et', 'vi', 'bg', 'sw',
  'ca', 'eu', 'cy', 'rm', 'nds', 'nap', 'sc', 'co', 'la', 'kw', 'gv', 'lld', 'fur', 'wae', 'frp', 'als', 'frr', 'hsb', 'yi',
  'csb', 'szl', 'br', 'gd', 'oc', 'ast', 'an', 'se', 'liv', 'mi', 'haw', 'qu', 'gn', 'nah', 'ain', 'chr',
  'de-dia', 'gsw-dia', 'gsw-be', 'gsw-vs', 'gsw-gr',
];

export const wardrobe: WardrobeItem[] = [
  // Hats
  // Captain Fabio wears the classic tricorn by default; every pirate owns it.
  { id: 'hat-tricorn', slot: 'hat', icon: '🏴‍☠️', name: 'Tricorn hat', price: 0, art: 'tricorn' },
  { id: 'hat-bandana-red', slot: 'hat', icon: '🏴', name: 'Red bandana', price: 40, art: 'bandana', color: '#C0392B' },
  { id: 'hat-straw', slot: 'hat', icon: '👒', name: 'Straw hat', price: 80, art: 'straw' },
  { id: 'hat-bandana-black', slot: 'hat', icon: '🏴', name: 'Black bandana', price: 60, art: 'bandana', color: '#1F2430' },
  { id: 'hat-captain', slot: 'hat', icon: '🎩', name: 'Captain’s hat', price: 250, art: 'captain' },
  { id: 'hat-pirate-crown', slot: 'hat', icon: '👑', name: 'Pirate king crown', price: 500, art: 'crown' },
  // Eyes
  { id: 'eye-patch', slot: 'glasses', icon: '🏴‍☠️', name: 'Eye patch', price: 40, art: 'patch' },
  { id: 'eye-monocle', slot: 'glasses', icon: '🧐', name: 'Golden monocle', price: 90, art: 'monocle' },
  // Neckerchiefs
  { id: 'scarf-red', slot: 'scarf', icon: '🧣', name: 'Red neckerchief', price: 40, color: '#C0392B' },
  { id: 'scarf-green', slot: 'scarf', icon: '🧣', name: 'Green neckerchief', price: 40, color: '#2E7D32' },
  { id: 'scarf-gold', slot: 'scarf', icon: '🧣', name: 'Golden neckerchief', price: 90, color: '#E0A800' },
  // Coats
  { id: 'coat-red', slot: 'coat', icon: '🧥', name: 'Red captain’s coat', price: 200, art: 'coat', color: '#A8322A' },
  { id: 'coat-navy', slot: 'coat', icon: '🧥', name: 'Navy coat', price: 200, art: 'coat', color: '#1B3A5C' },
  { id: 'coat-black', slot: 'coat', icon: '🧥', name: 'Black corsair coat', price: 280, art: 'coat', color: '#22252B' },
  { id: 'coat-gold', slot: 'coat', icon: '🧥', name: 'Golden admiral coat', price: 600, art: 'coat', color: '#C9971C' },
  // Swords
  { id: 'weapon-wood', slot: 'weapon', icon: '🗡️', name: 'Wooden sword', price: 0, art: 'wood', level: 2 },
  { id: 'weapon-cutlass', slot: 'weapon', icon: '🗡️', name: 'Cutlass', price: 150, art: 'cutlass' },
  { id: 'weapon-rapier', slot: 'weapon', icon: '🤺', name: 'Rapier', price: 220, art: 'rapier' },
  { id: 'weapon-gold', slot: 'weapon', icon: '⚔️', name: 'Golden sabre', price: 450, art: 'gold-sabre' },
  { id: 'weapon-anchor', slot: 'weapon', icon: '⚓', name: 'Anchor', price: 320, art: 'anchor' },
  // Guns
  { id: 'gun-flintlock', slot: 'gun', icon: '🔫', name: 'Flintlock pistol', price: 180, art: 'flintlock' },
  { id: 'gun-double', slot: 'gun', icon: '🔫', name: 'Double-barrel pistol', price: 300, art: 'double' },
  { id: 'gun-blunderbuss', slot: 'gun', icon: '🔫', name: 'Blunderbuss', price: 360, art: 'blunderbuss' },
  { id: 'gun-musket', slot: 'gun', icon: '🔫', name: 'Musket', price: 420, art: 'musket' },
  { id: 'gun-spyglass', slot: 'gun', icon: '🔭', name: 'Spyglass', price: 140, art: 'spyglass' },
  // Parrots
  { id: 'pet-parrot', slot: 'pet', icon: '🦜', name: 'Green parrot', price: 250, art: 'parrot', color: '#2FA34A' },
  { id: 'pet-macaw', slot: 'pet', icon: '🦜', name: 'Red macaw', price: 320, art: 'parrot', color: '#D63C2F' },
  { id: 'pet-blue', slot: 'pet', icon: '🦜', name: 'Blue parrot', price: 380, art: 'parrot', color: '#2D7FD3' },
  // Unlocked by reaching a player level (free).
  { id: 'scarf-rainbow', slot: 'scarf', icon: '🧣', name: 'Rainbow neckerchief', price: 0, color: '#8E44AD', level: 15 },
  { id: 'hat-skull', slot: 'hat', icon: '☠️', name: 'Skull bandana', price: 0, art: 'skull', level: 10 },
  { id: 'pet-gold-parrot', slot: 'pet', icon: '🦜', name: 'Golden parrot', price: 0, art: 'parrot', color: '#E0A800', level: 30 },
  // Free for GrammarBay Plus members.
  { id: 'coat-plus', slot: 'coat', icon: '🧥', name: 'Plus captain’s coat', price: 0, art: 'coat', color: '#3FA7D6', plus: true },
  { id: 'weapon-plus', slot: 'weapon', icon: '⚔️', name: 'Diamond sabre', price: 0, art: 'diamond-sabre', plus: true },
  { id: 'pet-plus', slot: 'pet', icon: '🦜', name: 'Rainbow parrot', price: 0, art: 'parrot', color: '#8E44AD', plus: true },
  { id: 'coat-plus-gold', slot: 'coat', icon: '🧥', name: 'Golden captain’s coat', price: 0, art: 'coat', color: '#D4A017', plus: true },
  { id: 'coat-plus-royal', slot: 'coat', icon: '🧥', name: 'Royal purple coat', price: 0, art: 'coat', color: '#6C3483', plus: true },
  { id: 'pet-plus-snow', slot: 'pet', icon: '🦜', name: 'Snow-white parrot', price: 0, art: 'parrot', color: '#ECF0F1', plus: true },
  { id: 'shirt-plus-lagoon', slot: 'shirt', icon: '👕', name: 'Lagoon stripes', price: 0, art: 'stripes', color: '#17A589', plus: true },
  { id: 'scarf-plus-seaglass', slot: 'scarf', icon: '🧣', name: 'Sea-glass neckerchief', price: 0, color: '#48C9B0', plus: true },
  // More hats and glasses (drawn by components/pirate-extras.tsx). Ids from
  // before the pirate theme are kept, so earlier purchases stay valid.
  { id: 'hat-cap', slot: 'hat', icon: '🧢', name: 'Cap', price: 60, art: 'extra' },
  { id: 'hat-bow', slot: 'deco', icon: '🎀', name: 'Bow', price: 60, art: 'extra' },
  { id: 'hat-top', slot: 'hat', icon: '🎩', name: 'Top hat', price: 120, art: 'extra' },
  { id: 'hat-grad', slot: 'hat', icon: '🎓', name: 'Graduation cap', price: 150, art: 'extra' },
  { id: 'hat-crown', slot: 'hat', icon: '👑', name: 'Golden crown', price: 300, art: 'extra' },
  { id: 'hat-phones', slot: 'deco', icon: '🎧', name: 'Headphones', price: 0, art: 'extra', level: 5 },
  { id: 'hat-flower', slot: 'deco', icon: '🌸', name: 'Flower', price: 0, art: 'extra', level: 10 },
  { id: 'hat-star', slot: 'deco', icon: '⭐', name: 'Star', price: 0, art: 'extra', level: 30 },
  { id: 'hat-sun', slot: 'hat', icon: '👒', name: 'Sun hat', price: 0, art: 'extra', plus: true },
  { id: 'hat-helmet', slot: 'hat', icon: '⛑️', name: 'Rescue helmet', price: 0, art: 'extra', plus: true },
  { id: 'glasses-sun', slot: 'glasses', icon: '🕶️', name: 'Sunglasses', price: 100, art: 'extra' },
  { id: 'glasses-goggles', slot: 'glasses', icon: '🥽', name: 'Explorer goggles', price: 0, art: 'extra', level: 20 },
  { id: 'glasses-read', slot: 'glasses', icon: '👓', name: 'Reading glasses', price: 0, art: 'extra', plus: true },
  // Shirts under the coat (the navy-striped sailor shirt is worn without one).
  { id: 'shirt-stripes-red', slot: 'shirt', icon: '👕', name: 'Red stripes', price: 40, art: 'stripes', color: '#C0392B' },
  { id: 'shirt-stripes-green', slot: 'shirt', icon: '👕', name: 'Green stripes', price: 40, art: 'stripes', color: '#2E7D32' },
  { id: 'shirt-white', slot: 'shirt', icon: '👔', name: 'Linen shirt', price: 50, color: '#FBF7EE' },
  { id: 'shirt-black', slot: 'shirt', icon: '👕', name: 'Black shirt', price: 60, color: '#2B2B33' },
  { id: 'shirt-blue', slot: 'shirt', icon: '👕', name: 'Sky blue shirt', price: 60, color: '#5DADE2' },
  { id: 'shirt-gold', slot: 'shirt', icon: '👕', name: 'Golden stripes', price: 180, art: 'stripes', color: '#E0A800' },
  // Gear to carry.
  { id: 'item-map', slot: 'item', icon: '🗺️', name: 'Treasure map', price: 120, art: 'extra' },
  { id: 'item-lantern', slot: 'item', icon: '🏮', name: 'Lantern', price: 140, art: 'extra' },
  { id: 'item-compass', slot: 'item', icon: '🧭', name: 'Compass', price: 160, art: 'extra' },
  { id: 'item-gold', slot: 'item', icon: '💰', name: 'Bag of gold', price: 200, art: 'extra' },
  { id: 'item-chest', slot: 'item', icon: '🧰', name: 'Treasure chest', price: 350, art: 'extra' },
  // Backgrounds behind your pirate (also in your profile picture).
  { id: 'bg-sea', slot: 'bg', icon: '🌊', name: 'Open sea', price: 60, art: 'extra' },
  { id: 'bg-island', slot: 'bg', icon: '🏝️', name: 'Treasure island', price: 120, art: 'extra' },
  { id: 'bg-sunset', slot: 'bg', icon: '🌅', name: 'Sunset', price: 120, art: 'extra' },
  { id: 'bg-night', slot: 'bg', icon: '🌙', name: 'Starry night', price: 150, art: 'extra' },
  { id: 'bg-ship', slot: 'bg', icon: '⛵', name: 'On deck', price: 0, art: 'extra', plus: true },
  // Culture rewards: typical headwear of the language's culture, earned with the
  // course's final exam (drawn by components/pirate-culture.tsx).
  ...([
    ['de', '🪖', 'Pickelhaube'], ['en', '🎩', 'Bowler hat'], ['es', '🤠', 'Cordobés hat'], ['fr', '🧢', 'Beret'],
    ['it', '👒', 'Gondolier’s hat'], ['ru', '🧢', 'Ushanka'], ['pl', '🎩', 'Highlander hat'], ['gsw', '🧢', 'Edelweiss cap'],
    ['nl', '👑', 'Orange crown'], ['no', '⛑️', 'Nordic helmet'], ['sv', '🌼', 'Midsummer flower crown'], ['tr', '🎩', 'Fez'],
    ['el', '🧢', 'Fisherman’s cap'], ['ja', '🎌', 'Hachimaki headband'], ['zh', '👒', 'Bamboo hat'], ['pt', '🧢', 'Campino cap'],
    ['id', '🎩', 'Peci'], ['sh', '🧢', 'Lika cap'], ['ga', '🧢', 'Flat cap'], ['gd', '🧢', 'Tam o’ shanter'],
  ] as const).map(([course, icon, name]): WardrobeItem => ({ id: `culture-${course}`, slot: 'hat', icon, name, price: 0, art: 'extra', course })),
  // Every course also gives its banner: the language's own flag on a pole.
  ...bannerCourses.map((course): WardrobeItem => ({ id: `banner-${course}`, slot: 'banner', icon: '🚩', name: 'Banner', price: 0, course })),
];

export function wardrobeItem(id?: string) {
  return id ? wardrobe.find((item) => item.id === id) : undefined;
}

export type Equipped = Partial<Record<WardrobeSlot, string>>;

/** Shop shelves in display order. */
export const wardrobeSlots: { slot: WardrobeSlot; title: string }[] = [
  { slot: 'hat', title: '🏴‍☠️ Hats' },
  // Small extras worn together with any hat (flower, bow, star, headphones).
  { slot: 'deco', title: '✨ Accessories' },
  { slot: 'weapon', title: '⚔️ Swords' },
  { slot: 'gun', title: '🔫 Pistols & muskets' },
  { slot: 'pet', title: '🦜 Parrots' },
  { slot: 'coat', title: '🧥 Coats' },
  { slot: 'shirt', title: '👕 Shirts' },
  { slot: 'glasses', title: '👓 Eye patches & glasses' },
  { slot: 'scarf', title: '🧣 Neckerchiefs' },
  { slot: 'item', title: '🧭 Gear' },
  { slot: 'bg', title: '🌅 Backgrounds' },
];

// ---------- looks (free) ----------
// Everyone's pirate is drawn like Captain Fabio (components/medved.tsx), with
// their own skin, hair, beard and earring and the items they wear.

export type BeardStyle = 'full' | 'short' | 'moustache' | 'none';
export type PirateLook = { skin: number; hair: number; beard: BeardStyle; earring: boolean };

export const skinTones = ['#F3D2B8', '#EBB990', '#D29A6B', '#A86E45', '#704526'];
export const hairColors = ['#6B4226', '#2A1D17', '#D9A441', '#B2482B', '#9A9A9A', '#3C6FD1'];
export const beardStyles: { id: BeardStyle; name: string }[] = [
  { id: 'none', name: 'No beard' },
  { id: 'short', name: 'Short beard' },
  { id: 'full', name: 'Full beard' },
  { id: 'moustache', name: 'Moustache' },
];

/** Captain Fabio's own look: beardless, brown hair, a golden earring. */
export const defaultLook: PirateLook = { skin: 0, hair: 0, beard: 'none', earring: true };
/** Every pirate owns the tricorn; it is worn when no other hat is chosen. */
export const defaultEquipped: Equipped = {};
export const starterItems: string[] = [];

/** What others see: only looks and item ids, never gems or progress. */
export type PirateOutfit = { look: PirateLook; equipped: Equipped };

const knownSlots = new Set<string>(wardrobe.map((item) => item.slot));

/** Keeps only valid values, so a damaged or foreign record still draws. */
export function cleanOutfit(raw: unknown): PirateOutfit | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as { look?: Partial<PirateLook>; equipped?: Record<string, unknown> };
  const look = value.look ?? {};
  const equipped: Equipped = {};
  for (const [slot, id] of Object.entries(value.equipped ?? {})) {
    const item = typeof id === 'string' ? wardrobeItem(id) : undefined;
    if (knownSlots.has(slot) && item && item.slot === slot) equipped[slot as WardrobeSlot] = id as string;
  }
  Object.assign(equipped, normalizeEquipped(equipped));
  return {
    look: {
      skin: clampIndex(look.skin, skinTones.length, defaultLook.skin),
      hair: clampIndex(look.hair, hairColors.length, defaultLook.hair),
      beard: beardStyles.some((b) => b.id === look.beard) ? (look.beard as BeardStyle) : defaultLook.beard,
      earring: typeof look.earring === 'boolean' ? look.earring : defaultLook.earring,
    },
    equipped,
  };
}

function clampIndex(value: unknown, length: number, fallback: number) {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < length ? value : fallback;
}

/** A stable pirate for people who never opened the shop, derived from their id. */
export function outfitFromId(id: string): PirateOutfit {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  const beards: BeardStyle[] = ['none', 'short', 'full', 'moustache'];
  const hats = ['hat-tricorn', 'hat-bandana-red', 'hat-straw', 'hat-bandana-black'];
  return {
    look: {
      skin: hash % skinTones.length,
      hair: (hash >>> 3) % (hairColors.length - 1),
      beard: beards[(hash >>> 6) % beards.length],
      earring: ((hash >>> 9) & 1) === 0,
    },
    equipped: { hat: hats[(hash >>> 11) % hats.length] },
  };
}

/**
 * Items that moved to another slot (flower, bow, star and headphones used to
 * be hats and are now accessories worn with a hat) go to their new slot.
 */
export function normalizeEquipped(equipped: Equipped): Equipped {
  const result: Equipped = { ...equipped };
  for (const [slot, id] of Object.entries(equipped)) {
    const item = typeof id === 'string' ? wardrobeItem(id) : undefined;
    if (!item || item.slot === slot) continue;
    delete result[slot as WardrobeSlot];
    if (!result[item.slot]) result[item.slot] = item.id;
  }
  return result;
}
