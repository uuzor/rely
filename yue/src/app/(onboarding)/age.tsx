import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';

import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 4 of 11 — age as a typed number (per the Lasta reference WA0009):
 * one huge centered value on a numeric keyboard, with a single soft
 * privacy card underneath. Valid range 13–100 gates Continue (error
 * prevention over free-form mistakes); skippable like all body fields.
 */
export default function AgeScreen() {
  const theme = useTheme();
  const [text, setText] = useState('');
  const parsed = Number.parseInt(text, 10);
  const valid = Number.isInteger(parsed) && parsed >= 13 && parsed <= 100;

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (typeof state.answers.ageYears === 'number') setText(String(state.answers.ageYears));
    });
  }, []);

  const submit = async () => {
    if (!valid) return;
    await saveAnswer('ageYears', parsed, 4);
    router.push('/height');
  };

  return (
    <OnboardingShell
      centerContent
      step={4}
      title="How old are you?"
      canContinue={valid}
      onContinue={submit}
      onSkip={async () => {
        await saveAnswer('ageYears', null, 4);
        router.push('/height');
      }}
    >
      <View style={{ alignItems: 'center', gap: Spacing.four }}>
        <TextInput
          accessibilityLabel="Your age in years"
          value={text}
          onChangeText={(v) => setText(v.replace(/[^0-9]/g, '').slice(0, 3))}
          placeholder="23"
          placeholderTextColor={theme.textSecondary}
          keyboardType="number-pad"
          autoFocus
          returnKeyType="done"
          onSubmitEditing={submit}
          selectionColor={theme.accentForeground}
          style={{
            minWidth: 180,
            textAlign: 'center',
            fontFamily: 'TikTokSans_700Bold',
            fontSize: 64,
            lineHeight: 68,
            color: theme.text,
          }}
        />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            borderRadius: Radii.xl,
            backgroundColor: theme.backgroundElement,
            padding: 16,
          }}
        >
          <ShieldCheck size={22} color={theme.accentForeground} />
          <ThemedText type="small" themeColor="textSecondary" style={{ flex: 1, fontSize: 14, lineHeight: 19 }}>
            We use this information to tailor your experience and recommendations.
          </ThemedText>
        </View>
      </View>
    </OnboardingShell>
  );
}
