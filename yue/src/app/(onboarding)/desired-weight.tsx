import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';

import { SegmentedToggle } from '@/components/cue/SegmentedToggle';
import { ThemedText } from '@/components/themed-text';
import { RulerPicker } from '@/components/onboarding/RulerPicker';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { loadOnboarding, saveAnswer, type UnitSystem } from '@/lib/onboarding-store';

/**
 * Step 6 of 9 — desired (target) weight. "I'm happy where I am" shortcut
 * sets target = current and advances. No helper text (minimal copy).
 */
const KG_PER_LB = 0.4536;
const toDisplay = (kg: number, unit: UnitSystem) => (unit === 'metric' ? Math.round(kg) : Math.round(kg / KG_PER_LB));
const fromDisplay = (v: number, unit: UnitSystem) =>
  Math.round((unit === 'metric' ? v : v * KG_PER_LB) * 10) / 10;

export default function DesiredWeightScreen() {
  const theme = useTheme();
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [kg, setKg] = useState(62);
  const [startKg, setStartKg] = useState<number | null>(null);
  const [heightCm, setHeightCm] = useState<number | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.unitSystem) setUnit(state.answers.unitSystem);
      if (typeof state.answers.heightCm === 'number') setHeightCm(state.answers.heightCm);
      if (typeof state.answers.weightKgStart === 'number') {
        setStartKg(state.answers.weightKgStart);
        setKg(state.answers.weightKgDesired ?? state.answers.weightKgStart);
      } else if (typeof state.answers.weightKgDesired === 'number') {
        setKg(state.answers.weightKgDesired);
      }
    });
  }, []);

  // Healthy-range guidance (per the Lasta reference WA0015), softened to
  // our non-shaming copy: informational only, Continue stays enabled.
  const healthyRange = heightCm
    ? (() => {
        const m2 = Math.pow(heightCm / 100, 2);
        const loKg = 18.5 * m2;
        const hiKg = 24.9 * m2;
        const fmt = (v: number) => (unit === 'metric' ? `${Math.round(v)}` : `${Math.round(v / KG_PER_LB)}`);
        return { loKg, hiKg, text: `${fmt(loKg)} and ${fmt(hiKg)} ${unit === 'metric' ? 'kg' : 'lb'}` };
      })()
    : null;
  const outOfRange = healthyRange ? kg < healthyRange.loKg - 0.05 || kg > healthyRange.hiKg + 0.05 : false;

  const happyWhereIAm = async () => {
    if (startKg === null) return;
    await saveAnswer('weightKgDesired', startKg, 7);
    router.push('/current-build');
  };

  return (
    <OnboardingShell
      centerContent
      step={7}
      title="And your target weight?"
      onContinue={async () => {
        await saveAnswer('weightKgDesired', kg, 7);
        await saveAnswer('unitSystem', unit, 7);
        router.push('/current-build');
      }}
      onSkip={async () => {
        await saveAnswer('weightKgDesired', null, 7);
        router.push('/current-build');
      }}
    >
      <SegmentedToggle
        accessibilityLabel="Target weight unit"
        options={[
          { value: 'metric', label: 'kg' },
          { value: 'imperial', label: 'lb' },
        ]}
        value={unit}
        onChange={setUnit}
      />
      <RulerPicker
        value={toDisplay(kg, unit)}
        onChange={(v) => setKg(fromDisplay(v, unit))}
        min={unit === 'metric' ? 30 : 66}
        max={unit === 'metric' ? 250 : 550}
        unitLabel={unit === 'metric' ? 'kg' : 'lb'}
        accessibilityLabel={`target weight in ${unit === 'metric' ? 'kilograms' : 'pounds'}`}
      />

      {healthyRange && outOfRange ? (
        <View
          style={{
            borderRadius: Radii.xl,
            backgroundColor: theme.backgroundElement,
            padding: Spacing.four,
            gap: 4,
          }}
        >
          <Text
            style={{
              fontFamily: 'TikTokSans_600SemiBold',
              fontSize: 15,
              lineHeight: 20,
              color: theme.destructiveForeground,
            }}
          >
            Outside the healthy range
          </Text>
          <Text
            style={{
              fontFamily: 'TikTokSans_500Medium',
              fontSize: 14,
              lineHeight: 20,
              color: theme.text,
            }}
          >
            For your height, a healthy BMI (18.5–24.9) is between{' '}
            <Text style={{ fontFamily: 'TikTokSans_700Bold' }}>{healthyRange.text}</Text>. You can continue — we&apos;ll
            build up gradually.
          </Text>
        </View>
      ) : null}

      {startKg !== null ? (
        <View style={{ alignItems: 'center', marginTop: Spacing.two }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="I'm happy where I am"
            onPress={happyWhereIAm}
            style={{
              minHeight: 44,
              justifyContent: 'center',
              borderRadius: Radii.full,
              backgroundColor: theme.backgroundElement,
              paddingHorizontal: Spacing.four,
            }}
          >
            <ThemedText type="small">I&apos;m happy where I am</ThemedText>
          </Pressable>
        </View>
      ) : null}
    </OnboardingShell>
  );
}
