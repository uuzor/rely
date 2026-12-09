import * as Haptics from 'expo-haptics';

/**
 * Immediate tactile feedback for selections (UX principle 8: every action
 * gets visible — here also physical — feedback within ~100ms, so users
 * never wonder whether a tap registered). Fire-and-forget: haptics must
 * never block or break interaction (unsupported contexts reject quietly).
 */
export function selectionTick(): void {
  void Haptics.selectionAsync().catch(() => {});
}

/** Success confirmation buzz (e.g. onboarding completion). */
export function successTick(): void {
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}
