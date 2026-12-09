import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';

import { OptionRow } from '@/components/cue/OptionRow';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { Spacing } from '@/constants/theme';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 1 of 10 — interests (multi-select). Text-only rows for now
 * (icons removed by design direction); any count is valid.
 */
// Max 4 options (locked): the two pillars + plans. Categories like
// breathwork/live classes live in the library filters later, not here.
const OPTIONS: { key: string; label: string; subtitle: string }[] = [
  { key: 'yoga', label: 'Yoga videos', subtitle: 'Gentle to flowing routines' },
  { key: 'pilates', label: 'Pilates', subtitle: 'Core, posture and control' },
  { key: 'plans', label: 'Workout plans', subtitle: 'Follow a plan day by day' },
  { key: 'events', label: 'Wellness events near me', subtitle: 'Get out and meet people' },
];

export default function InterestsScreen() {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.interests?.length) setSelected(state.answers.interests);
    });
  }, []);

  const toggle = (key: string) =>
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  return (
    <OnboardingShell
      centerContent
      step={1}
      title="What are you interested in?"
      canContinue={selected.length > 0}
      onContinue={async () => {
        await saveAnswer('interests', selected, 1);
        router.push('/goal');
      }}
      onSkip={async () => {
        await saveAnswer('interests', [], 1);
        router.push('/goal');
      }}
    >
      <View style={{ gap: Spacing.one }}>
        {OPTIONS.map((option) => (
          <OptionRow
            key={option.key}
            title={option.label}
            subtitle={option.subtitle}
            selected={selected.includes(option.key)}
            onPress={() => toggle(option.key)}
          />
        ))}
      </View>
    </OnboardingShell>
  );
}
