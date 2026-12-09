import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  // Indigo links follow the system theme's accent-foreground (both modes
  // pass contrast); everything else uses the theme `text` colour.
  const color = theme[themeColor ?? (type === 'linkPrimary' ? 'accentForeground' : 'text')];

  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

// TikTok Sans faces are loaded in app/_layout.tsx; weights map to the separate
// registered faces (fontWeight alone does not select a cut on native).
const styles = StyleSheet.create({
  small: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 14,
    lineHeight: 20,
  },
  smallBold: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 14,
    lineHeight: 20,
  },
  default: {
    fontFamily: 'TikTokSans_500Medium',
    fontSize: 16,
    lineHeight: 24,
  },
  // H1 — the screen question. Identical everywhere (matches onboarding shell).
  title: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
  },
  // H2 — section headings, one step below H1.
  subtitle: {
    fontFamily: 'TikTokSans_600SemiBold',
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.3,
  },
  link: {
    fontFamily: 'TikTokSans_400Regular',
    lineHeight: 30,
  },
  linkPrimary: {
    fontFamily: 'TikTokSans_500Medium',
    lineHeight: 30,
  },
  code: {
    fontFamily: Fonts.mono,
    fontWeight: Platform.select({ android: 700 }) ?? 500,
    fontSize: 12,
  },
});
