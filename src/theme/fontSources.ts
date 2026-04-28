import { Fonts } from '@/constants/fonts';
import { FontSource } from 'expo-font';

export const fontSources: Record<string, FontSource> = {
  [Fonts.fontFamily
    .Regular]: require('../../src/assets/fonts/OutfitRegular.ttf'),
  [Fonts.fontFamily.Medium]: require('../../src/assets/fonts/OutfitMedium.ttf'),
  [Fonts.fontFamily
    .SemiBold]: require('../../src/assets/fonts/OutfitSemiBold.ttf'),
  [Fonts.fontFamily.Bold]: require('../../src/assets/fonts/OutfitBold.ttf'),
  [Fonts.fontFamily
    .ExtraBold]: require('../../src/assets/fonts/OutfitExtraBold.ttf'),
};
