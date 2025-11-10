/**
 * Typography constants for the application
 * Using Lexend font family from Google Fonts
 */

export const FontFamily = {
  regular: 'Lexend_400Regular',
  bold: 'Lexend_700Bold',
} as const;

export const FontWeights = {
  regular: '400' as const,
  bold: '700' as const,
};

export type FontFamilyType = typeof FontFamily[keyof typeof FontFamily];
