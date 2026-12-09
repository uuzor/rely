import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Minus, Plus } from 'lucide-react-native';

import { SegmentedToggle } from '@/components/cue/SegmentedToggle';
import { ThemedText } from '@/components/themed-text';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { RulerPicker } from '@/components/onboarding/RulerPicker';
import { Radii, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { loadOnboarding, saveAnswer, type UnitSystem } from '@/lib/onboarding-store';

/**
 * Step 4 of 9 — height. Hosts the unit toggle (cm | ft·in) that carries
 * into both weight steps. Canonical storage is centimetres.
 */
const cmToFtIn = (cm: number) => {
  const totalIn = Math.round(cm / 2.54);
  return { ft: Math.floor(totalIn / 12), inch: totalIn % 12 };
};
const ftInToCm = (ft: number, inch: number) => Math.round((ft * 12 + inch) * 2.54);

export default function HeightScreen() {
  const theme = useTheme();
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [cm, setCm] = useState(168);
  const [ftIn, setFtIn] = useState({ ft: 5, inch: 6 });

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.unitSystem) setUnit(state.answers.unitSystem);
      if (typeof state.answers.heightCm === 'number') {
        setCm(state.answers.heightCm);
        setFtIn(cmToFtIn(state.answers.heightCm));
      }
    });
  }, []);

  const canonicalCm = unit === 'metric' ? cm : ftInToCm(ftIn.ft, ftIn.inch);

  const changeUnit = (next: UnitSystem) => {
    if (next === 'imperial') setFtIn(cmToFtIn(cm));
    if (next === 'metric') setCm(ftInToCm(ftIn.ft, ftIn.inch));
    setUnit(next);
  };

  return (
    <OnboardingShell
      centerContent
      step={5}
      title="What's your height?"
      onContinue={async () => {
        await saveAnswer('heightCm', canonicalCm, 5);
        await saveAnswer('unitSystem', unit, 5);
        router.push('/weight');
      }}
      onSkip={async () => {
        await saveAnswer('heightCm', null, 5);
        await saveAnswer('unitSystem', unit, 5);
        router.push('/weight');
      }}
    >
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
        <View style={{ flex: 1, gap: 2 }}>
          <ThemedText style={{ fontFamily: 'TikTokSans_600SemiBold', fontSize: 14, lineHeight: 19 }}>
            Calculate BMI
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary" style={{ fontSize: 12, lineHeight: 16 }}>
            We&apos;ll calculate your BMI to tailor your workouts.
          </ThemedText>
        </View>
      </View>

      <SegmentedToggle
        accessibilityLabel="Height unit"
        options={[
          { value: 'metric', label: 'cm' },
          { value: 'imperial', label: 'ft · in' },
        ]}
        value={unit}
        onChange={changeUnit}
      />

      {unit === 'metric' ? (
        <RulerPicker
          value={cm}
          onChange={setCm}
          min={100}
          max={220}
          unitLabel="cm"
          accessibilityLabel="height in centimetres"
        />
      ) : (
        <View style={{ gap: Spacing.three, marginTop: Spacing.two }}>
          <CompactStepper
            label="Feet"
            value={ftIn.ft}
            min={3}
            max={7}
            onChange={(ft) => setFtIn((prev) => ({ ...prev, ft }))}
          />
          <CompactStepper
            label="Inches"
            value={ftIn.inch}
            min={0}
            max={11}
            onChange={(inch) => setFtIn((prev) => ({ ...prev, inch }))}
          />
        </View>
      )}
    </OnboardingShell>
  );
}

function CompactStepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const theme = useTheme();
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const btn = (disabled: boolean) => ({
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: theme.backgroundElement,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    opacity: disabled ? 0.35 : 1,
  });

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.three }}>
      <ThemedText style={{ flex: 1 }}>{label}</ThemedText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${label}`}
        disabled={value <= min}
        onPress={() => {
          selectionTick();
          onChange(clamp(value - 1));
        }}
        style={btn(value <= min)}
      >
        <Minus size={18} color={theme.text} />
      </Pressable>
      <ThemedText style={{ minWidth: 36, textAlign: 'center', fontFamily: 'TikTokSans_600SemiBold', fontSize: 20, lineHeight: 26 }}>
        {value}
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Increase ${label}`}
        disabled={value >= max}
        onPress={() => {
          selectionTick();
          onChange(clamp(value + 1));
        }}
        style={btn(value >= max)}
      >
        <Plus size={18} color={theme.text} />
      </Pressable>
    </View>
  );
}
