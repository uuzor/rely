import { Pressable, View } from 'react-native';
import { router } from 'expo-router';

import { Logo } from '@/components/logo';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { ThemedText } from '@/components/themed-text';
import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';

/**
 * O2 — Account choice, studied from Email.html: two full-width tinted
 * rectangles in a column (Email `.sa-row` measurements: 20px side
 * padding, 17px ink text over a muted secondary line) — NO borders in
 * this app: resting rows take the soft surface tint, the selected row
 * takes Email's selection tint (`--sa-sel #dfe3ff` =
 * theme.backgroundSelected). Identity comes from tints/typography only.
 * Text-only, no icons; tapping a row goes straight to sign-in (no
 * intermediate CTA button).
 * Resume-after-relaunch is handled by the root gate (_layout.tsx) on
 * fresh launch only — deliberately NOT here, so Back to Welcome from a
 * step stays on Welcome instead of bouncing forward again.
 */
export default function WelcomeScreen() {
  return (
    <OnboardingShell
      centerContent
      hideBack
      title="Welcome"
      helper="Are you new here, or joining us again?"
      hero={<Logo size={48} />}
    >
      <View style={{ gap: 20, marginTop: 24 }}>
        <ChoiceRow
          onPress={() => router.push({ pathname: '/sign-in', params: { mode: 'new' } })}
          title="I'm new here"
          subtitle="Create my account"
        />
        <ChoiceRow
          onPress={() => router.push({ pathname: '/sign-in', params: { mode: 'returning' } })}
          title="I already have an account"
          subtitle="Sign in to continue"
        />
      </View>
    </OnboardingShell>
  );
}

function ChoiceRow({
  onPress,
  title,
  subtitle,
}: {
  onPress: () => void;
  title: string;
  subtitle: string;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}`}
      onPress={() => {
        selectionTick();
        onPress();
      }}
      style={({ pressed }) => ({
        minHeight: 84,
        paddingHorizontal: 20,
        paddingVertical: 18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderRadius: Radii.xl,
        backgroundColor: pressed ? theme.backgroundSelected : theme.backgroundElement,
      })}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <ThemedText
          style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 17, lineHeight: 22, letterSpacing: -0.1 }}
        >
          {title}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={{ fontSize: 14, lineHeight: 19 }}>
          {subtitle}
        </ThemedText>
      </View>
    </Pressable>
  );
}
