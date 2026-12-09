import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Check, Plus } from 'lucide-react-native';

import { ThemedText } from '@/components/themed-text';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 3 of 11 — focus area, rebuilt from originalr.webp (left screen):
 * left-aligned bold title, compact pills down the left, and a tall
 * background-removed cutout figure filling the right side (no panel
 * box — she stands on the page like the reference). Selecting Arms or
 * Glutes lights a soft red glow on that body area, as in the reference.
 * Figure: transparent PNG cutout made with rembg from a free Unsplash
 * photo (docs/08 §3); replace with original teacher cutouts later.
 * Multi-select, skippable.
 */
const AREAS = [
  { key: 'arms', label: 'Arms' },
  { key: 'shoulders', label: 'Shoulders' },
  { key: 'abs', label: 'Abs' },
  { key: 'glutes', label: 'Glutes' },
  { key: 'legs', label: 'Legs' },
  { key: 'full-body', label: 'Full Body' },
];

export default function FocusAreaScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.focusAreas?.length) setSelected(state.answers.focusAreas);
    });
  }, []);

  const toggle = (key: string) => {
    selectionTick();
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  return (
    <OnboardingShell
      step={3}
      titleAlign="left"
      title="What's your focus area?"
      canContinue={selected.length > 0}
      onContinue={async () => {
        await saveAnswer('focusAreas', selected, 3);
        router.push('/age');
      }}
      onSkip={async () => {
        await saveAnswer('focusAreas', [], 3);
        router.push('/age');
      }}
    >
      <View style={{ height: 440 }}>
        {/* cutout figure, right side, full height of the stage */}
        <View style={{ position: 'absolute', right: 0, bottom: 0, width: '58%', height: '100%' }}>
          <Image
            source={require('@/assets/images/person-focus.png')}
            style={{ width: '100%', height: '100%' }}
            contentFit="contain"
            accessibilityElementsHidden
          />
          {selected.includes('arms') ? <GlowDot style={{ left: '58%', top: '14%' }} /> : null}
          {selected.includes('glutes') ? <GlowDot style={{ left: '42%', top: '46%' }} /> : null}
        </View>

        {/* pills, left column over the page surface */}
        <View style={{ position: 'absolute', left: 0, top: 0, width: '46%', gap: 10, zIndex: 2 }}>
          {AREAS.map((area) => {
            const isSelected = selected.includes(area.key);
            return (
              <Pressable
                key={area.key}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={area.label}
                onPress={() => toggle(area.key)}
                style={({ pressed }) => ({
                  minHeight: 48,
                  borderRadius: Radii.full,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  backgroundColor: isSelected || pressed ? theme.backgroundSelected : theme.backgroundElement,
                })}
              >
                <ThemedText style={{ fontFamily: 'TikTokSans_500Medium', fontSize: 17, lineHeight: 22 }}>
                  {area.label}
                </ThemedText>
                {isSelected ? (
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
                ) : (
                  <Plus size={18} color={theme.textSecondary} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </OnboardingShell>
  );
}

/** Soft red highlight halo over a body area (reference glow), layered discs. */
function GlowDot({ style }: { style: { left: string; top: string } }) {
  return (
    <View
      pointerEvents="none"
      style={[style, { position: 'absolute', width: 56, height: 56 }]}
    >
      <View
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 999,
          backgroundColor: 'rgba(255, 70, 60, 0.16)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          inset: 10,
          borderRadius: 999,
          backgroundColor: 'rgba(255, 70, 60, 0.28)',
        }}
      />
      <View
        style={{
          position: 'absolute',
          inset: 20,
          borderRadius: 999,
          backgroundColor: 'rgba(255, 70, 60, 0.5)',
        }}
      />
    </View>
  );
}
