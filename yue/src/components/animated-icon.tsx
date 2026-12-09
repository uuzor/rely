import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  Keyframe,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Logo } from '@/components/logo';
import { cueEase } from '@/constants/motion';
import { useTheme } from '@/hooks/use-theme';

/**
 * System-theme-aware splash overlay — mark only, no text, no coloured
 * background (just the themed page colour behind a transparent mark).
 *
 * The native splash (app.json plugin, light + `dark` variants) shows the
 * same small filled mark while JS loads; this overlay takes over on the
 * matching themed background:
 *   1. mark fades/scales in at centre over 650ms (cueEase),
 *   2. holds a full second so the entrance always completes,
 *   3. fades the whole overlay out over 500ms and unmounts (~2.2s total).
 * One deterministic timeline (withDelay) — no timers racing measured
 * layout. Colours come from useTheme(): filled ink mark on light,
 * filled near-white mark on dark. Reduced-motion users get a static
 * mark with a short hold.
 */
const MARK_IN_MS = 650;
const FADE_OUT_DELAY_MS = 1650;
const FADE_OUT_MS = 500;

export function AnimatedSplashOverlay() {
  const theme = useTheme();
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const markOpacity = useSharedValue(0);
  const markScale = useSharedValue(0.92);
  const containerOpacity = useSharedValue(1);

  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (!cancelled) setReduceMotion(enabled);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!started) return;

    if (reduceMotion) {
      markOpacity.value = 1;
      markScale.value = 1;
      containerOpacity.value = withDelay(
        600,
        withTiming(0, { duration: 250, easing: cueEase }, (finished) => {
          if (finished) scheduleOnRN(setVisible, false);
        }),
      );
      return;
    }

    markOpacity.value = withTiming(1, { duration: MARK_IN_MS, easing: cueEase });
    markScale.value = withTiming(1, { duration: MARK_IN_MS, easing: cueEase });
    containerOpacity.value = withDelay(
      FADE_OUT_DELAY_MS,
      withTiming(0, { duration: FADE_OUT_MS, easing: cueEase }, (finished) => {
        if (finished) scheduleOnRN(setVisible, false);
      }),
    );
  }, [started, reduceMotion, containerOpacity, markOpacity, markScale]);

  const markStyle = useAnimatedStyle(() => ({
    opacity: markOpacity.value,
    transform: [{ scale: markScale.value }],
  }));

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[styles.splashOverlay, { backgroundColor: theme.background }, containerStyle]}
      onLayout={() => {
        if (!started) {
          SplashScreen.hideAsync().finally(() => setStarted(true));
        }
      }}
      accessibilityLabel="yue"
    >
      <Animated.View style={markStyle}>
        <Logo size={56} />
      </Animated.View>
    </Animated.View>
  );
}

const DURATION = 600;

const logoKeyframe = new Keyframe({
  0: {
    transform: [{ scale: 1.3 }],
    opacity: 0,
  },
  40: {
    transform: [{ scale: 1.3 }],
    opacity: 0,
    easing: Easing.elastic(0.7),
  },
  100: {
    opacity: 1,
    transform: [{ scale: 1 }],
    easing: Easing.elastic(0.7),
  },
});

/**
 * Home-screen hero icon: just the Board logo mark — filled ink (black in
 * light mode, near-white in dark, via the theme), no tile, no background,
 * no glow. Small (56pt) to match the splash mark.
 */
export function AnimatedIcon() {
  return (
    <Animated.View entering={logoKeyframe.duration(DURATION)}>
      <Logo size={56} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
});
