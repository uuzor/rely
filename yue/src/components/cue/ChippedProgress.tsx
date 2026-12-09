import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cueTick } from '@/constants/motion';
import { useTheme } from '@/hooks/use-theme';

/**
 * Chipped progress — onboarding stepped bar, ported from authdesign.html
 * `.ct-ticks` (segmented tracks, indigo fill grows via scaleX, .5s
 * cubic-bezier(.65,0,.35,1)), thickened into pills per the onboarding spec:
 * one pill per question so remaining count is visible.
 */
function Segment({ filled }: { filled: boolean }) {
  const theme = useTheme();
  const progress = useSharedValue(filled ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(filled ? 1 : 0, { duration: 500, easing: cueTick });
  }, [filled, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
  }));

  return (
    <View
      style={{
        height: 3,
        flex: 1,
        overflow: 'hidden',
        borderRadius: 999,
        backgroundColor: theme.border,
      }}
    >
      <Animated.View
        style={[{ flex: 1, borderRadius: 999, backgroundColor: theme.text }, animatedStyle]}
      />
    </View>
  );
}

export interface ChippedProgressProps {
  total: number;
  /** 0-based index of the current step. */
  current: number;
}

export function ChippedProgress({ total, current }: ChippedProgressProps) {
  return (
    <View
      style={{ flexDirection: 'row', gap: 4 }}
      accessibilityRole="progressbar"
      accessibilityLabel={`Step ${current + 1} of ${total}`}
      accessibilityValue={{ now: current + 1, min: 0, max: total }}
    >
      {Array.from({ length: total }, (_, i) => (
        <Segment key={i} filled={i <= current} />
      ))}
    </View>
  );
}
