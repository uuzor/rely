import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { router } from 'expo-router';

import { ChippedProgress } from '@/components/cue/ChippedProgress';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { STEP_ROUTES } from '@/lib/onboarding-store';

/**
 * Shared onboarding chrome (docs/screens/onboarding/README.md):
 * back circle + small progress ticks centered in the top row (authdesign
 * `.ct-top` layout, no "Step n of 9" text), centered title/helper, one
 * answer control in the middle, Skip + Continue pinned at the bottom
 * inside the safe area. Continue is visible-but-muted until valid, so
 * the layout never jumps.
 */
export interface OnboardingShellProps {
  /** 1–9 for form steps; omit for welcome/sign-in/done (no progress chips). */
  step?: number;
  title: string;
  helper?: string;
  /** Illustration/icon art rendered above the title. */
  hero?: ReactNode;
  children: ReactNode;
  continueLabel?: string;
  canContinue?: boolean;
  onContinue?: () => void;
  onSkip?: () => void;
  /** Hide the back button (first screen of the funnel). */
  hideBack?: boolean;
  /**
   * Center of attention: vertically center the whole group (hero +
   * question + answer control) between header and footer, so the focal
   * control sits at the screen's centre instead of the upper third.
   * Opt-in per screen — long list screens (Interests/Goal/Done) stay
   * top-aligned and scrollable.
   */
  centerContent?: boolean;
  /** Title alignment. Default 'center'; the reference's list screens (focus area) use 'left'. */
  titleAlign?: 'center' | 'left';
}

export function OnboardingShell({
  step,
  title,
  helper,
  hero,
  children,
  continueLabel = 'Continue',
  canContinue = true,
  onContinue,
  onSkip,
  hideBack = false,
  centerContent = false,
  titleAlign = 'center',
}: OnboardingShellProps) {
  const theme = useTheme();

  return (
    <ThemedView style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        {/* Header grid: fixed 44pt side slots (back flush-left, Skip
            flush-right) with the label+ticks truly centered between
            them — equal sides are what makes the centre accurate. */}
        <View style={styles.topRow}>
          <View style={[styles.sideSlot, { alignItems: 'flex-start' }]}>
            {hideBack ? null : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))}
                style={styles.backButton}
              >
                <ChevronLeft size={20} color={theme.text} />
              </Pressable>
            )}
          </View>

          <View style={styles.headerCenter}>
            {step ? (
              <>
                <Text style={[styles.headerLabel, { color: theme.text }]} numberOfLines={1}>
                  {step <= 3 ? 'Getting started' : 'Almost ready'}
                </Text>
                <View style={styles.ticksWrap}>
                  <ChippedProgress total={STEP_ROUTES.length} current={step - 1} />
                </View>
              </>
            ) : null}
          </View>

          <View style={[styles.sideSlot, { alignItems: 'flex-end' }]}>
            {onSkip ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Skip this question"
                onPress={onSkip}
                style={styles.skipButton}
              >
                <ThemedText type="small" themeColor="textSecondary">
                  Skip
                </ThemedText>
              </Pressable>
            ) : null}
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[styles.content, centerContent && styles.contentCentered]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {hero ? <View style={styles.hero}>{hero}</View> : null}
          <ThemedText style={[styles.title, { textAlign: titleAlign }]}>{title}</ThemedText>
          {helper ? (
            <ThemedText type="small" themeColor="textSecondary" style={styles.helper}>
              {helper}
            </ThemedText>
          ) : null}
          <View style={styles.answer}>{children}</View>
        </ScrollView>

        {onContinue ? (
          <View style={styles.footer}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={continueLabel}
              accessibilityState={{ disabled: !canContinue }}
              disabled={!canContinue}
              onPress={onContinue}
              style={[
                styles.continueButton,
                { backgroundColor: canContinue ? theme.primary : theme.backgroundElement },
              ]}
            >
              <Text
                style={{
                  fontFamily: 'TikTokSans_600SemiBold',
                  fontSize: 16,
                  color: canContinue ? theme.primaryText : theme.textSecondary,
                }}
              >
                {continueLabel}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1, paddingHorizontal: 16, gap: Spacing.one },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
  },
  sideSlot: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerCenter: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 5 },
  ticksWrap: { width: 76 },
  headerLabel: { fontFamily: 'TikTokSans_500Medium', fontSize: 11, lineHeight: 14 },
  content: { paddingTop: Spacing.one, paddingBottom: Spacing.two, gap: Spacing.one },
  contentCentered: { flexGrow: 1, justifyContent: 'center', paddingVertical: Spacing.three },
  hero: { alignItems: 'center', marginBottom: Spacing.one },
  title: {
    fontFamily: 'TikTokSans_700Bold',
    fontSize: 30,
    lineHeight: 36,
    letterSpacing: -0.8,
    textAlign: 'center',
  },
  helper: { marginTop: Spacing.one, textAlign: 'center', paddingHorizontal: Spacing.two },
  answer: { marginTop: Spacing.five, gap: Spacing.two },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
  },
  skipButton: { height: 44, minWidth: 44, justifyContent: 'center', alignItems: 'flex-end' },
  continueButton: {
    flex: 1,
    minHeight: 56,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
