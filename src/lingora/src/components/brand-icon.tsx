import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import { brand } from '@/constants/brand';

const pirate = require('../../assets/images/grammarbay-mark.png');

/** The pirate for GrammarBay, a calm monogram for Linguaprax. */
export function BrandIcon({ size = 36 }: { size?: number }) {
  if (!brand.gamified) {
    return (
      <View accessible={false} style={{ width: size, height: size, borderRadius: size * 0.24, backgroundColor: '#1F3A5F', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: size * 0.42, letterSpacing: -0.5 }}>Lp</Text>
      </View>
    );
  }
  return <Image source={pirate} style={{ width: size, height: size }} accessible={false} />;
}
