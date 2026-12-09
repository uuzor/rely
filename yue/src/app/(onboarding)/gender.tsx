import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Check } from 'lucide-react-native';

import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 10 of 11 — gender, from the Lasta reference (WA0002): two tall
 * side-by-side cards, cutout figure filling the card top, label
 * bottom-center. Adapted to our locks: soft tints (no borders),
 * black-filled check badge, transparent-PNG cutouts (docs/08 §3).
 * "Prefer not to say" is a compact row underneath. Skippable.
 * (The reference's health-consent checkbox arrives with the backend.)
 */
const OPTIONS = [
  { key: 'male', label: 'Male', image: require('@/assets/images/person-male.png') },
  { key: 'female', label: 'Female', image: require('@/assets/images/person-female.png') },
] as const;

export default function GenderScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.gender) setSelected(state.answers.gender);
    });
  }, []);

  const choose = (key: string) => {
    selectionTick();
    setSelected(key);
  };

  return (
    <OnboardingShell
      centerContent
      step={10}
      title="Gender"
      helper="Select your gender"
      canContinue={selected !== null}
      onContinue={async () => {
        await saveAnswer('gender', selected, 10);
        router.push('/name');
      }}
      onSkip={async () => {
        await saveAnswer('gender', null, 10);
        router.push('/name');
      }}
    >
      <View style={{ gap: Spacing.three }}>
        <View style={{ flexDirection: 'row', gap: Spacing.three }}>
          {OPTIONS.map((option) => {
            const isSelected = selected === option.key;
            return (
              <Pressable
                key={option.key}
                accessibilityRole="radio"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={option.label}
                onPress={() => choose(option.key)}
                style={({ pressed }) => ({
                  flex: 1,
                  height: 300,
                  borderRadius: Radii.xxl,
                  overflow: 'hidden',
                  backgroundColor: isSelected || pressed ? theme.backgroundSelected : theme.backgroundElement,
                })}
              >
                <View style={{ position: 'absolute', top: 12, left: 12, zIndex: 2 }}>
                  <CheckBadge selected={isSelected} />
                </View>
                <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
                  <Image
                    source={option.image}
                    style={{ width: '100%', height: '82%' }}
                    contentFit="contain"
                    accessibilityElementsHidden
                  />
                </View>
                <View style={{ backgroundColor: theme.card, paddingVertical: 14, alignItems: 'center' }}>
                  <ThemedText style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 17, lineHeight: 22 }}>
                    {option.label}
                  </ThemedText>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          accessibilityRole="radio"
          accessibilityState={{ selected: selected === 'prefer-not-to-say' }}
          accessibilityLabel="Prefer not to say"
          onPress={() => choose('prefer-not-to-say')}
          style={({ pressed }) => ({
            minHeight: 64,
            borderRadius: Radii.xl,
            paddingHorizontal: 16,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor:
              selected === 'prefer-not-to-say' || pressed ? theme.backgroundSelected : theme.backgroundElement,
          })}
        >
          <CheckBadge selected={selected === 'prefer-not-to-say'} />
          <ThemedText style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 17, lineHeight: 22, flex: 1 }}>
            Prefer not to say
          </ThemedText>
        </Pressable>
      </View>
    </OnboardingShell>
  );
}

function CheckBadge({ selected }: { selected: boolean }) {
  const theme = useTheme();
  if (!selected) {
    return (
      <View
        style={{
          width: 22,
          height: 22,
          borderRadius: Radii.full,
          backgroundColor: theme.card,
        }}
      />
    );
  }
  return (
    <View
      style={{
        width: 22,
        height: 22,
        borderRadius: Radii.full,
        backgroundColor: theme.text,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Check size={12} color={theme.background} strokeWidth={3.5} />
    </View>
  );
}
