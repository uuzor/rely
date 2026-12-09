import { useEffect, useState } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cueDuration, cueToggle } from '@/constants/motion';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { ThemedText } from '@/components/themed-text';

/**
 * SegmentedToggle — designcues.httml `.si-tog` port: pill track with a
 * sliding thumb travelling with the slight-overshoot
 * cubic-bezier(.3,1.15,.45,1). Selected thumb is solid ink
 * (`theme.primary` — black in light, white in dark, per the clean
 * reference's black cm segment), aligned to the app's button colour.
 * Built for two segments (cm | ft·in · kg | lb); any count works.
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
  const theme = useTheme();
  const [trackWidth, setTrackWidth] = useState(0);
  const index = Math.max(0, options.findIndex((o) => o.value === value));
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
      style={{
        flexDirection: 'row',
        borderRadius: 999,
        backgroundColor: theme.backgroundElement,
        padding: TRACK_PADDING,
      }}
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
          <View
            style={{ flex: 1, borderRadius: 999, backgroundColor: theme.primary }}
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
            style={{
              minHeight: 44,
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
              paddingHorizontal: 12,
            }}
          >
            <ThemedText
              type="small"
              themeColor={selected ? undefined : 'textSecondary'}
              style={selected ? { color: theme.primaryText } : undefined}
            >
              {option.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}
