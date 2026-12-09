import { Stack } from 'expo-router';

/**
 * Onboarding stack — lives OUTSIDE (tabs) so the tab bar never flashes
 * before the funnel completes (docs/02-information-architecture.md).
 * Slide transitions follow the question order.
 */
export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
      }}
    />
  );
}
