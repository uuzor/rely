import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Onboarding progress persistence (local scaffold until the backend lands).
 * Every step saves its answer + next-step index immediately, so killing
 * the app mid-funnel resumes exactly where the user left off — the
 * behaviour specced in docs/screens/onboarding/README.md § Autosave.
 * TODO(backend): sync this same shape to the auth user record on sign-in.
 */
export const STEP_ROUTES = [
  '/interests',
  '/goal',
  '/focus-area',
  '/age',
  '/height',
  '/weight',
  '/desired-weight',
  '/current-build',
  '/desired-build',
  '/gender',
  '/name',
] as const;

export type UnitSystem = 'metric' | 'imperial';

export interface OnboardingAnswers {
  mode?: 'new' | 'returning';
  interests?: string[];
  mainGoal?: string | null;
  focusAreas?: string[];
  ageYears?: number | null;
  heightCm?: number | null;
  unitSystem?: UnitSystem;
  weightKgStart?: number | null;
  weightKgDesired?: number | null;
  buildStart?: string | null;
  buildDesired?: string | null;
  gender?: string | null;
  displayName?: string;
  notificationsOptedIn?: boolean;
}

export interface OnboardingState {
  complete: boolean;
  signedIn: boolean;
  /** Index into STEP_ROUTES of the next unanswered step (0–10), 11 = done. */
  stepIndex: number;
  answers: OnboardingAnswers;
}

const KEY = 'yue-onboarding-v1';

const EMPTY: OnboardingState = { complete: false, signedIn: false, stepIndex: 0, answers: {} };

export async function loadOnboarding(): Promise<OnboardingState> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<OnboardingState>) };
  } catch {
    return EMPTY;
  }
}

export async function saveOnboarding(state: OnboardingState): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage failure must never block the funnel in the scaffold.
  }
}

/** Persist one answer and advance to `nextStepIndex` (clamped 0–11). */
export async function saveAnswer(
  key: keyof OnboardingAnswers,
  value: OnboardingAnswers[keyof OnboardingAnswers],
  nextStepIndex: number,
): Promise<OnboardingState> {
  const current = await loadOnboarding();
  const next: OnboardingState = {
    ...current,
    stepIndex: Math.max(0, Math.min(STEP_ROUTES.length, nextStepIndex)),
    answers: { ...current.answers, [key]: value },
  };
  await saveOnboarding(next);
  return next;
}

export async function markSignedIn(): Promise<OnboardingState> {
  const current = await loadOnboarding();
  const next = { ...current, signedIn: true };
  await saveOnboarding(next);
  return next;
}

/** Wipe all onboarding progress (dev/testing reset — see Home screen). */
export async function resetOnboarding(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch {
    // Nothing to clean up if storage is unavailable.
  }
}

export async function markComplete(): Promise<OnboardingState> {
  const current = await loadOnboarding();
  const next: OnboardingState = { ...current, complete: true, stepIndex: STEP_ROUTES.length };
  await saveOnboarding(next);
  return next;
}

/** Route a signed-in user should resume at, or null if they belong on welcome. */
export function resumeRoute(state: OnboardingState): string | null {
  if (state.complete) return '/';
  if (!state.signedIn) return null;
  if (state.stepIndex >= STEP_ROUTES.length) return '/done';
  return STEP_ROUTES[state.stepIndex] ?? '/interests';
}
