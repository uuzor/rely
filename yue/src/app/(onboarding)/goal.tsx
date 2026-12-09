import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { ArrowRight, Check } from 'lucide-react-native';

import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 2 of 11 — main goal, rebuilt from workout.webp's left screen
 * ("What motivated you most?"): tall rows with a figure tile first,
 * label on the same line, arrow trailing. Selected = solid ink fill
 * (our black-filled state, ref's coral gradient adapted to theme)
 * with a white tile; resting = soft tint with muted arrow.
 * Figures are our background-removed cutouts in white tiles.
 */
const OPTIONS: { key: string; label: string; image: number; fit: 'contain' | 'cover' }[] = [
  { key: 'lose_weight', label: 'Lose weight', image: require('@/assets/images/person-female.png'), fit: 'contain' },
  { key: 'tone_up', label: 'Tone up & feel stronger', image: require('@/assets/images/person-male.png'), fit: 'contain' },
  { key: 'calm_sleep', label: 'Feel calmer & sleep better', image: require('@/assets/images/person-focus.png'), fit: 'contain' },
  { key: 'events', label: 'Get out to events & meet people', image: require('@/assets/images/focus.jpg'), fit: 'cover' },
];

export default function GoalScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.mainGoal) setSelected(state.answers.mainGoal);
    });
  }, []);

  return (
    <OnboardingShell
      centerContent
      step={2}
      title="What's your main goal?"
      canContinue={selected !== null}
      onContinue={async () => {
        await saveAnswer('mainGoal', selected, 2);
        router.push('/focus-area');
      }}
      onSkip={async () => {
        await saveAnswer('mainGoal', null, 2);
        router.push('/focus-area');
      }}
    >
      <View style={{ gap: Spacing.three }}>
        {OPTIONS.map((option) => {
          const isSelected = selected === option.key;
          return (
            <Pressable
              key={option.key}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={option.label}
              onPress={() => {
                selectionTick();
                setSelected(option.key);
              }}
              style={({ pressed }) => ({
                minHeight: 92,
                borderRadius: Radii.xxl,
                paddingHorizontal: 14,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                backgroundColor: isSelected ? theme.primary : pressed ? theme.backgroundSelected : theme.backgroundElement,
              })}
            >
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 18,
                  overflow: 'hidden',
                  backgroundColor: theme.card,
                }}
              >
                <Image
                  source={option.image}
                  style={{ width: '100%', height: '100%' }}
                  contentFit={option.fit}
                  accessibilityElementsHidden
                />
              </View>
              <ThemedText
                style={{
                  flex: 1,
                  fontFamily: 'TikTokSans_500Medium',
                  fontSize: 17,
                  lineHeight: 22,
                  color: isSelected ? theme.primaryText : theme.text,
                }}
              >
                {option.label}
              </ThemedText>
              {isSelected ? (
                <Check size={20} color={theme.primaryText} strokeWidth={2.5} />
              ) : (
                <ArrowRight size={18} color={theme.textSecondary} />
              )}
            </Pressable>
          );
        })}
      </View>
    </OnboardingShell>
  );
}
