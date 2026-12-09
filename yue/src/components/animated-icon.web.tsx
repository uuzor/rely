import Animated, { Keyframe, Easing } from 'react-native-reanimated';

import { Logo } from '@/components/logo';

const DURATION = 300;

// Native splash (app.json plugin, light + dark) covers web first paint;
// the JS overlay is native-only.
export function AnimatedSplashOverlay() {
  return null;
}

const logoKeyframe = new Keyframe({
  0: {
    opacity: 0,
  },
  60: {
    transform: [{ scale: 1.2 }],
    opacity: 0,
    easing: Easing.elastic(1.2),
  },
  100: {
    transform: [{ scale: 1 }],
    opacity: 1,
    easing: Easing.elastic(1.2),
  },
});

/** Home hero: filled ink mark only — no tile, no background (matches native). */
export function AnimatedIcon() {
  return (
    <Animated.View entering={logoKeyframe.duration(DURATION)}>
      <Logo size={56} />
    </Animated.View>
  );
}
