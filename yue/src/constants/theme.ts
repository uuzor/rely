/**
 * App design tokens — sourced from the root HTML design files (see
 * /workspaces/rely/docs/07-html-design-tokens-analysis.md), NOT the Expo
 * template defaults.
 *
 * System: TikTok Sans everywhere · warm-neutral greys · near-black ink buttons ·
 * INDIGO accent (Email.html --sa-ai #4a5cff / --sa-link #2a3bd8,
 * authdesign.html selection tint, designcues.httml #8fa0ff on dark) ·
 * BOTH light and dark modes (bento.html light/dark pairing) — the active
 * set is picked from the OS color scheme in hooks/use-theme.ts.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#161616',
    background: '#ffffff',
    backgroundElement: '#f7f6f3',
    backgroundSelected: '#dfe3ff',
    textSecondary: '#686868',
    card: '#ffffff',
    surface: '#f7f6f3',
    primary: '#111111',
    primaryText: '#f7f6f3',
    accent: '#2a3bd8',
    accentForeground: '#2a3bd8',
    border: 'rgba(22, 22, 22, 0.08)',
    success: '#10b981',
    successForeground: '#047857',
    warning: '#f59e0b',
    warningForeground: '#b45309',
    destructive: '#e5484d',
    destructiveForeground: '#b91c1c',
  },
  dark: {
    text: '#f5f4f0',
    background: '#101012',
    backgroundElement: '#17171a',
    backgroundSelected: '#8fa0ff29',
    textSecondary: '#9ca3af',
    card: '#17171a',
    surface: '#17171a',
    primary: '#f5f5f5',
    primaryText: '#111111',
    accent: '#8fa0ff',
    accentForeground: '#aeb8ff',
    border: 'rgba(255, 255, 255, 0.09)',
    success: '#34d399',
    successForeground: '#34d399',
    warning: '#fbbf24',
    warningForeground: '#fbbf24',
    destructive: '#f15757',
    destructiveForeground: '#f87171',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/** HTML radius scale: controls 12 · buttons/rows 14 · cards 18–22 · pills full. */
export const Radii = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 14,
  xl: 18,
  xxl: 22,
  full: 999,
} as const;

/**
 * TikTok Sans faces are loaded in app/_layout.tsx (@expo-google-fonts/tiktok-sans) and
 * registered as TikTokSans_400Regular / _500Medium / _600SemiBold / _700Bold.
 * ThemedText maps its weights onto those faces explicitly.
 */
export const Fonts = Platform.select({
  ios: {
    sans: 'TikTokSans_400Regular',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'TikTokSans_400Regular',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
