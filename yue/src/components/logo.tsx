import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

/**
 * Yue logo mark — taken verbatim from Board.html `.aip-logo`:
 * two offset semicircles (upper dome centred 19,20 and lower bowl
 * centred 33,24, radius 17, viewBox 52x44), filled ink in the source.
 *
 * Fill follows the active theme's `text` colour by default (ink on
 * light, near-white on dark) so the same mark works on the themed
 * splash screen; pass `color` to pin it (e.g. white on an indigo tile).
 */
export interface LogoProps {
  /** Display width in points; height derives from the 52x44 viewBox. */
  size?: number;
  color?: string;
}

export function Logo({ size = 104, color }: LogoProps) {
  const theme = useTheme();
  const fill = color ?? theme.text;

  return (
    <Svg width={size} height={(size * 44) / 52} viewBox="0 0 52 44" accessibilityElementsHidden>
      <Path d="M2 20a17 17 0 0 1 34 0z" fill={fill} />
      <Path d="M50 24a17 17 0 0 1-34 0z" fill={fill} />
    </Svg>
  );
}
