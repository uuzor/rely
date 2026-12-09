import { Pressable, View } from 'react-native';
import { Check } from 'lucide-react-native';

import { BuildSilhouette, type BuildVariant } from '@/components/onboarding/BuildSilhouette';
import { ThemedText } from '@/components/themed-text';
import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { selectionTick } from '@/lib/haptics';

export interface BuildOption {
  key: string;
  label: string;
  variant: BuildVariant;
}

/**
 * Build picker — a column of wide rectangle cards. Each card's figure is
 * the leading element and is rendered much taller than the card (132pt
 * figure in a 92pt card), centered vertically so it spills above and
 * below the box; the label sits on the same line beside the figure.
 * Selected = indigo tint fill + solid ink figure + black check badge.
 * Card spacing (28pt) absorbs the overflow; container padding gives the
 * first/last figures room to spill.
 */
export function BuildGrid({
  options,
  selected,
  onSelect,
}: {
  options: BuildOption[];
  selected: string | null;
  onSelect: (key: string) => void;
}) {
  const theme = useTheme();

  return (
    <View style={{ gap: 28, paddingVertical: 24 }}>
      {options.map((option) => {
        const isSelected = selected === option.key;
        return (
          <Pressable
            key={option.key}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={option.label}
            onPress={() => {
              selectionTick();
              onSelect(option.key);
            }}
            style={({ pressed }) => ({
              height: 92,
              borderRadius: Radii.xl,
              paddingHorizontal: 16,
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: isSelected || pressed ? theme.backgroundSelected : theme.backgroundElement,
            })}
          >
            <View
              style={{
                width: 96,
                height: 132,
                marginVertical: -20,
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
              }}
            >
              <BuildSilhouette variant={option.variant} selected={isSelected} height={132} />
            </View>

            <ThemedText
              style={{
                flex: 1,
                fontFamily: 'TikTokSans_500Medium',
                fontSize: 17,
                lineHeight: 22,
                color: isSelected ? theme.text : theme.textSecondary,
              }}
            >
              {option.label}
            </ThemedText>

            {isSelected ? (
              <View
                style={{
                  position: 'absolute',
                  top: 10,
                  right: 12,
                  width: 22,
                  height: 22,
                  borderRadius: Radii.full,
                  backgroundColor: theme.text,
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 3,
                }}
              >
                <Check size={12} color={theme.background} strokeWidth={3.5} />
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}
