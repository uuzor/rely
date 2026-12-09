import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Text, selectionTick } from 'panelui-native';
import { useCSSVariable } from 'uniwind';

/**
 * OptionRow — the selectable row from authdesign.html `.ct-row`:
 * 40px icon tile, title + muted subtitle, whole row is the target.
 * Selected = indigo tint fill (auth #f3f5fe pattern, now the app accent)
 * + indigo-tinted tile border + check. Selection is never colour-only.
 */
export interface OptionRowProps {
  title: string;
  subtitle?: string;
  /** Icon node for the 40px tile — pass a lucide icon sized 20. */
  icon?: ReactNode;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}

export function OptionRow({
  title,
  subtitle,
  icon,
  selected,
  onPress,
  accessibilityLabel,
}: OptionRowProps) {
  const [accentFg] = useCSSVariable(['--color-accent-foreground']) as (string | undefined)[];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={() => {
        selectionTick();
        onPress();
      }}
      className={
        selected
          ? 'min-h-14 flex-row items-center gap-3.5 rounded-lg bg-accent px-3 py-2.5'
          : 'min-h-14 flex-row items-center gap-3.5 rounded-lg px-3 py-2.5 active:bg-secondary'
      }
    >
      {icon ? (
        <View
          className={
            selected
              ? 'h-10 w-10 items-center justify-center rounded-lg border border-accent-foreground/25 bg-card'
              : 'h-10 w-10 items-center justify-center rounded-lg border border-border bg-card'
          }
        >
          {icon}
        </View>
      ) : null}
      <View className="min-w-0 flex-1 gap-0.5">
        <Text weight="medium">{title}</Text>
        {subtitle ? (
          <Text size="sm" muted>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {selected ? <Check size={18} color={accentFg} /> : null}
    </Pressable>
  );
}
