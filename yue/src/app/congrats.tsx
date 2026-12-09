import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Clock, Dumbbell, Flame, Zap } from 'lucide-react-native';
import Animated, { FadeIn, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick, successTick } from '@/lib/haptics';
import { useEffect } from 'react';

/**
 * Workout congrats — congrats.webp adapted: confetti over a black
 * rounded-square bolt tile, "Congrats!" title, three stat chips
 * (kcal / minutes / actions) in semantic tints, and a centered black
 * pill Save that returns Home. Stats are scaffold values for the
 * demo workout until the player reports real ones.
 */
const CONFETTI = [
  { left: '12%', top: '8%', w: 14, h: 4, rotate: '24deg', delay: 0 },
  { left: '24%', top: '16%', w: 6, h: 6, rotate: '0deg', delay: 60 },
  { left: '38%', top: '5%', w: 10, h: 3, rotate: '-18deg', delay: 120 },
  { left: '58%', top: '10%', w: 5, h: 5, rotate: '0deg', delay: 40 },
  { left: '68%', top: '18%', w: 14, h: 4, rotate: '32deg', delay: 100 },
  { left: '82%', top: '7%', w: 6, h: 6, rotate: '0deg', delay: 160 },
  { left: '88%', top: '20%', w: 10, h: 3, rotate: '-26deg', delay: 80 },
  { left: '6%', top: '24%', w: 5, h: 5, rotate: '0deg', delay: 140 },
  { left: '92%', top: '30%', w: 12, h: 4, rotate: '14deg', delay: 200 },
  { left: '18%', top: '30%', w: 8, h: 3, rotate: '42deg', delay: 220 },
] as const;

const CONFETTI_COLORS = ['#2a3bd8', '#10b981', '#f59e0b', '#e5484d'] as const;

export default function CongratsScreen() {
  const theme = useTheme();

  useEffect(() => {
    successTick();
  }, []);

  const stats = [
    {
      key: 'kcal',
      icon: <Flame size={20} color={theme.successForeground} fill={theme.successForeground} />,
      tint: `${theme.success}2E`,
      value: '225 kcal',
    },
    {
      key: 'time',
      icon: <Clock size={20} color={theme.warningForeground} />,
      tint: `${theme.warning}2E`,
      value: '25 min',
    },
    {
      key: 'actions',
      icon: <Dumbbell size={20} color={theme.destructiveForeground} />,
      tint: `${theme.destructive}2E`,
      value: '15 actions',
    },
  ];

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <View style={styles.stage}>
          {CONFETTI.map((piece, i) => (
            <Animated.View
              key={i}
              entering={FadeIn.delay(piece.delay).duration(350)}
              style={{
                position: 'absolute',
                left: piece.left,
                top: piece.top,
                width: piece.w,
                height: piece.h,
                borderRadius: piece.w === piece.h ? 999 : 2,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                transform: [{ rotate: piece.rotate }],
              }}
            />
          ))}

          <Animated.View
            entering={ZoomIn.duration(550).springify().damping(13)}
            style={[styles.boltTile, { backgroundColor: theme.primary }]}
          >
            <Zap size={44} color={theme.primaryText} fill={theme.primaryText} />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(300).duration(450)} style={{ alignItems: 'center' }}>
            <ThemedText style={[styles.title, { color: theme.text }]}>Congrats!</ThemedText>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(500).duration(450)} style={styles.statsRow}>
            {stats.map((stat) => (
              <View key={stat.key} style={{ alignItems: 'center', gap: 6, minWidth: 80 }}>
                <View style={[styles.statIcon, { backgroundColor: stat.tint }]}>{stat.icon}</View>
                <ThemedText style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 14, lineHeight: 18, textAlign: 'center' }}>
                  {stat.value}
                </ThemedText>
              </View>
            ))}
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(650).duration(450)} style={{ alignItems: 'center', marginTop: Spacing.two }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Save and go home"
              onPress={() => {
                selectionTick();
                router.replace('/');
              }}
              style={({ pressed }) => [
                styles.saveButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Text style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 16, color: theme.primaryText }}>Save</Text>
            </Pressable>
          </Animated.View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 16 },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.five,
  },
  boltTile: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.five,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    minWidth: 180,
    minHeight: 52,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.five,
  },
});
