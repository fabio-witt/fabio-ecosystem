/**
 * The pirate route through a course. Every unit is an island: the lessons sit
 * on its ground, landmarks stand on its shore, and each island has its own
 * coastline, colours and name. Between two islands is open sea with an
 * obstacle, and every level ends at a colonial fort or warship (the boss).
 */
import { View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import type { CefrLevel } from './catalog';

export type IslandTheme = {
  name: string;
  /** Colour of the lesson stops on this island. */
  main: string;
  edge: string;
  /** Shore colour (border) and a soft tint for the ground. */
  shore: string;
  tint: string;
  /** Landmarks around the shore: top-left, top-right, bottom-left, bottom-right. */
  landmarks: [string, string, string, string];
  /** Rounded corners make every coastline look different. */
  shape: [number, number, number, number];
};

export const ISLANDS: IslandTheme[] = [
  { name: 'Palm Beach', main: '#1B76AD', edge: '#145B86', shore: '#E3C27A', tint: 'rgba(240,214,150,0.22)', landmarks: ['🌴', '🐚', '⛱️', '🦀'], shape: [90, 48, 64, 110] },
  { name: 'Parrot Jungle', main: '#0E8A8A', edge: '#0A6B6B', shore: '#5FAF4E', tint: 'rgba(95,175,78,0.18)', landmarks: ['🌳', '🦜', '🍌', '🐒'], shape: [56, 104, 96, 52] },
  { name: 'Fire Mountain', main: '#2E5E9E', edge: '#224A7D', shore: '#D9663A', tint: 'rgba(217,102,58,0.16)', landmarks: ['🌋', '🔥', '🪨', '🌋'], shape: [110, 70, 50, 90] },
  { name: 'Frost Peak', main: '#13708F', edge: '#0E566E', shore: '#8FC3E6', tint: 'rgba(143,195,230,0.2)', landmarks: ['🏔️', '❄️', '🐧', '⛄'], shape: [64, 64, 110, 70] },
  { name: 'Sun Dunes', main: '#3A6FB8', edge: '#2B5691', shore: '#E0B04F', tint: 'rgba(224,176,79,0.2)', landmarks: ['🌵', '🐪', '🦂', '☀️'], shape: [100, 56, 80, 64] },
  { name: 'Coral Reef', main: '#16808F', edge: '#106470', shore: '#F08AA0', tint: 'rgba(240,138,160,0.18)', landmarks: ['🪸', '🐠', '🐢', '🐚'], shape: [60, 110, 60, 100] },
  { name: 'Skull Rock', main: '#285A8A', edge: '#1D446A', shore: '#9AA3AE', tint: 'rgba(154,163,174,0.2)', landmarks: ['☠️', '🦇', '🕯️', '⚰️'], shape: [84, 84, 40, 120] },
  { name: 'Croc Swamp', main: '#0F7A6E', edge: '#0B5D54', shore: '#7FA04A', tint: 'rgba(127,160,74,0.2)', landmarks: ['🐊', '🪷', '🐸', '🌿'], shape: [120, 60, 100, 50] },
  { name: 'Lighthouse Cape', main: '#1F5F99', edge: '#164774', shore: '#E8E2D4', tint: 'rgba(232,226,212,0.18)', landmarks: ['🗼', '🕊️', '⚓', '🪢'], shape: [50, 90, 110, 70] },
  { name: 'Smugglers’ Cove', main: '#2B6C9E', edge: '#1F537B', shore: '#B58A5A', tint: 'rgba(181,138,90,0.2)', landmarks: ['🛢️', '🕳️', '🗝️', '🍾'], shape: [96, 50, 70, 100] },
  { name: 'Kraken Deep', main: '#3D5FA8', edge: '#2D4782', shore: '#9B7BE0', tint: 'rgba(155,123,224,0.18)', landmarks: ['🐙', '🌀', '🦑', '🫧'], shape: [70, 120, 56, 84] },
  { name: 'Treasure Island', main: '#1A8296', edge: '#136473', shore: '#F2C230', tint: 'rgba(242,194,48,0.2)', landmarks: ['💰', '🗺️', '👑', '💎'], shape: [110, 80, 90, 60] },
];

export function islandFor(unitIndex: number) {
  return ISLANDS[unitIndex % ISLANDS.length];
}

// ---------------------------------------------------------------- Sea crossings

export type Obstacle = { icons: string; label: string };
const OBSTACLES: Obstacle[] = [
  { icons: '🐊  🌊  🐊', label: 'Crocodiles in the water!' },
  { icons: '🌊  🦈  🌊', label: 'Sharks are circling …' },
  { icons: '🌊  🏴‍☠️⛵  🌊', label: 'A rival corsair blocks the way!' },
  { icons: '🪨  🌊  🪨', label: 'Sharp reefs ahead.' },
  { icons: '⛈️  🌊  🌊', label: 'A storm is brewing.' },
];

export function obstacleAfter(unitIndex: number) {
  return OBSTACLES[((unitIndex % OBSTACLES.length) + OBSTACLES.length) % OBSTACLES.length];
}

// ---------------------------------------------------------------- Colonial bosses

export type Boss = {
  nation: string; title: string; place: string; kind: 'fort' | 'ship'; flag: string;
  coat: string; facing: string; hat: 'tricorn' | 'bicorne' | 'shako' | 'morion';
};

/** Every level ends at a fort or warship of one colonial power (18th-century stereotypes). */
export const BOSSES: Record<CefrLevel, Boss> = {
  A1: { nation: 'English', title: 'The English Redcoats', place: 'Fort Charles, Port Royal', kind: 'fort', flag: '🇬🇧', coat: '#C8102E', facing: '#F4F1EA', hat: 'tricorn' },
  A2: { nation: 'French', title: 'The French Navy', place: 'Frigate “La Belle Poule”', kind: 'ship', flag: '🇫🇷', coat: '#1F3F8F', facing: '#C8102E', hat: 'bicorne' },
  B1: { nation: 'Spanish', title: 'The Spanish Armada', place: 'Galleon off Cartagena', kind: 'ship', flag: '🇪🇸', coat: '#F4F1EA', facing: '#C8102E', hat: 'morion' },
  B2: { nation: 'Portuguese', title: 'The Portuguese Fleet', place: 'Fortress of Salvador', kind: 'fort', flag: '🇵🇹', coat: '#1D2E5A', facing: '#E0A800', hat: 'shako' },
  C1: { nation: 'Dutch', title: 'The Dutch East India Company', place: 'East Indiaman “Amsterdam”', kind: 'ship', flag: '🇳🇱', coat: '#2F5DA8', facing: '#F08C00', hat: 'tricorn' },
  C2: { nation: 'Admiral', title: 'The Pirate Hunter Admiral', place: 'HMS Victory', kind: 'ship', flag: '⚓', coat: '#14213D', facing: '#E0A800', hat: 'bicorne' },
};

/** A colonial soldier in uniform – clear shapes and an outlined hat, readable on light and dark. */
export function BossArt({ boss, size = 64, officer = false }: { boss: Boss; size?: number; officer?: boolean }) {
  const skin = '#F1CFB2';
  const hatLine = '#F4F1EA';
  return (
    <Svg width={size} height={size * 1.15} viewBox="0 0 64 74" accessible={false}>
      {/* Musket or sword */}
      {officer ? (
        <Path d="M50 70 L54 34" stroke="#C9D1D9" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <G><Rect x="49" y="18" width="3.4" height="54" rx="1.6" fill="#6B3E1E" /><Rect x="49.3" y="12" width="2.8" height="9" fill="#8A949E" /></G>
      )}
      {/* Coat with crossbelts and facings */}
      <Path d="M14 74 C14 52 22 44 32 44 C42 44 50 52 50 74 Z" fill={boss.coat} stroke="#00000033" strokeWidth="1" />
      <Path d="M28 45 L32 74 L36 45 Z" fill={boss.facing} />
      {officer ? (
        <Path d="M20 56 L44 56" stroke="#E0A800" strokeWidth="3" />
      ) : (
        <Path d="M22 47 L42 72 M42 47 L22 72" stroke="#FFFFFF" strokeWidth="2.8" />
      )}
      <Circle cx="51" cy="52" r="4.2" fill={skin} />
      <Rect x="28" y="38" width="8" height="8" fill={skin} />
      {/* Head */}
      <Circle cx="32" cy="30" r="11" fill={skin} />
      <Path d="M21 26 C21 18 43 18 43 26 L43 24 C43 16 21 16 21 24 Z" fill="#F4F1EA" />
      <Circle cx="28" cy="30" r="1.6" fill="#2A2F36" /><Circle cx="36" cy="30" r="1.6" fill="#2A2F36" />
      <Path d="M25.5 26 l5 1.4 M38.5 26 l-5 1.4" stroke="#5B3A1E" strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M28 36 q4 -2 8 0" stroke="#7A2E2E" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* Hat: big and outlined so it stays visible */}
      {boss.hat === 'tricorn' ? (
        <G>
          <Path d="M8 22 C16 4 48 4 56 22 C44 16 20 16 8 22 Z" fill="#1A1D22" stroke={hatLine} strokeWidth="1.6" strokeLinejoin="round" />
          <Path d="M10 21 C22 15 42 15 54 21" stroke="#E0A800" strokeWidth="2" fill="none" />
        </G>
      ) : boss.hat === 'bicorne' ? (
        <G>
          <Path d="M4 20 C14 2 50 2 60 20 C46 14 18 14 4 20 Z" fill="#1A1D22" stroke={hatLine} strokeWidth="1.6" strokeLinejoin="round" />
          <Circle cx="32" cy="10" r="3.6" fill={boss.facing} stroke={hatLine} strokeWidth="1" />
          {officer ? <Path d="M34 8 C40 -2 48 0 50 4 C44 4 40 8 36 12 Z" fill="#F4F1EA" /> : null}
        </G>
      ) : boss.hat === 'shako' ? (
        <G>
          <Rect x="21" y="2" width="22" height="18" rx="2.5" fill="#1A1D22" stroke={hatLine} strokeWidth="1.6" />
          <Rect x="18" y="18" width="28" height="4" rx="2" fill="#1A1D22" stroke={hatLine} strokeWidth="1.2" />
          <Circle cx="32" cy="9" r="3.6" fill={boss.facing} />
        </G>
      ) : (
        <G>
          <Path d="M10 22 C14 22 18 6 32 6 C46 6 50 22 54 22 C46 19 18 19 10 22 Z" fill="#B8C0C8" stroke="#6B747E" strokeWidth="1.6" strokeLinejoin="round" />
          <Path d="M32 6 L32 -2" stroke="#6B747E" strokeWidth="2.4" />
          <Path d="M32 -2 C38 -6 44 -2 44 2 C40 0 36 0 33 2 Z" fill="#C8102E" />
        </G>
      )}
    </Svg>
  );
}

/** A small cannon for the fort walls and ship decks. */
export function Cannon({ size = 34, flip = false }: { size?: number; flip?: boolean }) {
  return (
    <Svg width={size} height={size * 0.7} viewBox="0 0 40 28" accessible={false} style={flip ? { transform: [{ scaleX: -1 }] } : undefined}>
      <Rect x="6" y="6" width="30" height="9" rx="4.5" fill="#2A2F36" transform="rotate(-10 20 10)" />
      <Rect x="33" y="3" width="5" height="11" rx="2" fill="#3A4049" transform="rotate(-10 20 10)" />
      <Rect x="4" y="15" width="22" height="6" rx="2" fill="#7A4A24" />
      <Circle cx="9" cy="22" r="5" fill="#5B3A1E" /><Circle cx="9" cy="22" r="1.6" fill="#E0A800" />
      <Circle cx="22" cy="22" r="5" fill="#5B3A1E" /><Circle cx="22" cy="22" r="1.6" fill="#E0A800" />
    </Svg>
  );
}

/** Wooden plank / stone wall strip that the soldiers stand on. */
export function BossGround({ kind }: { kind: Boss['kind'] }) {
  return (
    <View style={{ height: 12, borderRadius: 3, backgroundColor: kind === 'fort' ? '#8D867A' : '#6B4423', borderTopWidth: 3, borderTopColor: kind === 'fort' ? '#A9A296' : '#8A5A2B' }} />
  );
}
