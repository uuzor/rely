import type { ReactNode } from 'react';
import { Pressable } from 'react-native';

/**
 * CircleIconButton — authdesign.html `.ct-back` / `.ct-x`: the 36px circular
 * icon button (onboarding Back chevron, close ✕), with the visual kept at
 * 36–40px but the hit target at the app-wide 44px floor.
 *
 * `filled` = chip background always; otherwise transparent until pressed
 * (auth: hover bg --chip, disabled opacity .3).
 */
export interface CircleIconButtonProps {
  icon: ReactNode;
  onPress?: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  filled?: boolean;
}

export function CircleIconButton({
  icon,
  onPress,
  accessibilityLabel,
  disabled = false,
  filled = false,
}: CircleIconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={
        filled
          ? 'h-11 w-11 items-center justify-center rounded-full bg-secondary active:bg-surface-tertiary'
          : 'h-11 w-11 items-center justify-center rounded-full active:bg-secondary'
      }
      style={disabled ? { opacity: 0.3 } : undefined}
    >
      {icon}
    </Pressable>
  );
}
