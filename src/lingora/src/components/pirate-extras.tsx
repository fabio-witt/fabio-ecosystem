import type { ReactNode } from 'react';
import { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon, Rect, Stop } from 'react-native-svg';

import { CultureHat } from '@/components/pirate-culture';
import type { WardrobeItem } from '@/features/game/wardrobe';

/**
 * Extra pirate items drawn on top of Captain Fabio's art (components/medved.tsx):
 * more hats and glasses, gear to carry and backgrounds. These drawings use a
 * 120 × 120 box with the head at (60, 54); medved.tsx scales them onto its figure.
 */
const ink = '#2A1D17';
const gold = '#E3B341';
const goldDark = '#B98A1E';
const white = '#FFFFFF';

/** Maps the 120-box head (60, 54) onto Captain Fabio's head (60, 48). */
export const HEAD_TRANSFORM = 'translate(60 48) scale(0.86) translate(-60 -54)';

/** Sunset gradient used by the sunset background (put inside <Defs>). */
export function BackdropDefs() {
  return (
    <LinearGradient id="gb-sunset" x1="0" y1="0" x2="0" y2="1">
      <Stop offset="0" stopColor="#F79D65" />
      <Stop offset="1" stopColor="#F4D35E" />
    </LinearGradient>
  );
}

export function Backdrop({ id }: { id?: string }) {
  switch (id) {
    case 'bg-sea':
      return (
        <G>
          <Rect x="0" y="0" width="120" height="120" fill="#BFE6F5" />
          <Path d="M0 84 Q15 78 30 84 T60 84 T90 84 T120 84 L120 120 L0 120 Z" fill="#3A8DC9" />
          <Path d="M0 96 Q15 90 30 96 T60 96 T90 96 T120 96 L120 120 L0 120 Z" fill="#2B6FA6" />
          <Circle cx="100" cy="18" r="9" fill="#FFE07A" />
        </G>
      );
    case 'bg-island':
      return (
        <G>
          <Rect x="0" y="0" width="120" height="120" fill="#CDEBFA" />
          <Rect x="0" y="86" width="120" height="34" fill="#4BA3D6" />
          <Ellipse cx="60" cy="112" rx="70" ry="18" fill="#F1D28A" />
          <Path d="M104 108 Q100 80 106 58" stroke="#8A5A2B" strokeWidth="4" fill="none" />
          <Path d="M106 58 Q92 50 84 60 Q96 54 106 58 Q112 44 120 46 Q110 52 106 58 Q118 60 120 70 Q112 60 106 58 Z" fill="#2E9E4F" />
        </G>
      );
    case 'bg-sunset':
      return (
        <G>
          <Rect x="0" y="0" width="120" height="120" fill="url(#gb-sunset)" />
          <Circle cx="60" cy="96" r="30" fill="#FFD36E" opacity={0.7} />
          <Rect x="0" y="100" width="120" height="20" fill="#3B4C8C" opacity={0.6} />
        </G>
      );
    case 'bg-ship':
      return (
        <G>
          <Rect x="0" y="0" width="120" height="120" fill="#D6EEF8" />
          <Line x1="14" y1="10" x2="14" y2="100" stroke="#7A4B2A" strokeWidth="3" />
          <Path d="M16 14 Q34 30 16 48 Z" fill="#F4EEDF" />
          <Path d="M16 52 Q38 68 16 86 Z" fill="#F4EEDF" />
          <Path d="M14 10 L28 6 L14 2 Z" fill="#1F1F24" />
          <Line x1="106" y1="20" x2="106" y2="100" stroke="#7A4B2A" strokeWidth="3" />
          <Path d="M104 24 Q86 40 104 58 Z" fill="#F4EEDF" />
          <Rect x="0" y="100" width="120" height="20" fill="#7A4B2A" />
        </G>
      );
    case 'bg-night':
      return (
        <G>
          <Rect x="0" y="0" width="120" height="120" fill="#16224A" />
          {[[12, 14], [30, 30], [52, 10], [84, 22], [104, 12], [96, 40], [18, 46]].map(([x, y]) => <Circle key={`${x}${y}`} cx={x} cy={y} r="1.4" fill={white} />)}
          <Circle cx="98" cy="22" r="8" fill="#F4EEDF" />
          <Path d="M0 98 Q15 92 30 98 T60 98 T90 98 T120 98 L120 120 L0 120 Z" fill="#0E1730" />
        </G>
      );
    default:
      return null;
  }
}

export function ExtraGlasses({ id }: { id?: string }) {
  switch (id) {
    case 'glasses-sun':
      return (
        <G>
          <Rect x="39" y="46" width="18" height="12" rx="5" fill={ink} />
          <Rect x="63" y="46" width="18" height="12" rx="5" fill={ink} />
          <Path d="M57 50 L63 50" stroke={ink} strokeWidth="2.2" />
          <Path d="M42 49 L48 49" stroke={white} strokeWidth="1.4" opacity={0.6} />
        </G>
      );
    case 'glasses-read':
      return (
        <G>
          <Circle cx="48" cy="52" r="7.5" fill={white} opacity={0.2} stroke="#5A3A2A" strokeWidth="2" />
          <Circle cx="72" cy="52" r="7.5" fill={white} opacity={0.2} stroke="#5A3A2A" strokeWidth="2" />
          <Path d="M55.5 51 Q60 48 64.5 51" stroke="#5A3A2A" strokeWidth="2" fill="none" />
        </G>
      );
    case 'glasses-goggles':
      return (
        <G>
          <Rect x="30" y="48" width="60" height="6" fill="#5A3A2A" />
          <Circle cx="48" cy="51" r="8.5" fill="#8FD3F4" stroke="#C78A2C" strokeWidth="3" />
          <Circle cx="72" cy="51" r="8.5" fill="#8FD3F4" stroke="#C78A2C" strokeWidth="3" />
        </G>
      );
    default:
      return null;
  }
}

export function ExtraHat({ id }: { id?: string }): ReactNode {
  switch (id) {
    case 'hat-cap':
      return (
        <G>
          <Path d="M31 42 C31 20 45 14 60 14 C75 14 89 20 89 42 Z" fill="#2F6FB5" />
          <Path d="M60 37 L106 35 C106 42 92 45 60 42 Z" fill="#245A94" />
          <Circle cx="60" cy="15" r="2.5" fill="#245A94" />
        </G>
      );
    case 'hat-bow':
      return (
        <G>
          <Path d="M76 24 L62 14 L62 34 Z" fill="#E85A8C" />
          <Path d="M76 24 L90 14 L90 34 Z" fill="#E85A8C" />
          <Circle cx="76" cy="24" r="4" fill="#C23C6E" />
        </G>
      );
    case 'hat-top':
      return (
        <G>
          <Rect x="40" y="0" width="40" height="32" rx="2" fill="#1F1F24" />
          <Rect x="40" y="22" width="40" height="6" fill="#A3242F" />
          <Ellipse cx="60" cy="33" rx="32" ry="6" fill="#1F1F24" />
        </G>
      );
    case 'hat-grad':
      return (
        <G>
          <Path d="M36 26 L36 38 C48 33 72 33 84 38 L84 26 Z" fill="#26262E" />
          <Polygon points="60,8 104,22 60,36 16,22" fill="#1F1F24" />
          <Path d="M60 22 L96 27 L96 42" stroke={gold} strokeWidth="2" fill="none" />
          <Circle cx="96" cy="44" r="3" fill={gold} />
        </G>
      );
    case 'hat-crown':
      return (
        <G>
          <Path d="M33 38 L33 12 L46 25 L60 6 L74 25 L87 12 L87 38 Z" fill="#F2B705" stroke={goldDark} strokeWidth="1.6" />
          <Circle cx="60" cy="30" r="3.5" fill="#D1495B" />
          <Circle cx="45" cy="32" r="2.6" fill="#3C6FD1" />
          <Circle cx="75" cy="32" r="2.6" fill="#3C6FD1" />
        </G>
      );
    case 'hat-phones':
      return (
        <G>
          <Path d="M29 54 C29 18 91 18 91 54" stroke="#33333D" strokeWidth="5" fill="none" />
          <Rect x="22" y="46" width="11" height="19" rx="5" fill="#E85A5A" />
          <Rect x="87" y="46" width="11" height="19" rx="5" fill="#E85A5A" />
        </G>
      );
    case 'hat-flower':
      return (
        <G>
          {[0, 72, 144, 216, 288].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return <Circle key={angle} cx={80 + Math.cos(rad) * 6} cy={26 + Math.sin(rad) * 6} r="5" fill="#F7A1C4" />;
          })}
          <Circle cx="80" cy="26" r="4" fill="#F9D44A" />
        </G>
      );
    case 'hat-star':
      // A small star pinned at the side, so it also fits next to a hat.
      return <G transform="translate(84 10) scale(0.6) translate(-60 -16)"><Polygon points="60,0 65,12 78,12 68,20 72,32 60,25 48,32 52,20 42,12 55,12" fill="#F2B705" stroke={goldDark} strokeWidth="1.4" /></G>;
    case 'hat-sun':
      return (
        <G>
          <Ellipse cx="60" cy="36" rx="48" ry="9" fill="#E8C77A" />
          <Path d="M36 36 C36 12 84 12 84 36 Z" fill="#E8C77A" stroke="#C9A45A" strokeWidth="1" />
          <Rect x="36" y="28" width="48" height="5" fill="#D1495B" />
        </G>
      );
    case 'hat-helmet':
      return (
        <G>
          <Path d="M27 44 C27 12 93 12 93 44 Z" fill={white} stroke="#C9CED6" strokeWidth="1.5" />
          <Rect x="24" y="42" width="72" height="5" rx="2.5" fill="#E8EBF0" />
          <Path d="M60 20 L60 36 M52 28 L68 28" stroke="#D1495B" strokeWidth="5" />
        </G>
      );
    default:
      // Culture rewards (Pickelhaube, beret …) live in their own file.
      return <CultureHat id={id} />;
  }
}

export function Gear({ id }: { id?: string }) {
  switch (id) {
    case 'item-gold':
      return (
        <G>
          <Ellipse cx="98" cy="108" rx="12" ry="10" fill="#9B6A3C" />
          <Path d="M92 98 L104 98 L101 93 L95 93 Z" fill="#7A4B2A" />
          <Circle cx="85" cy="116" r="4" fill="#F2B705" stroke={goldDark} strokeWidth="1" />
          <Circle cx="111" cy="117" r="3.5" fill="#F2B705" stroke={goldDark} strokeWidth="1" />
          <Circle cx="98" cy="109" r="4.5" fill="#F2B705" stroke={goldDark} strokeWidth="1" />
          <Circle cx="98" cy="109" r="2" fill="none" stroke={goldDark} strokeWidth="0.8" />
        </G>
      );
    case 'item-map':
      return (
        <G transform="rotate(-12 98 106)">
          <Rect x="84" y="96" width="28" height="20" rx="2" fill="#F1E2B8" stroke="#B98A4A" strokeWidth="1.2" />
          <Path d="M88 112 Q94 100 100 106 T110 100" stroke="#A3242F" strokeWidth="1.4" strokeDasharray="2 2" fill="none" />
          <Path d="M106 98 L110 102 M110 98 L106 102" stroke="#A3242F" strokeWidth="1.6" />
        </G>
      );
    case 'item-lantern':
      return (
        <G>
          <Path d="M92 92 Q98 84 104 92" stroke="#3A3A44" strokeWidth="2" fill="none" />
          <Rect x="89" y="92" width="18" height="4" rx="1" fill="#3A3A44" />
          <Rect x="91" y="96" width="14" height="16" rx="2" fill="#FFD36E" stroke="#3A3A44" strokeWidth="2" />
          <Circle cx="98" cy="104" r="3.5" fill="#FF9F1C" />
          <Rect x="89" y="112" width="18" height="4" rx="1" fill="#3A3A44" />
        </G>
      );
    case 'item-compass':
      return (
        <G>
          <Circle cx="98" cy="106" r="11" fill={gold} stroke={goldDark} strokeWidth="1.6" />
          <Circle cx="98" cy="106" r="8" fill={white} />
          <Path d="M98 99 L101 106 L98 113 L95 106 Z" fill="#A3242F" />
          <Path d="M98 106 L101 106 L98 113 L95 106 Z" fill="#3A3A44" />
        </G>
      );
    case 'item-chest':
      return (
        <G>
          <Rect x="82" y="100" width="34" height="18" rx="2" fill="#8A5A2B" stroke="#5A3A1A" strokeWidth="1.2" />
          <Path d="M82 100 Q99 86 116 100 Z" fill="#9B6A3C" stroke="#5A3A1A" strokeWidth="1.2" />
          <Rect x="96" y="98" width="6" height="8" rx="1" fill={gold} />
          <Circle cx="90" cy="98" r="2.5" fill={gold} /><Circle cx="108" cy="97" r="2.5" fill={gold} />
        </G>
      );
    default:
      return null;
  }
}

/** Shirt colours: a striped sailor shirt or a plain one. */
export function shirtStyle(item?: WardrobeItem) {
  if (!item) return { base: '#F4F1EA', stripe: '#1B3A5C' as string | undefined };
  return item.art === 'stripes' ? { base: '#F4F1EA', stripe: item.color } : { base: item.color ?? '#F4F1EA', stripe: undefined };
}

const PREVIEW: Record<string, string> = {
  hat: '4 -4 112 62',
  glasses: '26 34 68 32',
  item: '78 82 42 38',
  bg: '0 0 120 120',
};

/** Shop tile for one of the extra items. */
export function ExtraPreview({ item }: { item: WardrobeItem }): ReactNode {
  if (item.slot === 'shirt') {
    const style = shirtStyle(item);
    return (
      <G>
        <Defs />
        <Ellipse cx="60" cy="60" rx="40" ry="28" fill={style.base} stroke="#D8D2C4" strokeWidth="1" />
        {style.stripe ? [44, 54, 64, 74].map((y) => <Rect key={y} x="24" y={y} width="72" height="4" fill={style.stripe} />) : null}
      </G>
    );
  }
  return (
    <G>
      <Defs><BackdropDefs /></Defs>
      {item.slot === 'hat' ? <ExtraHat id={item.id} /> : null}
      {item.slot === 'glasses' ? <ExtraGlasses id={item.id} /> : null}
      {item.slot === 'item' ? <Gear id={item.id} /> : null}
      {item.slot === 'bg' ? <Backdrop id={item.id} /> : null}
    </G>
  );
}

export function extraViewBox(slot: string) {
  return PREVIEW[slot] ?? '0 0 120 120';
}
