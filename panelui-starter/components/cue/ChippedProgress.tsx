import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useCSSVariable } from 'uniwind';
import { cueDuration, cueTick } from '@/lib/motion';

/**
 * Chipped progress — the onboarding stepped bar.
 *
 * Direct port of authdesign.html `.ct-ticks`: segmented tracks with an
 * ink/accent fill that grows via scaleX over .5s cubic-bezier(.65,0,.35,1),
 * thickened into pills per docs/screens/onboarding (one pill per question,
 * so the user can see how many are left). Completed segments are full;
 * the current segment animates its fill when `current` changes.
 */
function Segment({ filled }: { filled: boolean }) {
  const [fill] = useCSSVariable(['--color-accent-foreground']) as (string | undefined)[];
  const progress = useSharedValue(filled ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(filled ? 1 : 0, {
      duration: cueDuration.tick,
      easing: cueTick,
    });
  }, [filled, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
  }));

  return (
    <View className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-tertiary">
      <Animated.View
        className="flex-1 rounded-full"
        style={[{ backgroundColor: fill }, animatedStyle]}
      />
    </View>
  );
}

export interface ChippedProgressProps {
  /** Total number of segments (onboarding: 9). */
  total: number;
  /** 0-based index of the current step. Segments before it are done. */
  current: number;
  accessibilityLabel?: string;
}

export function ChippedProgress({ total, current, accessibilityLabel }: ChippedProgressProps) {
  return (
    <View
      className="flex-row gap-1"
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel ?? `Step ${current + 1} of ${total}`}
      accessibilityValue={{ now: current + 1, min: 0, max: total }}
    >
      {Array.from({ length: total }, (_, i) => (
        <Segment key={i} filled={i <= current} />
      ))}
    </View>
  );
}
