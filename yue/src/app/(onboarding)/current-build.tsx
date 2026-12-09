import { useEffect, useState } from 'react';
import { router } from 'expo-router';

import { BuildGrid, type BuildOption } from '@/components/onboarding/BuildGrid';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/** Step 7 of 9 — current build (the "former" qualitative anchor). */
const OPTIONS: BuildOption[] = [
  { key: 'slim', label: 'Slim', variant: 'slim' },
  { key: 'average', label: 'Average', variant: 'average' },
  { key: 'athletic', label: 'Athletic', variant: 'athletic' },
  { key: 'curvy', label: 'Curvy', variant: 'curvy' },
  { key: 'muscular', label: 'Muscular', variant: 'muscular' },
  { key: 'unsure', label: 'Not sure', variant: 'unsure' },
];

export default function CurrentBuildScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.buildStart) setSelected(state.answers.buildStart);
    });
  }, []);

  return (
    <OnboardingShell
      step={8}
      title="How would you describe your build right now?"
      canContinue={selected !== null}
      onContinue={async () => {
        await saveAnswer('buildStart', selected === 'unsure' ? null : selected, 8);
        router.push('/desired-build');
      }}
      onSkip={async () => {
        await saveAnswer('buildStart', null, 8);
        router.push('/desired-build');
      }}
    >
      <BuildGrid options={OPTIONS} selected={selected} onSelect={setSelected} />
    </OnboardingShell>
  );
}
