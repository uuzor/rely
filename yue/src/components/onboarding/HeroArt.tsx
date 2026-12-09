import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Radii } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * HeroArt — deliberately minimal: the screen's icon centred in a small
 * soft-tint circle. Replaces the earlier rings/arch artwork (too busy,
 * too big) — identity comes from the tint and the glyph, not line art.
 * Per docs/08 asset sources, custom and theme-adaptive by construction.
 */
export function HeroArt({ children }: { children: ReactNode }) {
  const theme = useTheme();

  return (
    <View
      style={{
        width: 56,
        height: 56,
        borderRadius: Radii.full,
        backgroundColor: theme.backgroundSelected,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}
