import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useThemedStyles, type ThemeColors } from '@/constants/theme';

import { t } from '@/lib/i18n';
import { DefaultAvatar } from '@/components/default-avatar';
import { PirateArt } from '@/components/pirate-art';
import { usePirateOf } from '@/features/game/public-pirate';

type AvatarProps = {
  name?: string | null;
  uri?: string | null;
  /** Shows this person's pirate: as the picture without a photo, as a small badge next to a photo. */
  userId?: string | null;
  size?: number;
  /** Hide the pirate badge on a photo (e.g. where the pirate is shown big next to it). */
  noBadge?: boolean;
};

/**
 * Profile picture: the photo with the person's pirate as a small badge, or the
 * pirate alone when there is no photo, otherwise a neutral silhouette.
 */
export function Avatar({ name, uri, userId, size = 48, noBadge }: AvatarProps) {
  const pirate = usePirateOf(userId);
  const { styles } = useThemedStyles(createStyles);
  // Remember which URL failed, so a new URL gets a fresh attempt.
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const showImage = !!uri && uri !== failedUri;
  const borderRadius = size * 0.36;

  const badge = showImage && pirate && !noBadge && size >= 40 ? Math.round(size * 0.46) : 0;

  return (
    <View style={{ width: size, height: size }}>
    <View
      style={[styles.container, { width: size, height: size, borderRadius }]}
      accessibilityRole="image"
      accessibilityLabel={name ? `Profile picture of ${name}` : t("Profile picture")}
    >
      {showImage ? (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={150}
          onError={() => setFailedUri(uri)}
        />
      ) : pirate ? (
        <PirateArt outfit={pirate} size={size} />
      ) : (
        <DefaultAvatar size={size} />
      )}
    </View>
    {badge && pirate ? (
      <View accessible={false} style={[styles.badge, { width: badge, height: badge, borderRadius: badge / 2, right: -badge * 0.18, bottom: -badge * 0.18 }]}>
        <PirateArt outfit={pirate} size={badge * 1.15} />
      </View>
    ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  badge: {
    position: 'absolute',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  container: {
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
