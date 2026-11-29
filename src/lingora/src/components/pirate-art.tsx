import { useId, type ReactNode } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon, Rect, Stop } from 'react-native-svg';

import { hairColors, skinTones, wardrobeItem, type PirateOutfit } from '@/features/game/wardrobe';

const ink = '#2A1D17';
const gold = '#E3B341';
const goldDark = '#B98A1E';
const white = '#FFFFFF';
const blush = '#F29A8E';
const defaultShirt = '#C8323C';

/**
 * A pirate drawn in SVG from an outfit. Pure drawing without animation, so it
 * can be used for the big animated pirate and for small profile pictures alike.
 */
export function PirateArt({ outfit, size, mood = 'happy', label }: {
  outfit: PirateOutfit;
  size: number;
  mood?: 'happy' | 'cheer' | 'sad';
  label?: string;
}) {
  const clipId = `torso${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const { look, equipped } = outfit;
  const skin = skinTones[look.skin] ?? skinTones[1];
  const hair = hairColors[look.hair] ?? hairColors[0];
  const hat = equipped.hat;
  const shirtItem = wardrobeItem(equipped.shirt);
  const shirtColor = shirtItem?.color ?? defaultShirt;
  const striped = !shirtItem || shirtItem.id === 'shirt-stripes-blue';
  const coat = wardrobeItem(equipped.coat);
  const scarf = wardrobeItem(equipped.scarf);
  const cheer = mood === 'cheer';
  const sad = mood === 'sad';
  // Small hats and headphones leave the hair visible.
  const showHair = !hat || ['hat-bow', 'hat-flower', 'hat-star', 'hat-phones'].includes(hat);

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" accessibilityLabel={label} accessible={!!label}>
      <Defs>
        <ClipPath id={clipId}>
          <Path d="M16 120 C16 100 34 90 60 90 C86 90 104 100 104 120 Z" />
        </ClipPath>
        <LinearGradient id={`${clipId}rainbow`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor="#E74C3C" />
          <Stop offset="0.25" stopColor="#F1C40F" />
          <Stop offset="0.5" stopColor="#2ECC71" />
          <Stop offset="0.75" stopColor="#3498DB" />
          <Stop offset="1" stopColor="#8E44AD" />
        </LinearGradient>
        <LinearGradient id={`${clipId}sunset`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#6C4BB6" />
          <Stop offset="0.55" stopColor="#F07A5A" />
          <Stop offset="1" stopColor="#F9C65E" />
        </LinearGradient>
      </Defs>

      <Background id={equipped.bg} gradient={`url(#${clipId}sunset)`} />

      {/* Shirt with stripes, like the GrammarBay pirate */}
      <G clipPath={`url(#${clipId})`}>
        <Rect x="0" y="88" width="120" height="32" fill={shirtColor} />
        {striped ? [97, 105, 113].map((y) => <Rect key={y} x="0" y={y} width="120" height="4" fill={white} />) : null}
        {shirtItem?.id === 'shirt-white' ? <Path d="M55 92 L60 106 L65 92" stroke="#B9A98A" strokeWidth="1.6" fill="none" /> : null}
      </G>
      {coat ? <Coat id={coat.id} color={coat.color ?? '#7A4B2A'} /> : null}

      {/* Neck */}
      <Path d="M50 80 L70 80 L70 93 Q60 98 50 93 Z" fill={skin} />
      <Path d="M50 88 Q60 93 70 88 L70 93 Q60 98 50 93 Z" fill={ink} opacity={0.08} />

      {scarf ? (
        <G>
          <Path d="M36 93 Q60 107 84 93 L85 102 Q60 116 35 102 Z" fill={scarf.id === 'scarf-rainbow' ? `url(#${clipId}rainbow)` : scarf.color} />
          <Path d="M66 106 L74 120 L63 120 L59 108 Z" fill={scarf.id === 'scarf-rainbow' ? '#8E44AD' : scarf.color} opacity={0.85} />
        </G>
      ) : null}

      {/* Ears and earring */}
      <Ellipse cx="31" cy="57" rx="6" ry="8" fill={skin} />
      <Ellipse cx="89" cy="57" rx="6" ry="8" fill={skin} />
      {look.earring ? <Circle cx="30" cy="67" r="3.6" stroke={gold} strokeWidth="2" fill="none" /> : null}

      {/* Head */}
      <Ellipse cx="60" cy="54" rx="29" ry="31" fill={skin} />
      {showHair ? (
        <Path d="M31 52 C29 28 44 20 60 20 C76 20 91 28 89 52 C84 40 74 35 60 35 C46 35 36 40 31 52 Z" fill={hair} />
      ) : null}

      {/* Beard */}
      {look.beard === 'full' ? (
        <Path d="M30 54 C30 84 44 97 60 97 C76 97 90 84 90 54 C86 67 80 74 72 74 C66 70 54 70 48 74 C40 74 34 67 30 54 Z" fill={hair} />
      ) : look.beard === 'short' ? (
        <Path d="M34 63 C36 82 46 89 60 89 C74 89 84 82 86 63 C82 72 76 76 70 76 C64 73 56 73 50 76 C44 76 38 72 34 63 Z" fill={hair} />
      ) : null}

      {/* Eyes and brows */}
      {cheer ? (
        <G>
          <Path d="M42 53 Q48 45 54 53" stroke={ink} strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <Path d="M66 53 Q72 45 78 53" stroke={ink} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </G>
      ) : (
        <G>
          <Circle cx="48" cy="52" r="5.6" fill={white} />
          <Circle cx="72" cy="52" r="5.6" fill={white} />
          <Circle cx="48.5" cy="52.5" r="3.4" fill="#3E9B5A" />
          <Circle cx="72.5" cy="52.5" r="3.4" fill="#3E9B5A" />
          <Circle cx="48.5" cy="52.5" r="1.7" fill={ink} />
          <Circle cx="72.5" cy="52.5" r="1.7" fill={ink} />
          <Circle cx="49.6" cy="51.2" r="0.9" fill={white} />
          <Circle cx="73.6" cy="51.2" r="0.9" fill={white} />
        </G>
      )}
      {sad ? (
        <G>
          <Path d="M41 42 L54 45" stroke={hair} strokeWidth="3" strokeLinecap="round" />
          <Path d="M79 42 L66 45" stroke={hair} strokeWidth="3" strokeLinecap="round" />
        </G>
      ) : (
        <G>
          <Path d="M41 44 Q48 40 55 43" stroke={hair} strokeWidth="3" strokeLinecap="round" fill="none" />
          <Path d="M65 43 Q72 40 79 44" stroke={hair} strokeWidth="3" strokeLinecap="round" fill="none" />
        </G>
      )}

      {/* Nose and cheeks */}
      <Ellipse cx="60" cy="62" rx="4.6" ry="3.8" fill={ink} opacity={0.14} />
      <Ellipse cx="40" cy="63" rx="5" ry="3" fill={blush} opacity={0.45} />
      <Ellipse cx="80" cy="63" rx="5" ry="3" fill={blush} opacity={0.45} />

      {/* Mouth */}
      {sad ? (
        <Path d="M53 80 Q60 75 67 80" stroke={ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      ) : cheer ? (
        <Path d="M51 75 Q60 88 69 75 Z" fill="#7A1F28" />
      ) : (
        <Path d="M52 77 Q60 83 68 77" stroke={ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      )}
      {look.beard !== 'none' ? (
        <Path d="M45 72 C50 65 56 66 60 70 C64 66 70 65 75 72 C70 73 65 72 60 73 C55 72 50 73 45 72 Z" fill={hair} />
      ) : null}

      <Glasses id={equipped.glasses} />
      <Hat id={hat} />
      <Companion id={equipped.item} />
    </Svg>
  );
}

function Background({ id, gradient }: { id?: string; gradient: string }) {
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
          <Rect x="0" y="0" width="120" height="120" fill={gradient} />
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
    default:
      return null;
  }
}

function Coat({ id, color }: { id: string; color: string }) {
  const vest = id === 'coat-brown';
  const trim = id === 'coat-red' ? gold : id === 'coat-navy' ? '#C9CED6' : undefined;
  return (
    <G>
      <Path d={vest ? 'M18 120 C18 102 30 93 46 91 L50 120 Z' : 'M14 120 C14 100 30 91 47 90 L54 120 Z'} fill={color} stroke={trim} strokeWidth={trim ? 2 : 0} />
      <Path d={vest ? 'M102 120 C102 102 90 93 74 91 L70 120 Z' : 'M106 120 C106 100 90 91 73 90 L66 120 Z'} fill={color} stroke={trim} strokeWidth={trim ? 2 : 0} />
      {trim ? [102, 111].map((y) => (
        <G key={y}>
          <Circle cx="50" cy={y} r="2.2" fill={gold} />
          <Circle cx="70" cy={y} r="2.2" fill={gold} />
        </G>
      )) : null}
    </G>
  );
}

function Glasses({ id }: { id?: string }) {
  switch (id) {
    case 'glasses-patch':
      return (
        <G>
          <Path d="M31 42 L66 47" stroke={ink} strokeWidth="2" />
          <Path d="M79 55 L90 60" stroke={ink} strokeWidth="2" />
          <Ellipse cx="72" cy="52" rx="8.5" ry="7.5" fill={ink} />
        </G>
      );
    case 'glasses-monocle':
      return (
        <G>
          <Circle cx="72" cy="52" r="8" fill={white} opacity={0.25} stroke={gold} strokeWidth="2.2" />
          <Path d="M79 57 Q86 70 80 84" stroke={gold} strokeWidth="1.2" fill="none" />
        </G>
      );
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

function Hat({ id }: { id?: string }): ReactNode {
  switch (id) {
    case 'hat-bandana':
      return (
        <G>
          <Path d="M29 50 C28 26 44 18 60 18 C76 18 92 26 91 50 C80 40 70 37 60 37 C50 37 40 40 29 50 Z" fill="#C8323C" />
          {[[44, 28], [60, 24], [76, 28], [52, 33], [68, 33]].map(([x, y]) => <Circle key={`${x}${y}`} cx={x} cy={y} r="1.8" fill={white} />)}
          <Path d="M88 42 L101 37 L98 48 Z" fill="#A3242F" />
          <Path d="M88 45 L99 55 L91 57 Z" fill="#A3242F" />
        </G>
      );
    case 'hat-tricorn':
      return (
        <G>
          <Path d="M31 40 C31 16 45 7 60 7 C75 7 89 16 89 40 Z" fill="#1F1F24" />
          <Path d="M6 42 C26 22 94 22 114 42 C92 33 28 33 6 42 Z" fill="#1F1F24" stroke={gold} strokeWidth="2" />
          <Circle cx="60" cy="21" r="5" fill={white} />
          <Circle cx="58" cy="20.5" r="1.2" fill="#1F1F24" />
          <Circle cx="62" cy="20.5" r="1.2" fill="#1F1F24" />
          <Path d="M53 27 L67 33 M67 27 L53 33" stroke={white} strokeWidth="2" strokeLinecap="round" />
        </G>
      );
    case 'hat-captain':
      return (
        <G>
          <Path d="M12 40 C26 2 94 2 108 40 C90 31 30 31 12 40 Z" fill="#1E2E52" stroke={gold} strokeWidth="2.6" />
          <Circle cx="60" cy="20" r="5.5" fill={gold} />
          <Path d="M60 16 L60 25 M56.5 22 Q60 26 63.5 22" stroke="#1E2E52" strokeWidth="1.4" fill="none" />
          <Path d="M70 14 C82 0 98 4 104 10 C92 8 82 13 72 20 Z" fill={white} />
        </G>
      );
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
      return <Polygon points="60,0 65,12 78,12 68,20 72,32 60,25 48,32 52,20 42,12 55,12" fill="#F2B705" stroke={goldDark} strokeWidth="1.4" />;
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
      return null;
  }
}

function Companion({ id }: { id?: string }) {
  switch (id) {
    case 'item-parrot':
    case 'item-parrot-blue': {
      const blue = id === 'item-parrot-blue';
      const body = blue ? '#2F7FD8' : '#2EAA4A';
      const wing = blue ? '#F2C230' : '#1E7F36';
      return (
        <G>
          <Path d="M17 102 L12 118 L23 105 Z" fill={blue ? '#F2C230' : '#D1495B'} />
          <Ellipse cx="22" cy="92" rx="8" ry="12" fill={body} />
          <Ellipse cx="19" cy="94" rx="4.5" ry="8" fill={wing} />
          <Circle cx="23" cy="78" r="7" fill={body} />
          <Path d="M28 76 L35 80 L28 83 Z" fill="#F2C230" />
          <Circle cx="25" cy="76.5" r="2" fill={white} />
          <Circle cx="25.4" cy="76.5" r="1" fill={ink} />
        </G>
      );
    }
    case 'item-sword':
      return (
        <G>
          <Path d="M90 112 Q106 96 112 66 Q116 94 96 116 Z" fill="#D5DCE4" stroke="#9AA4B0" strokeWidth="1" />
          <Path d="M84 106 L100 120" stroke={gold} strokeWidth="4" strokeLinecap="round" />
          <Path d="M88 116 L84 120" stroke="#5A3A2A" strokeWidth="5" strokeLinecap="round" />
        </G>
      );
    case 'item-spyglass':
      return (
        <G transform="rotate(-35 98 104)">
          <Rect x="80" y="99" width="16" height="10" rx="2" fill="#7A4B2A" />
          <Rect x="95" y="100" width="12" height="8" rx="2" fill="#9B6A3C" />
          <Rect x="106" y="101" width="9" height="6" rx="1.5" fill="#B8864F" />
          <Rect x="94" y="98.5" width="2.5" height="13" fill={gold} />
          <Rect x="105" y="99.5" width="2" height="9" fill={gold} />
        </G>
      );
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
    default:
      return null;
  }
}
