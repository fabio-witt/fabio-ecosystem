/**
 * Captain Fabio's pirate outfit, drawn in the bear's 120 × 120 drawing space
 * (head centre 60/48, paws at 34/98 and 86/98, raised paws at 18/60 and 102/60).
 * Swords and guns are drawn around the origin (the grip) and placed in a paw.
 */
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';

import type { WardrobeItem } from '@/features/game/wardrobe';
import { ExtraPreview, extraViewBox, shirtStyle } from '@/components/pirate-extras';

export const GOLD = '#E0A800';
const GOLD_DARK = '#B98A00';
const WOOD = '#7A4A24';
const METAL = '#4A4F57';
const STEEL = '#D5DCE3';
const STEEL_EDGE = '#8A949E';
const INK = '#1F2430';

/** Darker (amount < 0) or lighter version of a #rrggbb colour. */
export function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c + (amount < 0 ? c : 255 - c) * amount)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// ---------------------------------------------------------------- Hats

export function HatArt({ item }: { item: WardrobeItem }) {
  switch (item.art) {
    case 'bandana': return <Bandana color={item.color ?? '#C0392B'} />;
    case 'skull': return <Bandana color={INK} skull />;
    case 'tricorn': return <Tricorn />;
    case 'captain': return <Tricorn feather />;
    case 'straw':
      return (
        <G>
          <Path d="M34 27 C34 3 86 3 86 27 Z" fill="#EBCD80" />
          <Path d="M34 21 C50 17 70 17 86 21 L86 26 C70 22 50 22 34 26 Z" fill="#C0392B" />
          <Ellipse cx="60" cy="28" rx="48" ry="9" fill="#E3C16F" />
          <Ellipse cx="60" cy="27" rx="40" ry="5" fill="#D4AE58" opacity={0.6} />
        </G>
      );
    case 'crown':
      return (
        <G>
          <Path d="M28 26 L32 -6 L46 9 L60 -12 L74 9 L88 -6 L92 26 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" strokeLinejoin="round" />
          <Rect x="28" y="20" width="64" height="7" rx="2" fill={GOLD_DARK} />
          <Circle cx="60" cy="10" r="3.5" fill="#D63C2F" />
          <Circle cx="44" cy="17" r="2.6" fill="#2D7FD3" />
          <Circle cx="76" cy="17" r="2.6" fill="#2FA34A" />
          <Circle cx="32" cy="-6" r="2.2" fill={GOLD} />
          <Circle cx="60" cy="-12" r="2.4" fill={GOLD} />
          <Circle cx="88" cy="-6" r="2.2" fill={GOLD} />
        </G>
      );
    default: return null;
  }
}

/** The default look: a red bandana. Ears are drawn again on top so they peek out. */
export function Bandana({ color = '#C0392B', skull = false }: { color?: string; skull?: boolean }) {
  const dark = shade(color, -0.3);
  return (
    <G>
      <Path d="M23 42 C22 14 40 7 60 7 C80 7 98 14 97 42 C84 33 72 30 60 30 C48 30 36 33 23 42 Z" fill={color} />
      {skull ? (
        <G>
          <Path d="M50 26 L70 14 M50 14 L70 26" stroke="#F4F1EA" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="60" cy="18" r="6.5" fill="#F4F1EA" />
          <Circle cx="57.5" cy="17.5" r="1.6" fill={INK} />
          <Circle cx="62.5" cy="17.5" r="1.6" fill={INK} />
        </G>
      ) : (
        <G fill="#FFFFFF" opacity={0.9}>
          <Circle cx="40" cy="22" r="2" />
          <Circle cx="60" cy="15" r="2" />
          <Circle cx="80" cy="22" r="2" />
          <Circle cx="50" cy="27" r="1.6" />
          <Circle cx="70" cy="27" r="1.6" />
        </G>
      )}
      <Circle cx="98" cy="38" r="5" fill={dark} />
      <Path d="M100 37 L115 44 L109 49 Z" fill={color} />
      <Path d="M100 40 L110 56 L104 58 Z" fill={dark} />
    </G>
  );
}

/**
 * The classic pirate tricorn: a dark crown, the brim turned up on three sides
 * with a golden braid, and a skull with crossed bones on the front.
 */
function Tricorn({ feather = false }: { feather?: boolean }) {
  const felt = '#2A303C';
  const feltLight = '#3B4354';
  const bone = '#F4F1EA';
  const boneShade = '#D9D2C3';
  return (
    <G>
      {feather ? <Path d="M84 4 C94 -18 112 -18 119 -11 C106 -10 98 -2 92 12 Z" fill="#C0392B" /> : null}
      {/* Crown with a soft highlight */}
      <Path d="M30 34 C30 4 44 -8 60 -8 C76 -8 90 4 90 34 Z" fill={felt} />
      <Path d="M38 22 C38 8 46 -2 56 -4 C48 3 45 12 45 22 Z" fill={feltLight} opacity={0.85} />
      {/* Brim turned up left and right */}
      <Path d="M3 12 C10 3 25 1 35 6 L45 25 C30 27 14 23 3 12 Z" fill={INK} />
      <Path d="M117 12 C110 3 95 1 85 6 L75 25 C90 27 106 23 117 12 Z" fill={INK} />
      {/* Front brim dipping to a point */}
      <Path d="M3 12 C14 22 30 26 45 24 C52 23 56 30 60 36 C64 30 68 23 75 24 C90 26 106 22 117 12 C113 27 100 35 86 35 C76 35 68 37 60 41 C52 37 44 35 34 35 C20 35 7 27 3 12 Z" fill={INK} />
      {/* Golden braid along every edge */}
      <Path d="M3 12 C10 3 25 1 35 6 M117 12 C110 3 95 1 85 6" stroke={GOLD} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <Path d="M3 12 C14 22 30 26 45 24 C52 23 56 30 60 36 C64 30 68 23 75 24 C90 26 106 22 117 12" stroke={GOLD} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {feather ? <Rect x="31" y="19" width="58" height="3.5" rx="1.75" fill={GOLD} /> : null}
      {/* Crossed bones behind the skull */}
      <Path d="M50 4 L70 22 M70 4 L50 22" stroke={bone} strokeWidth="2.6" strokeLinecap="round" />
      {[[49, 3], [51.5, 2.2], [71, 3], [68.5, 2.2], [49, 23], [51.5, 23.8], [71, 23], [68.5, 23.8]].map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" fill={bone} />
      ))}
      {/* Skull: round cranium, jaw, dark eye sockets, nose and teeth */}
      <Circle cx="60" cy="11" r="6.6" fill={bone} />
      <Rect x="55.6" y="13.5" width="8.8" height="6" rx="2" fill={bone} />
      <Path d="M54 13 C55 17 65 17 66 13" stroke={boneShade} strokeWidth="0.8" fill="none" />
      <Ellipse cx="57.4" cy="11.4" rx="2" ry="2.2" fill={INK} />
      <Ellipse cx="62.6" cy="11.4" rx="2" ry="2.2" fill={INK} />
      <Path d="M60 13.6 L58.9 15.6 L61.1 15.6 Z" fill={INK} />
      <Path d="M57.8 17.2 V19.2 M60 17.2 V19.4 M62.2 17.2 V19.2" stroke={INK} strokeWidth="0.7" strokeLinecap="round" />
    </G>
  );
}

// ---------------------------------------------------------------- Eyes

export function EyeArt({ item, left = [50, 47], right = [70, 47] }: { item: WardrobeItem; left?: [number, number]; right?: [number, number] }) {
  if (item.art === 'patch') {
    return (
      <G>
        <Path d={`M${left[0] - 16} ${left[1] - 6} C${left[0]} ${left[1] - 4} ${right[0]} ${right[1] - 10} ${right[0] + 16} ${right[1] - 14}`} stroke="#141414" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <Ellipse cx={left[0]} cy={left[1]} rx="7.5" ry="6.8" fill="#141414" />
      </G>
    );
  }
  if (item.art === 'monocle') {
    return (
      <G>
        <Circle cx={right[0]} cy={right[1]} r="7" fill="#FFFFFF" fillOpacity={0.15} stroke={GOLD} strokeWidth="2.2" />
        <Path d={`M${right[0] + 6} ${right[1] + 4} C${right[0] + 13} ${right[1] + 16} ${right[0] + 9} ${right[1] + 26} ${right[0] + 3} ${right[1] + 32}`} stroke={GOLD} strokeWidth="1.4" fill="none" />
      </G>
    );
  }
  return null;
}

// ---------------------------------------------------------------- Body

/** Striped sailor shirt (default) or a captain's coat. */
export function BodyArt({ coat, id, shirt }: { coat?: WardrobeItem; id: string; shirt?: WardrobeItem }) {
  if (coat?.art === 'coat') {
    const color = coat.color ?? '#A8322A';
    const dark = shade(color, -0.3);
    return (
      <G>
        <Ellipse cx="60" cy="98" rx="31" ry="21" fill={color} />
        <Path d="M60 82 L52 106 L60 112 L68 106 Z" fill="#F4EBDD" />
        <Path d="M60 82 L44 113 L38 90 Z" fill={dark} />
        <Path d="M60 82 L76 113 L82 90 Z" fill={dark} />
        <Path d="M60 82 L44 113 M60 82 L76 113" stroke={GOLD} strokeWidth="1.4" />
        <G fill={GOLD}>
          <Circle cx="49" cy="97" r="1.9" />
          <Circle cx="71" cy="97" r="1.9" />
          <Circle cx="47" cy="105" r="1.9" />
          <Circle cx="73" cy="105" r="1.9" />
        </G>
      </G>
    );
  }
  const clip = `shirt-${id}`;
  const style = shirtStyle(shirt);
  return (
    <G>
      <Defs>
        <ClipPath id={clip}><Ellipse cx="60" cy="98" rx="30" ry="20" /></ClipPath>
      </Defs>
      <Ellipse cx="60" cy="98" rx="30" ry="20" fill={style.base} />
      {style.stripe ? (
        <G clipPath={`url(#${clip})`} fill={style.stripe}>
          {[84, 92, 100, 108, 116].map((y) => <Rect key={y} x="28" y={y} width="64" height="4" />)}
        </G>
      ) : null}
    </G>
  );
}

// ---------------------------------------------------------------- Swords

export function WeaponArt({ item }: { item: WardrobeItem }) {
  const grip = (
    <G>
      <Rect x="-2" y="0" width="4" height="9" rx="1.5" fill="#6B3E1E" />
      <Circle cx="0" cy="10" r="2.2" fill={GOLD} />
    </G>
  );
  const curved = (fill: string, edge: string) => (
    <G>
      <Path d="M-2.6 -1 C-4 -18 -2 -32 6 -46 C4 -30 3.6 -16 2.6 -1 Z" fill={fill} stroke={edge} strokeWidth="0.8" />
      <Path d="M-7.5 -1 Q0 4 7.5 -1" stroke={GOLD} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {grip}
    </G>
  );
  switch (item.art) {
    case 'cutlass': return curved(STEEL, STEEL_EDGE);
    case 'gold-sabre': return curved('#F2C230', GOLD_DARK);
    case 'diamond-sabre': return curved('#9FE3FF', '#3FA7D6');
    case 'rapier':
      return (
        <G>
          <Path d="M-1 -1 L-0.5 -52 L0.5 -52 L1 -1 Z" fill={STEEL} stroke={STEEL_EDGE} strokeWidth="0.6" />
          <Circle cx="0" cy="-2" r="5.5" stroke={GOLD} strokeWidth="1.7" fill="none" />
          <Path d="M-6 -2 L6 -2" stroke={GOLD} strokeWidth="1.7" />
          {grip}
        </G>
      );
    case 'wood':
      return (
        <G>
          <Rect x="-3" y="-38" width="6" height="38" rx="2.5" fill="#B07A45" stroke="#7A5032" strokeWidth="1" />
          <Rect x="-7" y="-2" width="14" height="3.5" rx="1.5" fill="#7A5032" />
          {grip}
        </G>
      );
    case 'anchor':
      return (
        <G>
          <Rect x="-2" y="-40" width="4" height="46" rx="1.5" fill="#5B6470" />
          <Circle cx="0" cy="-44" r="4.2" stroke="#5B6470" strokeWidth="2.4" fill="none" />
          <Rect x="-10" y="-34" width="20" height="3.4" rx="1.5" fill="#5B6470" />
          <Path d="M-15 0 Q0 16 15 0" stroke="#5B6470" strokeWidth="4" fill="none" strokeLinecap="round" />
          <Path d="M-18 -3 L-12 3 L-17 6 Z M18 -3 L12 3 L17 6 Z" fill="#5B6470" />
        </G>
      );
    default: return null;
  }
}

// ---------------------------------------------------------------- Guns

export function GunArt({ item }: { item: WardrobeItem }) {
  const pistolGrip = <Path d="M-3 8 C-5 2 -4 -3 0 -5 L8 -5 L6 1 C3 2 1 5 1 9 Z" fill={WOOD} />;
  switch (item.art) {
    case 'flintlock':
      return (
        <G>
          <Rect x="6" y="-8" width="22" height="4.2" rx="1.6" fill={METAL} />
          <Rect x="26" y="-8.7" width="2.6" height="5.6" fill={GOLD} />
          <Path d="M4 -6 L2 -11 L5.5 -11 L7 -6 Z" fill={METAL} />
          {pistolGrip}
        </G>
      );
    case 'double':
      return (
        <G>
          <Rect x="6" y="-11" width="22" height="3.6" rx="1.4" fill={METAL} />
          <Rect x="6" y="-7" width="22" height="3.6" rx="1.4" fill={METAL} />
          <Rect x="26" y="-11.6" width="2.6" height="8.8" fill={GOLD} />
          <Path d="M4 -8 L2 -14 L5.5 -14 L7 -8 Z" fill={METAL} />
          {pistolGrip}
        </G>
      );
    case 'blunderbuss':
      return (
        <G>
          <Path d="M8 -6.5 L28 -7.5 L34 -13 L34 3 L28 -2.5 L8 -2 Z" fill="#B8862B" stroke="#8A6420" strokeWidth="0.8" />
          <Path d="M-12 7 L-2 -3 L9 -6 L9 -1 L0 5 Z" fill={WOOD} />
        </G>
      );
    case 'musket':
      return (
        <G>
          <Path d="M-14 6 L-3 -3 L10 -5.5 L10 -1.5 L-2 6 Z" fill={WOOD} />
          <Rect x="9" y="-6.2" width="32" height="3.4" rx="1.2" fill={METAL} />
          <Path d="M12 -1.6 L38 -2.6" stroke={WOOD} strokeWidth="1.4" />
        </G>
      );
    case 'spyglass':
      return (
        <G>
          <Rect x="-2" y="-6" width="12" height="6" rx="1.5" fill="#6B3E1E" />
          <Rect x="9" y="-7" width="12" height="8" rx="1.5" fill="#B8862B" />
          <Rect x="20" y="-8" width="8" height="10" rx="1.5" fill="#D4A23C" />
          <Ellipse cx="28" cy="-3" rx="1.6" ry="5" fill="#9FD3F0" />
        </G>
      );
    default: return null;
  }
}

// ---------------------------------------------------------------- Parrot

export function PetArt({ item }: { item: WardrobeItem }) {
  const color = item.color ?? '#2FA34A';
  const dark = shade(color, -0.3);
  const light = shade(color, 0.35);
  return (
    <G>
      <Path d="M1 8 L5 23 L-2 21 Z" fill={dark} />
      <Ellipse cx="0" cy="0" rx="7.5" ry="10.5" fill={color} />
      <Ellipse cx="2.5" cy="2" rx="4.5" ry="7.5" fill={dark} />
      <Circle cx="-1" cy="-11" r="6.5" fill={color} />
      <Ellipse cx="-2" cy="-8" rx="3.5" ry="2.5" fill={light} />
      <Circle cx="-3" cy="-12.5" r="2" fill="#FFFFFF" />
      <Circle cx="-3.4" cy="-12.5" r="1.1" fill="#141414" />
      <Path d="M-6 -11.5 C-12 -10.5 -12 -4.5 -7.5 -5.5 Z" fill="#F2B705" />
      <Path d="M-3 9 L-4 12 M2 9 L3 12" stroke="#7A5032" strokeWidth="1.4" strokeLinecap="round" />
    </G>
  );
}

// ---------------------------------------------------------------- Shop preview

const PREVIEW: Record<string, string> = {
  hat: '4 -18 112 64',
  glasses: '30 28 60 34',
  scarf: '28 74 64 32',
  coat: '26 74 68 48',
  weapon: '-22 -56 44 70',
  gun: '-16 -18 60 30',
  pet: '-16 -20 28 46',
};

/** One outfit piece on its own, for the shop tiles. */
export function PartPreview({ item, size = 48 }: { item: WardrobeItem; size?: number }) {
  if (item.art === 'extra' || item.slot === 'shirt') {
    return (
      <Svg width={size} height={size} viewBox={extraViewBox(item.slot)} accessible={false}>
        <ExtraPreview item={item} />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox={PREVIEW[item.slot]} accessible={false}>
      {item.slot === 'hat' ? <HatArt item={item} /> : null}
      {item.slot === 'glasses' ? <EyeArt item={item} /> : null}
      {item.slot === 'scarf' ? (
        <G>
          <Path d="M32 78 Q60 90 88 78 L88 86 Q60 98 32 86 Z" fill={item.color} />
          <Path d="M74 86 L81 102 L71 102 L68 88 Z" fill={shade(item.color ?? '#C0392B', -0.25)} />
        </G>
      ) : null}
      {item.slot === 'coat' ? <BodyArt coat={item} id={`p-${item.id}`} /> : null}
      {item.slot === 'weapon' ? <WeaponArt item={item} /> : null}
      {item.slot === 'gun' ? <GunArt item={item} /> : null}
      {item.slot === 'pet' ? <PetArt item={item} /> : null}
    </Svg>
  );
}
