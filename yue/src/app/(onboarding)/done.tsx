import { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Heart, Scale, Target, Zap } from 'lucide-react-native';
import Animated, { FadeIn, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { successTick } from '@/lib/haptics';
import { loadOnboarding, markComplete, type OnboardingAnswers } from '@/lib/onboarding-store';

/**
 * Done — success confirmation in the congrats.webp language: confetti
 * pieces over a black rounded-square bolt tile, "Congrats!" title,
 * a stats row built from their onboarding answers, then automatic
 * routing Home (~2s). Tap anywhere to skip ahead. No paragraphs.
 */
const AUTO_ADVANCE_MS = 2100;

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

const GOAL_LABELS: Record<string, string> = {
  lose_weight: 'Lose weight',
  tone_up: 'Tone up',
  calm_sleep: 'Calmer & sleep',
  events: 'Events & people',
};

export default function DoneScreen() {
  const theme = useTheme();
  const [answers, setAnswers] = useState<OnboardingAnswers>({});
  const finished = useRef(false);

  const goHome = useCallback(async () => {
    if (finished.current) return;
    finished.current = true;
    await markComplete();
    router.replace('/');
  }, []);

  useEffect(() => {
    loadOnboarding().then((state) => setAnswers(state.answers));
    successTick();
    const timer = setTimeout(() => {
      void goHome();
    }, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [goHome]);

  const name = answers.displayName?.trim() || 'friend';
  const goalText = answers.mainGoal ? (GOAL_LABELS[answers.mainGoal] ?? answers.mainGoal) : null;
  const focusCount = answers.focusAreas?.length ?? 0;
  const targetText =
    typeof answers.weightKgDesired === 'number'
      ? answers.unitSystem === 'imperial'
        ? `${Math.round(answers.weightKgDesired / 0.4536)} lb`
        : `${Math.round(answers.weightKgDesired)} kg`
      : null;

  const stats = [
    goalText ? { key: 'goal', icon: <Target size={20} color={theme.accentForeground} />, value: goalText, tint: theme.backgroundSelected } : null,
    focusCount > 0
      ? {
          key: 'focus',
          icon: <Heart size={20} color={theme.destructiveForeground} />,
          value: `${focusCount} focus area${focusCount === 1 ? '' : 's'}`,
          tint: theme.backgroundSelected,
        }
      : null,
    targetText
      ? { key: 'target', icon: <Scale size={20} color={theme.successForeground} />, value: targetText, tint: theme.backgroundSelected }
      : null,
  ].filter((s): s is NonNullable<typeof s> => s !== null);

  return (
    <ThemedView style={styles.root}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Congrats, ${name}. Tap to continue.`}
        onPress={() => void goHome()}
        style={styles.pressable}
      >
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

            <Animated.View entering={FadeInUp.delay(300).duration(450)} style={{ alignItems: 'center', gap: 6 }}>
              <ThemedText style={[styles.title, { color: theme.text }]}>Congrats!</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                {name}, your plan is ready.
              </ThemedText>
            </Animated.View>

            {stats.length > 0 ? (
              <Animated.View entering={FadeInUp.delay(500).duration(450)} style={styles.statsRow}>
                {stats.map((stat) => (
                  <View key={stat.key} style={{ alignItems: 'center', gap: 6, minWidth: 76 }}>
                    <View style={[styles.statIcon, { backgroundColor: stat.tint }]}>{stat.icon}</View>
                    <ThemedText type="small" style={{ textAlign: 'center' }}>
                      {stat.value}
                    </ThemedText>
                  </View>
                ))}
              </Animated.View>
            ) : null}
          </View>
        </SafeAreaView>
      </Pressable>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  pressable: { flex: 1 },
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
    marginTop: Spacing.two,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
