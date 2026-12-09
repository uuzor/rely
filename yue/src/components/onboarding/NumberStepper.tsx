import { Pressable, Text, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';

import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';
import { ThemedText } from '@/components/themed-text';

/**
 * Big-number stepper for age/height/weight: −/+ circular buttons around a
 * large TikTok Sans value. Tactile, one-handed, no keyboard needed; clamps at
 * min/max instead of erroring.
 */
export interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (value: number) => string;
  accessibilityLabel: string;
}

export function NumberStepper({
  value,
  onChange,
  min,
  max,
  step = 1,
  format,
  accessibilityLabel,
}: NumberStepperProps) {
  const theme = useTheme();
  const clamp = (v: number) => Math.min(max, Math.max(min, v));

  const buttonStyle = (disabled: boolean) => ({
    width: 48,
    height: 48,
    borderRadius: Radii.full,
    backgroundColor: theme.backgroundElement,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    opacity: disabled ? 0.35 : 1,
  });

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${accessibilityLabel}`}
        disabled={value <= min}
        onPress={() => {
          selectionTick();
          onChange(clamp(value - step));
        }}
        style={buttonStyle(value <= min)}
      >
        <Minus size={22} color={theme.text} />
      </Pressable>

      <View style={{ minWidth: 112, alignItems: 'center' }}>
        <Text
          accessibilityLabel={`${accessibilityLabel}: ${format ? format(value) : value}`}
          style={{
            fontFamily: 'TikTokSans_600SemiBold',
            fontSize: 42,
            lineHeight: 48,
            letterSpacing: -1,
            color: theme.text,
          }}
        >
          {format ? format(value) : value}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Increase ${accessibilityLabel}`}
        disabled={value >= max}
        onPress={() => {
          selectionTick();
          onChange(clamp(value + step));
        }}
        style={buttonStyle(value >= max)}
      >
        <Plus size={22} color={theme.text} />
      </Pressable>
    </View>
  );
}

export function StepperCaption({ children }: { children: string }) {
  return (
    <ThemedText type="small" themeColor="textSecondary" style={{ textAlign: 'center' }}>
      {children}
    </ThemedText>
  );
}
