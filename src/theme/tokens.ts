export const Colors = {
  // Base palette
  page: '#f2f1ed',
  white: '#ffffff',
  fog: '#e7e6e1',
  line: '#d3d2cc',
  idle: '#a6a5a0',
  ink: '#111111',
  ink70: 'rgba(17, 17, 17, 0.7)',
  ink12: 'rgba(17, 17, 17, 0.12)',
  ink06: 'rgba(17, 17, 17, 0.06)',

  // White alphas
  white60: 'rgba(255, 255, 255, 0.6)',
  white45: 'rgba(255, 255, 255, 0.45)',
  white25: 'rgba(255, 255, 255, 0.25)',
  white14: 'rgba(255, 255, 255, 0.14)',

  // Text
  textPrimary: '#111111',
  textSecondary: '#5f5e5a',
  textTertiary: '#9c9b96',

  // Signals & posters
  lemon: '#eef23c',
  posterViolet: '#8b6cf2',
  danger: '#e5484d',
  dangerSoft: '#fde8e8',

  // Candy palette
  apricot: '#f9b552',
  apricotSoft: '#fcdda9',
  pink: '#f6a9e0',
  pinkSoft: '#fbd5f0',
  lavender: '#bba8f6',
  lavenderSoft: '#ddd3fb',
  sky: '#a7d0f8',
  skySoft: '#d5e9fc',
  mint: '#a6e5c0',
  mintSoft: '#d3f3e0',

  // Dark surfaces (session call)
  darkBg: '#141413',
  darkSurface: '#222220',
  darkBorder: 'rgba(255, 255, 255, 0.12)',
} as const;

export type AvatarTone = 'apricot' | 'pink' | 'lavender' | 'sky' | 'mint';

export const AvatarToneColors: Record<AvatarTone, string> = {
  apricot: Colors.apricot,
  pink: Colors.pink,
  lavender: Colors.lavender,
  sky: Colors.sky,
  mint: Colors.mint,
};

export const Fonts = {
  light: 'Urbanist_300Light',
  regular: 'Urbanist_400Regular',
  medium: 'Urbanist_500Medium',
  semiBold: 'Urbanist_600SemiBold',
  bold: 'Urbanist_700Bold',
  displayBlack: 'BigShouldersDisplay_900Black',
  displayBold: 'BigShouldersDisplay_700Bold',
} as const;

export const Typography = {
  displayHero: {
    fontFamily: Fonts.medium,
    fontSize: 44,
    lineHeight: 44,
    letterSpacing: -1.6,
  },
  displayL: {
    fontFamily: Fonts.regular,
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: -0.8,
  },
  numberXL: {
    fontFamily: Fonts.light,
    fontSize: 76,
    lineHeight: 76,
    letterSpacing: -3,
  },
  numberM: {
    fontFamily: Fonts.medium,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.6,
  },
  headingM: {
    fontFamily: Fonts.medium,
    fontSize: 22,
    lineHeight: 27,
    letterSpacing: -0.3,
  },
  headingS: {
    fontFamily: Fonts.medium,
    fontSize: 19,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  titleL: {
    fontFamily: Fonts.semiBold,
    fontSize: 17,
    lineHeight: 22,
  },
  titleLMedium: {
    fontFamily: Fonts.medium,
    fontSize: 17,
    lineHeight: 22,
  },
  titleM: {
    fontFamily: Fonts.semiBold,
    fontSize: 15,
    lineHeight: 20,
  },
  bodyM: {
    fontFamily: Fonts.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyMMedium: {
    fontFamily: Fonts.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyS: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 19,
  },
  bodySMedium: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    lineHeight: 19,
  },
  bodySSemiBold: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    lineHeight: 19,
  },
  buttonL: {
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    lineHeight: 20,
  },
  buttonM: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    lineHeight: 18,
  },
  captionSemiBold: {
    fontFamily: Fonts.semiBold,
    fontSize: 12,
    lineHeight: 16,
  },
  captionMedium: {
    fontFamily: Fonts.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  captionRegular: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    lineHeight: 16,
  },
  microSemiBold: {
    fontFamily: Fonts.semiBold,
    fontSize: 10,
    lineHeight: 12,
  },
  micro: {
    fontFamily: Fonts.medium,
    fontSize: 10,
    lineHeight: 12,
  },
} as const;

export const Radii = {
  card: 28,
  hero: 32,
  cardSm: 24,
  notice: 22,
  pill: 999,
  buttonL: 30,
  chip: 20,
  tag: 13,
} as const;
