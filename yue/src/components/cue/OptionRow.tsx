import { Pressable, View } from 'react-native';
import { Check, Plus } from 'lucide-react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';

/**
 * OptionRow — selectable row (authdesign `.ct-row` geometry, Email type
 * sizes). Text-only for now (icons removed by design direction — identity
 * comes from tint + type hierarchy). Selected = indigo tint fill + filled
 * dark check badge; the whole row is the target.
 */
export interface OptionRowProps {
  title: string;
  subtitle?: string;
  selected: boolean;
  onPress: () => void;
  accessibilityLabel?: string;
}

export function OptionRow({ title, subtitle, selected, onPress, accessibilityLabel }: OptionRowProps) {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole={subtitle ? 'checkbox' : 'radio'}
      accessibilityState={{ selected, checked: selected }}
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={() => {
        selectionTick();
        onPress();
      }}
      style={({ pressed }) => ({
        minHeight: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        borderRadius: Radii.lg,
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: selected || pressed ? theme.backgroundSelected : theme.backgroundElement,
      })}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <ThemedText type="default" style={{ fontSize: 17, lineHeight: 22 }}>
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="small" themeColor="textSecondary">
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      {selected ? (
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 999,
            backgroundColor: theme.text,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Check size={12} color={theme.background} strokeWidth={3.5} />
        </View>
      ) : (
        <Plus size={18} color={theme.textSecondary} />
      )}
    </Pressable>
  );
}
