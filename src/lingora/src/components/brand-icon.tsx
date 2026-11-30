import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { brand } from '@/constants/brand';

const pirate = require('../../assets/images/grammarbay-mark.png');

/** The pirate in playful mode, a calm monogram in Professional mode. */
export function BrandIcon({ size = 36 }: { size?: number }) {
  if (!brand.gamified) {
    return (
      <View accessible={false} style={{ width: size, height: size, borderRadius: size * 0.24, backgroundColor: '#F5F5F7', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#000000', fontWeight: '700', fontSize: size * 0.5, letterSpacing: -0.5 }}>G</Text>
      </View>
    );
  }
  return <Image source={pirate} style={{ width: size, height: size }} accessible={false} />;
}
