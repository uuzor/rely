import { useEffect, useState } from 'react';
import { router } from 'expo-router';

import { BuildGrid, type BuildOption } from '@/components/onboarding/BuildGrid';
import { OnboardingShell } from '@/components/onboarding/OnboardingShell';
import type { BuildVariant } from '@/components/onboarding/BuildSilhouette';
import { loadOnboarding, saveAnswer } from '@/lib/onboarding-store';

/**
 * Step 8 of 9 — desired build. Mirrors step 7 exactly; the "Not sure"
 * slot becomes "Same as now" when a current build was recorded.
 */
export default function DesiredBuildScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const [buildStart, setBuildStart] = useState<string | null>(null);

  useEffect(() => {
    loadOnboarding().then((state) => {
      if (state.answers.buildStart) setBuildStart(state.answers.buildStart);
      if (state.answers.buildDesired) setSelected(state.answers.buildDesired);
      else if (state.answers.buildStart) setSelected('same');
    });
  }, []);

  const options: BuildOption[] = [
    { key: 'slim', label: 'Slim', variant: 'slim' },
    { key: 'average', label: 'Average', variant: 'average' },
    { key: 'athletic', label: 'Athletic', variant: 'athletic' },
    { key: 'curvy', label: 'Curvy', variant: 'curvy' },
    { key: 'muscular', label: 'Muscular', variant: 'muscular' },
    buildStart
      ? { key: 'same', label: 'Same as now', variant: buildStart as BuildVariant }
      : { key: 'unsure', label: 'Not sure', variant: 'unsure' },
  ];

  const resolved = selected === 'same' ? buildStart : selected === 'unsure' ? null : selected;

  return (
    <OnboardingShell
      step={9}
      title="And the build you're working towards?"
      canContinue={selected !== null}
      onContinue={async () => {
        await saveAnswer('buildDesired', resolved, 9);
        router.push('/gender');
      }}
      onSkip={async () => {
        await saveAnswer('buildDesired', null, 9);
        router.push('/gender');
      }}
    >
      <BuildGrid options={options} selected={selected} onSelect={setSelected} />
    </OnboardingShell>
  );
}
