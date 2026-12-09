import { Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { selectionTick } from '@/lib/haptics';
import { useTheme } from '@/hooks/use-theme';

/**
 * RulerPicker — the stats-page input (Height / Weights / Age), from the
 * original2.webp reference adapted to our theme: big focal value in
 * accent at left, decade numbers + tick marks on the right, indicator
 * line at centre height, drag vertically to change (snaps per unit).
 * Screen-reader adjustable like a native slider. Colours: value/line
 * indigo accent, current tick black-filled, rest muted — never the
 * reference's purple.
 */
const ITEM_H = 44;
const VIEW_H = 264;

export interface RulerPickerProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  unitLabel?: string;
  accessibilityLabel: string;
}

export function RulerPicker({ value, onChange, min, max, unitLabel, accessibilityLabel }: RulerPickerProps) {
  const theme = useTheme();
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const startValue = useSharedValue(value);

  const panGesture = Gesture.Pan()
    .activeOffsetY([-4, 4])
    .onBegin(() => {
      'worklet';
      startValue.value = value;
    })
    .onUpdate((event) => {
      'worklet';
      const next = Math.min(max, Math.max(min, Math.round(startValue.value - event.translationY / ITEM_H)));
      scheduleOnRN(onChange, next);
    })
    .onEnd(() => {
      'worklet';
      scheduleOnRN(selectionTick);
    });

  const rows = [3, 2, 1, 0, -1, -2, -3]
    .map((delta) => value + delta)
    .filter((v) => v >= min && v <= max);

  return (
    <GestureDetector gesture={panGesture}>
      <View
        accessibilityRole="adjustable"
        accessibilityLabel={`${accessibilityLabel}: ${value}${unitLabel ? ` ${unitLabel}` : ''}`}
        accessibilityValue={{ now: value, min, max }}
        onAccessibilityAction={(event) => {
          if (event.nativeEvent.actionName === 'increment') {
            selectionTick();
            onChange(clamp(value + 1));
          } else if (event.nativeEvent.actionName === 'decrement') {
            selectionTick();
            onChange(clamp(value - 1));
          }
        }}
        style={{ height: VIEW_H, overflow: 'hidden' }}
      >
        {/* ruler ticks + decade labels, right-aligned */}
        <View style={{ position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' }}>
          {rows.map((rowValue) => {
            const isDecade = rowValue % 10 === 0;
            const isCurrent = rowValue === value;
            return (
              <View
                key={rowValue}
                style={{ height: ITEM_H, flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' }}
              >
                <Text
                  style={{
                    width: 36,
                    textAlign: 'right',
                    fontFamily: 'TikTokSans_500Medium',
                    fontSize: 12,
                    color: isCurrent ? theme.text : theme.textSecondary,
                    opacity: isCurrent ? 1 : 0.7,
                  }}
                >
                  {isDecade ? rowValue : ''}
                </Text>
                <View
                  style={{
                    marginLeft: 8,
                    width: isDecade ? 20 : 10,
                    height: 1,
                    backgroundColor: isCurrent ? theme.text : theme.textSecondary,
                    opacity: isCurrent ? 1 : 0.45,
                  }}
                />
              </View>
            );
          })}
        </View>

        {/* indicator line at centre height */}
        <View
          style={{
            position: 'absolute',
            left: 120,
            right: 12,
            top: VIEW_H / 2,
            height: 1,
            backgroundColor: theme.accentForeground,
            opacity: 0.65,
          }}
        />

        {/* big selected value, left of centre */}
        <View
          style={{
            position: 'absolute',
            left: 16,
            top: VIEW_H / 2 - 27,
            flexDirection: 'row',
            alignItems: 'baseline',
          }}
        >
          <Text
            style={{
              fontFamily: 'TikTokSans_600SemiBold',
              fontSize: 44,
              lineHeight: 50,
              letterSpacing: -1,
              color: theme.accentForeground,
            }}
          >
            {value}
          </Text>
          {unitLabel ? (
            <Text
              style={{
                fontFamily: 'TikTokSans_500Medium',
                fontSize: 15,
                color: theme.accentForeground,
                marginLeft: 4,
              }}
            >
              {unitLabel}
            </Text>
          ) : null}
        </View>
      </View>
    </GestureDetector>
  );
}
