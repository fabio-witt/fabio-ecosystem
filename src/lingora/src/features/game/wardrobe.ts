/**
 * Everyone's own little pirate: looks (free to change) and clothes bought with
 * gems. Every item is drawn in SVG by components/pirate-art.tsx, keyed by its id.
 * Old item ids (from the bear's wardrobe) are kept so nobody loses a purchase.
 */
export type WardrobeSlot = 'hat' | 'glasses' | 'scarf' | 'shirt' | 'coat' | 'item' | 'bg';
export type WardrobeItem = { id: string; slot: WardrobeSlot; icon: string; name: string; price: number; color?: string; plus?: boolean; level?: number };
export type Equipped = Partial<Record<WardrobeSlot, string>>;

export const wardrobe: WardrobeItem[] = [
  // Hats
  { id: 'hat-bandana', slot: 'hat', icon: '🏴‍☠️', name: 'Red bandana', price: 0 },
  { id: 'hat-tricorn', slot: 'hat', icon: '🏴‍☠️', name: 'Pirate hat', price: 80 },
  { id: 'hat-captain', slot: 'hat', icon: '⚓', name: 'Captain’s hat', price: 220 },
  { id: 'hat-cap', slot: 'hat', icon: '🧢', name: 'Cap', price: 60 },
  { id: 'hat-bow', slot: 'hat', icon: '🎀', name: 'Bow', price: 60 },
  { id: 'hat-top', slot: 'hat', icon: '🎩', name: 'Top hat', price: 120 },
  { id: 'hat-grad', slot: 'hat', icon: '🎓', name: 'Graduation cap', price: 150 },
  { id: 'hat-crown', slot: 'hat', icon: '👑', name: 'Crown', price: 300 },
  // Eyes
  { id: 'glasses-patch', slot: 'glasses', icon: '🏴‍☠️', name: 'Eye patch', price: 50 },
  { id: 'glasses-monocle', slot: 'glasses', icon: '🧐', name: 'Monocle', price: 90 },
  { id: 'glasses-sun', slot: 'glasses', icon: '🕶️', name: 'Sunglasses', price: 100 },
  // Shirts
  { id: 'shirt-stripes-blue', slot: 'shirt', icon: '👕', name: 'Blue stripes', price: 40, color: '#2F6FB5' },
  { id: 'shirt-white', slot: 'shirt', icon: '👔', name: 'Linen shirt', price: 50, color: '#F4EEDF' },
  { id: 'shirt-black', slot: 'shirt', icon: '👕', name: 'Black shirt', price: 60, color: '#2B2B33' },
  // Coats
  { id: 'coat-brown', slot: 'coat', icon: '🧥', name: 'Leather vest', price: 120, color: '#7A4B2A' },
  { id: 'coat-navy', slot: 'coat', icon: '🧥', name: 'Navy coat', price: 180, color: '#23395D' },
  { id: 'coat-red', slot: 'coat', icon: '🧥', name: 'Captain’s coat', price: 260, color: '#A3242F' },
  // Neck
  { id: 'scarf-red', slot: 'scarf', icon: '🧣', name: 'Red scarf', price: 40, color: '#D1495B' },
  { id: 'scarf-green', slot: 'scarf', icon: '🧣', name: 'Green scarf', price: 40, color: '#2E7D32' },
  { id: 'scarf-gold', slot: 'scarf', icon: '🧣', name: 'Golden scarf', price: 90, color: '#E0A800' },
  // Companions and gear
  { id: 'item-parrot', slot: 'item', icon: '🦜', name: 'Parrot', price: 150 },
  { id: 'item-sword', slot: 'item', icon: '🗡️', name: 'Cutlass', price: 120 },
  { id: 'item-spyglass', slot: 'item', icon: '🔭', name: 'Spyglass', price: 100 },
  { id: 'item-gold', slot: 'item', icon: '💰', name: 'Bag of gold', price: 200 },
  // Backgrounds
  { id: 'bg-sea', slot: 'bg', icon: '🌊', name: 'Open sea', price: 60 },
  { id: 'bg-island', slot: 'bg', icon: '🏝️', name: 'Treasure island', price: 120 },
  { id: 'bg-sunset', slot: 'bg', icon: '🌅', name: 'Sunset', price: 120 },
  // Unlocked by reaching a player level (free).
  { id: 'hat-phones', slot: 'hat', icon: '🎧', name: 'Headphones', price: 0, level: 5 },
  { id: 'hat-flower', slot: 'hat', icon: '🌸', name: 'Flower', price: 0, level: 10 },
  { id: 'scarf-rainbow', slot: 'scarf', icon: '🧣', name: 'Rainbow scarf', price: 0, color: '#8E44AD', level: 15 },
  { id: 'glasses-goggles', slot: 'glasses', icon: '🥽', name: 'Explorer goggles', price: 0, level: 20 },
  { id: 'hat-star', slot: 'hat', icon: '⭐', name: 'Star', price: 0, level: 30 },
  // Free for GrammarBay Plus members.
  { id: 'hat-sun', slot: 'hat', icon: '👒', name: 'Sun hat', price: 0, plus: true },
  { id: 'hat-helmet', slot: 'hat', icon: '⛑️', name: 'Rescue helmet', price: 0, plus: true },
  { id: 'glasses-read', slot: 'glasses', icon: '👓', name: 'Reading glasses', price: 0, plus: true },
  { id: 'item-parrot-blue', slot: 'item', icon: '🦜', name: 'Blue parrot', price: 0, plus: true },
  { id: 'bg-ship', slot: 'bg', icon: '⛵', name: 'Pirate ship', price: 0, plus: true },
];

export const wardrobeSlots: { slot: WardrobeSlot; title: string }[] = [
  { slot: 'hat', title: 'Hats' },
  { slot: 'glasses', title: 'Eyes' },
  { slot: 'shirt', title: 'Shirts' },
  { slot: 'coat', title: 'Coats' },
  { slot: 'scarf', title: 'Scarves' },
  { slot: 'item', title: 'Companions' },
  { slot: 'bg', title: 'Backgrounds' },
];

export function wardrobeItem(id?: string) {
  return id ? wardrobe.find((item) => item.id === id) : undefined;
}

// ---------- looks (free) ----------

export type BeardStyle = 'full' | 'short' | 'moustache' | 'none';
export type PirateLook = { skin: number; hair: number; beard: BeardStyle; earring: boolean };

export const skinTones = ['#F6D2B4', '#EBB990', '#D29A6B', '#A86E45', '#704526'];
export const hairColors = ['#6B3F22', '#2A1D17', '#D9A441', '#B2482B', '#9A9A9A', '#3C6FD1'];
export const beardStyles: { id: BeardStyle; name: string }[] = [
  { id: 'full', name: 'Full beard' },
  { id: 'short', name: 'Short beard' },
  { id: 'moustache', name: 'Moustache' },
  { id: 'none', name: 'No beard' },
];

export const defaultLook: PirateLook = { skin: 1, hair: 0, beard: 'full', earring: true };
/** A new pirate starts with the free bandana. */
export const defaultEquipped: Equipped = { hat: 'hat-bandana' };
export const starterItems = ['hat-bandana'];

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

/** A stable pirate for people who never opened the wardrobe, derived from their id. */
export function outfitFromId(id: string): PirateOutfit {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  const beards: BeardStyle[] = ['full', 'short', 'moustache', 'none'];
  return {
    look: {
      skin: hash % skinTones.length,
      hair: (hash >>> 3) % (hairColors.length - 1),
      beard: beards[(hash >>> 6) % beards.length],
      earring: ((hash >>> 9) & 1) === 0,
    },
    equipped: { hat: (hash >>> 11) % 2 === 0 ? 'hat-bandana' : undefined },
  };
}
