import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { router } from 'expo-router';

import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 9 of 9 — "What should we call you?" The name used in greetings and
 * reminders. Prefilled from the stored profile when returning to edit;
 * with real Google auth this pre-fills from the account's given name.
 * Empty input falls back to "friend" so the funnel never dead-ends.
 */
export default function NameScreen() {
  const theme = useTheme();
  const [name, setName] = useState('');

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.displayName) setName(state.answers.displayName);
    });
  }, []);

  const submit = async () => {
    await saveAnswer('displayName', name.trim() || 'friend', 11);
    router.push('/done');
  };

  return (
    <OnboardingShell
      centerContent
      step={11}
      title="What should we call you?"
      continueLabel="See my plan"
      onContinue={submit}
    >
      <View style={{ gap: Spacing.two }}>
        <TextInput
          accessibilityLabel="What should we call you"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="words"
          autoCorrect={false}
          maxLength={30}
          returnKeyType="done"
          onSubmitEditing={submit}
          style={{
            minHeight: 56,
            borderRadius: Radii.md,
            backgroundColor: theme.backgroundElement,
            color: theme.text,
            fontFamily: 'TikTokSans_500Medium',
            fontSize: 17,
            lineHeight: 22,
            paddingHorizontal: 16,
          }}
        />
      </View>
    </OnboardingShell>
  );
}
