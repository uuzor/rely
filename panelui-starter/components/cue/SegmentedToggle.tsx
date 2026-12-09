import { useEffect, useState } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Text, selectionTick } from 'panelui-native';
import { cueDuration, cueToggle } from '@/lib/motion';

/**
 * SegmentedToggle — the sliding pill toggle from designcues.httml `.si-tog`:
 * white pill track, indigo gradient thumb (#6a86ff → #3141ff) travelling
 * with a slight overshoot cubic-bezier(.3,1.15,.45,1).
 *
 * Built for two segments (unit toggle cm|ft·in, kg|lb · Premade|Live · List|Map);
 * any count works via measured width.
 */
export interface SegmentedToggleOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SegmentedToggleProps<T extends string = string> {
  options: readonly SegmentedToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel?: string;
}

const TRACK_PADDING = 4;

export function SegmentedToggle<T extends string = string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedToggleProps<T>) {
  const [trackWidth, setTrackWidth] = useState(0);
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const translateX = useSharedValue(0);

  const segmentWidth = trackWidth > 0 ? (trackWidth - TRACK_PADDING * 2) / options.length : 0;

  useEffect(() => {
    if (segmentWidth > 0) {
      translateX.value = withTiming(index * segmentWidth, {
        duration: cueDuration.toggle,
        easing: cueToggle,
      });
    }
  }, [index, segmentWidth, translateX]);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const onLayout = (e: LayoutChangeEvent) => setTrackWidth(e.nativeEvent.layout.width);

  return (
    <View
      onLayout={onLayout}
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      className="flex-row rounded-full border border-border bg-card p-1"
    >
      {segmentWidth > 0 ? (
        <Animated.View
          style={[
            thumbStyle,
            {
              position: 'absolute',
              top: TRACK_PADDING,
              bottom: TRACK_PADDING,
              left: TRACK_PADDING,
              width: segmentWidth,
            },
          ]}
        >
          <LinearGradient
            colors={['#6a86ff', '#3141ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1, borderRadius: 999 }}
          />
        </Animated.View>
      ) : null}
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={option.label}
            onPress={() => {
              selectionTick();
              onChange(option.value);
            }}
            className="min-h-9 flex-1 items-center justify-center rounded-full px-3"
          >
            <Text
              size="sm"
              weight="medium"
              muted={!selected}
              className={selected ? 'text-white' : undefined}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
