import { useId, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Path, Rect } from 'react-native-svg';

import { useBob, useBreathe, usePop, useTrick, useWiggle } from '@/components/motion';
import { AppText } from '@/components/ui';
import { radius, spacing, useThemedStyles, type ThemeColors } from '@/constants/theme';
import { t } from '@/lib/i18n';
import { brand } from '@/constants/brand';
import { useGame } from '@/features/game/store';
import { useMyOutfit, usePirateName } from '@/features/game/public-pirate';
import { defaultLook, hairColors, skinTones, wardrobeItem, type Equipped, type PirateLook, type PirateOutfit, type WardrobeItem } from '@/features/game/wardrobe';
import { BodyArt, EyeArt, GOLD, GunArt, HatArt, PetArt, WeaponArt } from '@/components/pirate-parts';
import { Backdrop, BackdropDefs, ExtraGlasses, ExtraHat, Gear, HEAD_TRANSFORM } from '@/components/pirate-extras';

const outfitStyles = StyleSheet.create({
  item: { position: 'absolute', left: 0, textAlign: 'center' },
});

export type MedvedMood = 'happy' | 'cheer' | 'sad';

/** A darker shade of a colour (for shadows of skin and hair). */
function darker(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.round(v * (1 - amount)));
  return `#${[n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('')}`;
}
const eyeGreen = '#3E9E4F';
const lips = '#7A2E2E';
const blush = '#F2A0A8';
const scarfDefault = '#1B3A5C';
const scarfDarkDefault = '#122840';

/**
 * Captain Fabio, GrammarBay's pirate: short brown hair, green eyes and a
 * tricorn hat. Drawn in SVG so it scales without image assets. He breathes,
 * waves now and then, and jumps when cheering. Everything he wears comes from
 * the pirate shop (bought with gems); `preview` shows an item before buying.
 */
export function Medved(props: { mood?: MedvedMood; size?: number; preview?: WardrobeItem }) {
  return brand.gamified ? <PirateFigure {...props} /> : <CoachMark size={props.size} />;
}

/** Professional mode: a calm mark instead of the pirate (no outfits, no tricks). */
export function CoachMark({ size = 96 }: { size?: number }) {
  return (
    <View accessible={false} style={{ width: size * 0.7, height: size * 0.7, borderRadius: size * 0.2, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' }}>
      <AppText style={{ fontSize: size * 0.26, lineHeight: size * 0.34, fontWeight: '600', color: '#F5F5F7' }}>Aa</AppText>
    </View>
  );
}

function outfitParts(equipped: Equipped) {
  const hat = wardrobeItem(equipped.hat);
  const glasses = wardrobeItem(equipped.glasses);
  const outfit: Outfit = {
    hat: hat?.art ? hat : undefined, eye: glasses?.art ? glasses : undefined,
    coat: wardrobeItem(equipped.coat), weapon: wardrobeItem(equipped.weapon),
    gun: wardrobeItem(equipped.gun), pet: wardrobeItem(equipped.pet),
    shirt: wardrobeItem(equipped.shirt), item: wardrobeItem(equipped.item), bg: wardrobeItem(equipped.bg),
  };
  return {
    outfit, scarfColor: wardrobeItem(equipped.scarf)?.color,
    // Emoji items from before the pirate theme still sit on top of the drawing.
    hatEmoji: hat && !hat.art ? hat : undefined,
    glassesEmoji: glasses && !glasses.art ? glasses : undefined,
  };
}

/** A pirate drawn from an outfit without animation: profile pictures and shop tiles. */
export function PirateArt({ outfit, size, mood = 'happy', label }: { outfit: PirateOutfit; size: number; mood?: MedvedMood; label?: string }) {
  const { outfit: parts, scarfColor, hatEmoji } = outfitParts(outfit.equipped);
  return (
    <View accessible={!!label} accessibilityLabel={label} style={{ width: size, height: size }}>
      <MedvedArt cheer={mood === 'cheer'} sad={mood === 'sad'} size={size} scarfColor={scarfColor} outfit={parts} hideHat={!!hatEmoji} look={outfit.look} />
      {hatEmoji ? (
        <AppText accessible={false} style={[outfitStyles.item, { top: -size * 0.2, fontSize: size * 0.34, lineHeight: size * 0.42, width: size }]}>
          {hatEmoji.icon}
        </AppText>
      ) : null}
    </View>
  );
}

function PirateFigure({ mood = 'happy', size = 96, preview }: { mood?: MedvedMood; size?: number; preview?: WardrobeItem }) {
  const { state } = useGame();
  const mine = useMyOutfit();
  const name = usePirateName();
  // Trying on in the shop: the previewed item replaces what he wears in that slot.
  const game = preview ? { ...state, equipped: { ...state.equipped, [preview.slot]: preview.id } } : state;
  const hat = wardrobeItem(game.equipped.hat);
  const glasses = wardrobeItem(game.equipped.glasses);
  const scarfColor = wardrobeItem(game.equipped.scarf)?.color;
  const outfit: Outfit = {
    hat: hat?.art ? hat : undefined, eye: glasses?.art ? glasses : undefined,
    coat: wardrobeItem(game.equipped.coat), weapon: wardrobeItem(game.equipped.weapon),
    gun: wardrobeItem(game.equipped.gun), pet: wardrobeItem(game.equipped.pet),
    shirt: wardrobeItem(game.equipped.shirt), item: wardrobeItem(game.equipped.item), bg: wardrobeItem(game.equipped.bg),
  };
  // Emoji items from before the pirate theme still sit on top of the drawing.
  const hatEmoji = hat && !hat.art ? hat : undefined;
  const glassesEmoji = glasses && !glasses.art ? glasses : undefined;
  const breathe = useBreathe(mood !== 'sad');
  const jump = useBob(mood === 'cheer', 8, 350);
  const wiggle = useWiggle(mood === 'happy');
  const trick = useTrick();
  // While a trick plays he smiles widely, even if he was sad before.
  const [playing, setPlaying] = useState(false);
  const shown = playing ? 'cheer' : mood;
  // Tapping him: he draws his sabre (a cutlass if he has none from the shop).
  const shownOutfit = playing && !outfit.weapon ? { ...outfit, weapon: TRICK_SABRE } : outfit;

  function poke() {
    trick.play();
    setPlaying(true);
    setTimeout(() => setPlaying(false), 1400);
  }

  return (
    <Pressable
      onPress={poke}
      accessibilityRole="button"
      accessibilityLabel={t('{name}, your pirate. Tap to see a trick.', { name })}
      hitSlop={8}
    >
      <Animated.View style={[{ width: size, height: size }, jump]}>
        <Animated.View style={trick.style}>
          <Animated.View style={wiggle}>
            <Animated.View style={breathe}>
              <MedvedArt cheer={shown === 'cheer'} sad={shown === 'sad'} size={size} scarfColor={scarfColor} outfit={shownOutfit} hideHat={!!hatEmoji} look={mine.look} />
              {glassesEmoji ? (
                <AppText accessible={false} style={[outfitStyles.item, { top: size * 0.22, fontSize: size * 0.3, lineHeight: size * 0.36, width: size }]}>
                  {glassesEmoji.icon}
                </AppText>
              ) : null}
              {hatEmoji ? (
                <AppText accessible={false} style={[outfitStyles.item, { top: -size * 0.2, fontSize: size * 0.34, lineHeight: size * 0.42, width: size }]}>
                  {hatEmoji.icon}
                </AppText>
              ) : null}
            </Animated.View>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

const TRICK_SABRE: WardrobeItem = { id: 'trick-sabre', slot: 'weapon', icon: '🗡️', name: 'Cutlass', price: 0, art: 'cutlass' };
const DEFAULT_HAT: WardrobeItem = { id: 'hat-tricorn', slot: 'hat', icon: '🏴\u200d☠️', name: 'Tricorn hat', price: 0, art: 'tricorn' };

type Outfit = { hat?: WardrobeItem; eye?: WardrobeItem; coat?: WardrobeItem; weapon?: WardrobeItem; gun?: WardrobeItem; pet?: WardrobeItem; shirt?: WardrobeItem; item?: WardrobeItem; bg?: WardrobeItem };

function MedvedArt({ cheer, sad, size, scarfColor, outfit = {}, hideHat = false, look = defaultLook }: {
  cheer: boolean; sad: boolean; size: number; scarfColor?: string; outfit?: Outfit; hideHat?: boolean; look?: PirateLook;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const skin = skinTones[look.skin] ?? skinTones[0];
  const skinDark = darker(skin, 0.12);
  const hair = hairColors[look.hair] ?? hairColors[0];
  const hairDark = darker(hair, 0.3);
  const scarf = scarfColor ?? scarfDefault;
  const scarfDark = scarfColor ?? scarfDarkDefault;
  const sleeve = outfit.coat?.color ?? '#F4F1EA';
  // Hands hold the sword (left) and the gun (right); raised when cheering.
  const left = cheer ? 'translate(18 60) rotate(-12)' : 'translate(34 98) rotate(-28)';
  const right = cheer ? 'translate(102 60) rotate(-40)' : 'translate(86 98) rotate(-18)';
  const hat = outfit.hat ?? DEFAULT_HAT;
  return (
    <Svg width={size} height={size} viewBox="-8 -16 136 136" accessibilityLabel={t("A pirate")}>
      {outfit.bg ? <G><Defs><BackdropDefs /></Defs><G transform="translate(-8 -16) scale(1.1333)"><Backdrop id={outfit.bg.id} /></G></G> : null}
      <Rect x="53" y="64" width="14" height="18" rx="5" fill={skinDark} />
      {/* Shirt or coat */}
      <BodyArt coat={outfit.coat} id={id} shirt={outfit.shirt} />
      {/* Neckerchief */}
      <Path d="M32 78 Q60 90 88 78 L88 86 Q60 98 32 86 Z" fill={scarf} />
      <Path d="M74 86 L81 102 L71 102 L68 88 Z" fill={scarfDark} />
      {outfit.weapon ? <G transform={left}><WeaponArt item={outfit.weapon} /></G> : null}
      {outfit.gun ? <G transform={right}><GunArt item={outfit.gun} /></G> : null}
      {/* Arms: raised when cheering */}
      {cheer ? (
        <G>
          <Ellipse cx="25" cy="71" rx="8" ry="15" fill={sleeve} transform="rotate(-35 25 71)" />
          <Ellipse cx="95" cy="71" rx="8" ry="15" fill={sleeve} transform="rotate(35 95 71)" />
          <Circle cx="18" cy="60" r="6.5" fill={skin} />
          <Circle cx="102" cy="60" r="6.5" fill={skin} />
        </G>
      ) : (
        <G>
          <Ellipse cx="34" cy="92" rx="8" ry="11" fill={sleeve} />
          <Ellipse cx="86" cy="92" rx="8" ry="11" fill={sleeve} />
          <Circle cx="34" cy="100" r="6" fill={skin} />
          <Circle cx="86" cy="100" r="6" fill={skin} />
        </G>
      )}
      {/* Ears with a gold earring */}
      <Ellipse cx="35" cy="50" rx="4.5" ry="6.5" fill={skinDark} />
      <Ellipse cx="85" cy="50" rx="4.5" ry="6.5" fill={skinDark} />
      {look.earring ? <Circle cx="34" cy="59" r="2.8" stroke={GOLD} strokeWidth="1.6" fill="none" /> : null}
      {/* Face */}
      <Ellipse cx="60" cy="48" rx="25" ry="27" fill={skin} />
      {/* Short brown hair (mostly under the hat) with sideburns */}
      <Path d="M35 45 C33 24 47 17 60 17 C73 17 87 24 85 45 C82 37 77 33 70 32 C63 31 57 31 50 32 C43 33 38 37 35 45 Z" fill={hair} />
      <Path d="M35.5 44 L39 44 L38.5 55 L36 53 Z M84.5 44 L81 44 L81.5 55 L84 53 Z" fill={hair} />
      {/* Beard (chosen in the shop, free) */}
      {look.beard === 'full' ? <Path d="M36 52 C36 70 46 80 60 80 C74 80 84 70 84 52 C80 62 72 66 60 66 C48 66 40 62 36 52 Z" fill={hair} /> : null}
      {look.beard === 'short' ? <Path d="M38 56 C40 70 49 75 60 75 C71 75 80 70 82 56 C78 64 70 67 60 67 C50 67 42 64 38 56 Z" fill={hair} opacity={0.85} /> : null}
      {look.beard === 'moustache' || look.beard === 'full' ? <Path d="M50 64 Q55 60 60 63 Q65 60 70 64 Q65 66 60 65 Q55 66 50 64 Z" fill={hairDark} /> : null}
      {/* Mouth */}
      {sad ? (
        <Path d="M54 71 Q60 66.5 66 71" stroke={lips} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      ) : cheer ? (
        <Path d="M52 66 Q60 77 68 66 Z" fill={lips} />
      ) : (
        <Path d="M53 67 Q60 72.5 67 67" stroke={lips} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      )}
      {/* Nose */}
      <Path d="M60 49 C58 55 56.5 57.5 59.5 58.5 C61.5 59 63 58 62.5 56.5" stroke={skinDark} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {/* Green eyes */}
      {cheer ? (
        <G>
          <Path d="M44 48 Q50 42 56 48" stroke={hairDark} strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <Path d="M64 48 Q70 42 76 48" stroke={hairDark} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </G>
      ) : (
        <G>
          <Ellipse cx="50" cy="47" rx="5.2" ry="4.4" fill="#FFFFFF" />
          <Ellipse cx="70" cy="47" rx="5.2" ry="4.4" fill="#FFFFFF" />
          <Circle cx="50.5" cy="47.3" r="3" fill={eyeGreen} />
          <Circle cx="70.5" cy="47.3" r="3" fill={eyeGreen} />
          <Circle cx="50.5" cy="47.3" r="1.4" fill="#141414" />
          <Circle cx="70.5" cy="47.3" r="1.4" fill="#141414" />
          <Circle cx="51.6" cy="46.2" r="0.9" fill="#FFFFFF" />
          <Circle cx="71.6" cy="46.2" r="0.9" fill="#FFFFFF" />
        </G>
      )}
      {/* Eyebrows: worried when sad */}
      <Path d={sad ? 'M44 41 L55 39' : 'M44 40 Q50 36.5 56 39.5'} stroke={hairDark} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Path d={sad ? 'M76 41 L65 39' : 'M64 39.5 Q70 36.5 76 40'} stroke={hairDark} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <Ellipse cx="43" cy="56" rx="4" ry="2.4" fill={blush} opacity={0.5} />
      <Ellipse cx="77" cy="56" rx="4" ry="2.4" fill={blush} opacity={0.5} />
      {outfit.eye?.art === 'extra' ? <G transform={HEAD_TRANSFORM}><ExtraGlasses id={outfit.eye.id} /></G> : outfit.eye ? <EyeArt item={outfit.eye} /> : null}
      {/* A tricorn unless he wears another hat from the shop */}
      {hideHat ? null : hat.art === 'extra' ? <G transform={HEAD_TRANSFORM}><ExtraHat id={hat.id} /></G>
        : <G transform="translate(60 33) scale(0.74) translate(-60 -30)"><HatArt item={hat} /></G>}
      {outfit.item ? <Gear id={outfit.item.id} /> : null}
      {outfit.pet ? <G transform={cheer ? 'translate(106 42)' : 'translate(96 72)'}><PetArt item={outfit.pet} /></G> : null}
    </Svg>
  );
}

/** Fabio with a speech bubble, used for greetings and feedback. */
export function MedvedSays({ message, mood = 'happy', size = 84 }: {
  message: string;
  mood?: MedvedMood;
  size?: number;
}) {
  const { styles } = useThemedStyles(createStyles);
  const pop = usePop(message);
  const name = usePirateName();
  return (
    <View style={styles.row}>
      <Medved mood={mood} size={size} />
      <Animated.View style={[styles.bubble, pop]} accessible accessibilityLabel={t('{name} says: {message}', { name, message })}>
        <View style={styles.tail} />
        <AppText variant="bodyStrong">{message}</AppText>
      </Animated.View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bubble: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
  tail: {
    position: 'absolute',
    left: -7,
    top: '50%',
    marginTop: -7,
    width: 14,
    height: 14,
    transform: [{ rotate: '45deg' }],
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.borderSubtle,
    backgroundColor: colors.surface,
  },
});
