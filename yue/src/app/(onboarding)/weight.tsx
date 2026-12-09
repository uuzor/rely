import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';

import { SegmentedToggle } from '@/components/cue/SegmentedToggle';
import { RulerPicker } from '@/components/onboarding/RulerPicker';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { loadOnboarding, saveAnswer, type UnitSystem } from '@/lib/onboarding-store';

/**
 * Step 6 of 11 — current weight: the "former / start" anchor of the body
 * journey. Ruler picker + a live BMI card (per the Lasta reference
 * WA0031) when height is known: value + category on the left in a
 * semantic colour, one short advice line on the right. Canonical kg.
 */
const KG_PER_LB = 0.4536;
const toDisplay = (kg: number, unit: UnitSystem) => (unit === 'metric' ? Math.round(kg) : Math.round(kg / KG_PER_LB));
const fromDisplay = (v: number, unit: UnitSystem) =>
  Math.round((unit === 'metric' ? v : v * KG_PER_LB) * 10) / 10;

type BmiCategory = { label: string; advice: string; tone: 'success' | 'warning' | 'destructive' };

function bmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5)
    return { label: 'Underweight', advice: 'A gentle plan can help you gain strength and energy.', tone: 'warning' };
  if (bmi < 25)
    return { label: 'Healthy', advice: "You're in a healthy range — we'll help you maintain it.", tone: 'success' };
  if (bmi < 30)
    return { label: 'Overweight', advice: 'Small, steady steps can help you reach a healthier range.', tone: 'warning' };
  return { label: 'Obese', advice: "We'll build a gentle, personalised plan to help you get there.", tone: 'destructive' };
}

export default function WeightScreen() {
  const theme = useTheme();
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [kg, setKg] = useState(68);
  const [heightCm, setHeightCm] = useState<number | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.unitSystem) setUnit(state.answers.unitSystem);
      if (typeof state.answers.weightKgStart === 'number') setKg(state.answers.weightKgStart);
      if (typeof state.answers.heightCm === 'number') setHeightCm(state.answers.heightCm);
    });
  }, []);

  const bmi = heightCm ? kg / Math.pow(heightCm / 100, 2) : null;
  const category = bmi ? bmiCategory(bmi) : null;
  const categoryColor = category
    ? category.tone === 'success'
      ? theme.successForeground
      : category.tone === 'warning'
        ? theme.warningForeground
        : theme.destructiveForeground
    : theme.text;

  return (
    <OnboardingShell
      centerContent
      step={6}
      title="What's your weight right now?"
      onContinue={async () => {
        await saveAnswer('weightKgStart', kg, 6);
        await saveAnswer('unitSystem', unit, 6);
        router.push('/desired-weight');
      }}
      onSkip={async () => {
        await saveAnswer('weightKgStart', null, 6);
        await saveAnswer('unitSystem', unit, 6);
        router.push('/desired-weight');
      }}
    >
      <SegmentedToggle
        accessibilityLabel="Weight unit"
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
        accessibilityLabel={`weight in ${unit === 'metric' ? 'kilograms' : 'pounds'}`}
      />
      {bmi && category ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: Spacing.four,
            borderRadius: Radii.xl,
            backgroundColor: theme.backgroundElement,
            padding: Spacing.four,
          }}
        >
          <View style={{ gap: 2 }}>
            <ThemedText type="small">Your BMI:</ThemedText>
            <Text
              style={{
                fontFamily: 'TikTokSans_700Bold',
                fontSize: 28,
                lineHeight: 32,
                color: categoryColor,
              }}
            >
              {bmi.toFixed(1)}
            </Text>
            <Text
              style={{
                fontFamily: 'TikTokSans_600SemiBold',
                fontSize: 13,
                lineHeight: 17,
                color: categoryColor,
              }}
            >
              {category.label}
            </Text>
          </View>
          <ThemedText style={{ flex: 1, fontSize: 14, lineHeight: 20 }}>{category.advice}</ThemedText>
        </View>
      ) : null}
    </OnboardingShell>
  );
}
