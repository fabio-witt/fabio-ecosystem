import type { ReactNode } from 'react';
import { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

/**
 * Culture rewards: a typical headwear from the language's culture, earned by
 * passing a course's final exam (see features/game/culture-rewards.ts).
 * Drawn in the same 120 × 120 head box as the other extra hats.
 */
export function CultureHat({ id }: { id?: string }): ReactNode {
  switch (id) {
    case 'culture-de': // Pickelhaube
      return (
        <G>
          <Path d="M33 40 C33 20 46 12 60 12 C74 12 87 20 87 40 Z" fill="#1C1C1E" />
          <Path d="M34 40 L86 40 L90 45 L30 45 Z" fill="#0E0E10" />
          <Rect x="58" y="1" width="4" height="12" rx="1.5" fill="#D9A92B" />
          <Path d="M54 13 L66 13 L64 9 L56 9 Z" fill="#D9A92B" />
          <Path d="M60 20 L66 24 L64 32 L60 36 L56 32 L54 24 Z" fill="#D9A92B" />
          <Circle cx="60" cy="27" r="1.6" fill="#1C1C1E" />
        </G>
      );
    case 'culture-en': // Bowler hat
      return (
        <G>
          <Path d="M38 36 C38 16 48 9 60 9 C72 9 82 16 82 36 Z" fill="#232326" />
          <Rect x="38" y="29" width="44" height="6" fill="#3B3B40" />
          <Ellipse cx="60" cy="37" rx="31" ry="5" fill="#18181B" />
        </G>
      );
    case 'culture-es': // Sombrero cordobés
      return (
        <G>
          <Rect x="42" y="13" width="36" height="23" rx="3" fill="#1E1E22" />
          <Rect x="42" y="29" width="36" height="5" fill="#8E1B1B" />
          <Ellipse cx="60" cy="37" rx="42" ry="6" fill="#141417" />
        </G>
      );
    case 'culture-fr': // Beret
      return (
        <G transform="rotate(-8 58 28)">
          <Ellipse cx="58" cy="29" rx="32" ry="12" fill="#1F2A4A" />
          <Rect x="56.5" y="14" width="3" height="5" rx="1" fill="#1F2A4A" />
        </G>
      );
    case 'culture-it': // Gondolier's straw hat with a red ribbon
      return (
        <G>
          <Rect x="42" y="15" width="36" height="20" rx="2" fill="#E9D28A" />
          <Rect x="42" y="27" width="36" height="6" fill="#C0392B" />
          <Path d="M78 30 L88 38 L84 40 Z" fill="#C0392B" />
          <Ellipse cx="60" cy="36" rx="37" ry="6" fill="#DDBF6B" />
        </G>
      );
    case 'culture-ru': // Ushanka
      return (
        <G>
          <Path d="M34 38 C34 18 46 9 60 9 C74 9 86 18 86 38 Z" fill="#6B4F3A" />
          <Rect x="29" y="25" width="62" height="13" rx="6.5" fill="#B39878" />
          <Rect x="26" y="34" width="11" height="24" rx="5.5" fill="#B39878" />
          <Rect x="83" y="34" width="11" height="24" rx="5.5" fill="#B39878" />
        </G>
      );
    case 'culture-pl': // Highlander hat with shells
      return (
        <G>
          <Path d="M44 34 C44 20 50 13 60 13 C70 13 76 20 76 34 Z" fill="#1C1C1E" />
          <Ellipse cx="60" cy="35" rx="35" ry="6" fill="#121214" />
          {[46, 51, 56, 61, 66, 71].map((x) => <Circle key={x} cx={x + 1.5} cy="30" r="2" fill="#F3EFE6" />)}
        </G>
      );
    case 'culture-gsw': // Swiss herdsman's cap with an edelweiss
      return (
        <G>
          <Path d="M38 34 C38 20 48 14 60 14 C72 14 82 20 82 34 Z" fill="#141416" />
          <Rect x="38" y="30" width="44" height="5" fill="#C8102E" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <Ellipse key={angle} cx="60" cy="19.5" rx="1.6" ry="3.6" fill="#FFFFFF" transform={`rotate(${angle} 60 23)`} />
          ))}
          <Circle cx="60" cy="23" r="1.8" fill="#E3B341" />
        </G>
      );
    case 'culture-nl': // Orange crown for King's Day
      return <Path d="M34 38 L36 16 L46 28 L54 12 L60 26 L66 12 L74 28 L84 16 L86 38 Z" fill="#F28C00" stroke="#C96F00" strokeWidth="1.4" />;
    case 'culture-no': // Nordic helmet (without horns – Vikings never wore them)
      return (
        <G>
          <Path d="M34 40 C34 18 46 9 60 9 C74 9 86 18 86 40 Z" fill="#A3ACB6" />
          <Rect x="58" y="9" width="4" height="31" fill="#7C858F" />
          <Rect x="33" y="34" width="54" height="6" fill="#7C858F" />
          <Rect x="58" y="38" width="4" height="13" rx="1.5" fill="#7C858F" />
        </G>
      );
    case 'culture-sv': // Midsummer flower crown
      return (
        <G>
          <Ellipse cx="60" cy="33" rx="30" ry="6" fill="none" stroke="#3E8E41" strokeWidth="3" />
          {[[34, 31, '#F4D03F'], [42, 28, '#E74C3C'], [51, 27, '#FFFFFF'], [60, 27, '#8E44AD'], [69, 27, '#F4D03F'], [78, 28, '#FFFFFF'], [86, 31, '#E74C3C']].map(([x, y, color]) => (
            <Circle key={`${x}`} cx={x as number} cy={y as number} r="4" fill={color as string} stroke="#3E8E41" strokeWidth="0.8" />
          ))}
        </G>
      );
    case 'culture-tr': // Fez
      return (
        <G>
          <Path d="M44 37 L47 12 L73 12 L76 37 Z" fill="#B3121D" />
          <Ellipse cx="60" cy="12" rx="13" ry="2.5" fill="#8F0E17" />
          <Path d="M60 12 Q72 14 74 26" stroke="#111" strokeWidth="1.6" fill="none" />
          <Circle cx="74" cy="27" r="2.2" fill="#111" />
        </G>
      );
    case 'culture-el': // Greek fisherman's cap
      return (
        <G>
          <Path d="M36 32 C38 19 50 14 62 14 C76 14 86 21 84 32 Z" fill="#1F2E4D" />
          <Rect x="38" y="29" width="44" height="2.5" fill="#D0D0D0" />
          <Path d="M38 32 L82 32 C82 38 70 40 60 40 C48 40 38 38 38 32 Z" fill="#111" />
        </G>
      );
    case 'culture-ja': // Hachimaki headband
      return (
        <G>
          <Rect x="33" y="29" width="54" height="8" rx="3" fill="#FFFFFF" stroke="#D6D6D6" strokeWidth="0.8" />
          <Circle cx="60" cy="33" r="3.6" fill="#BC002D" />
          <Path d="M86 32 L96 26 L95 34 Z M86 34 L97 38 L92 42 Z" fill="#FFFFFF" stroke="#D6D6D6" strokeWidth="0.8" />
        </G>
      );
    case 'culture-zh': // Bamboo hat
      return (
        <G>
          <Path d="M14 40 L60 5 L106 40 Z" fill="#D9B36C" stroke="#A9843F" strokeWidth="1.2" />
          <Path d="M60 5 L38 40 M60 5 L82 40 M60 5 L60 40" stroke="#A9843F" strokeWidth="1" />
        </G>
      );
    case 'culture-pt': // Green and red campino cap
      return (
        <G>
          <Path d="M38 36 C38 20 50 14 62 14 C78 14 90 24 96 36 Z" fill="#2E7D32" />
          <Rect x="38" y="31" width="57" height="6" fill="#C0392B" />
          <Circle cx="96" cy="36" r="3.5" fill="#C0392B" />
        </G>
      );
    case 'culture-id': // Peci (songkok)
      return <Path d="M38 38 L40 19 C50 16 70 16 80 19 L82 38 Z" fill="#141416" stroke="#2D2D33" strokeWidth="1" />;
    case 'culture-sh': // Lika cap
      return (
        <G>
          <Rect x="40" y="24" width="40" height="13" fill="#C1272D" />
          <Ellipse cx="60" cy="24" rx="20" ry="5" fill="#A51F25" />
          <Rect x="40" y="35" width="40" height="3" fill="#111" />
          <Circle cx="60" cy="24" r="3" fill="#111" />
        </G>
      );
    case 'culture-ga': // Irish flat cap
      return (
        <G>
          <Path d="M34 35 C34 22 48 16 62 16 C78 16 88 24 86 32 L97 36 C82 41 52 41 34 38 Z" fill="#6E6153" />
          <Path d="M40 26 L84 24 M38 31 L88 30" stroke="#5A4F43" strokeWidth="1" />
        </G>
      );
    case 'culture-gd': // Tam o' shanter
      return (
        <G>
          <Ellipse cx="60" cy="25" rx="34" ry="11" fill="#1F4E3D" />
          <Rect x="38" y="30" width="44" height="6" fill="#B22222" />
          <Path d="M38 33 H82" stroke="#1F4E3D" strokeWidth="1.2" />
          <Circle cx="60" cy="14" r="5" fill="#B22222" />
        </G>
      );
    default:
      return null;
  }
}
