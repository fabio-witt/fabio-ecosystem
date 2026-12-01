import { useState } from 'react';
import { Image, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui';
import { pictureFor } from '@/features/learn/content/word-pictures';

/**
 * A small picture for concrete words (egg, child, book …), so new words stick
 * to an image. Drawn by Twemoji (CC-BY 4.0) so it looks the same on every
 * device; without a connection the emoji itself is shown.
 */
function twemojiUrl(emoji: string) {
  const points = [...emoji].map((char) => char.codePointAt(0)!.toString(16));
  const withJoiner = points.includes('200d');
  const code = (withJoiner ? points : points.filter((point) => point !== 'fe0f')).join('-');
  return `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code}.svg`;
}

/** The picture for a word, found from its English meaning (or the word itself in the English course). */
export function pictureOf(courseId: string, word: string, meaning?: string) {
  return pictureFor(courseId === 'en' ? word : meaning ?? '');
}

export function WordPicture({ courseId, word, meaning, size = 88, style }: {
  courseId: string; word: string; meaning?: string; size?: number; style?: StyleProp<ViewStyle>;
}) {
  const emoji = pictureOf(courseId, word, meaning);
  const [failed, setFailed] = useState(false);
  if (!emoji) return null;
  return (
    <View accessible={false} style={[{ width: size, height: size, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }, style]}>
      {failed ? (
        <AppText style={{ fontSize: size * 0.8, lineHeight: size }}>{emoji}</AppText>
      ) : (
        <Image source={{ uri: twemojiUrl(emoji) }} style={{ width: size, height: size }} resizeMode="contain" onError={() => setFailed(true)} />
      )}
    </View>
  );
}

/** Any emoji drawn the same way on every device (Twemoji), e.g. for category tiles. */
export function EmojiPicture({ emoji, size = 40 }: { emoji: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <AppText accessible={false} style={{ fontSize: size * 0.8, lineHeight: size }}>{emoji}</AppText>
    : <Image accessible={false} source={{ uri: twemojiUrl(emoji) }} style={{ width: size, height: size }} resizeMode="contain" onError={() => setFailed(true)} />;
}
