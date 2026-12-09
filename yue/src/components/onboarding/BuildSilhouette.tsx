import Svg, { Circle, Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

export type BuildVariant = 'slim' | 'average' | 'athletic' | 'curvy' | 'muscular' | 'unsure';

/** Half-widths (in the 56x84 viewBox) at shoulder / waist / hip per build. */
const WIDTHS: Record<Exclude<BuildVariant, 'unsure'>, { shoulder: number; waist: number; hip: number }> = {
  slim: { shoulder: 10, waist: 8, hip: 10 },
  average: { shoulder: 13, waist: 11, hip: 13 },
  athletic: { shoulder: 16, waist: 10, hip: 14 },
  curvy: { shoulder: 13, waist: 9, hip: 17 },
  muscular: { shoulder: 18, waist: 12, hip: 15 },
};

/**
 * Respectful abstract figure for the build steps — same neutral figure,
 * width variation only (no gender markers, no ranking implied by order).
 * Selected figures fill solid ink; resting figures use a soft muted fill.
 * Authored SVG (see docs/08 asset sources). `height` scales the figure
 * (width derives from the 56x84 viewBox) — build cards render it taller
 * than the card so it spills above and below.
 */
export function BuildSilhouette({
  variant,
  selected,
  height = 84,
}: {
  variant: BuildVariant;
  selected: boolean;
  height?: number;
}) {
  const theme = useTheme();
  const cx = 28;
  const width = Math.round((height * 56) / 84);

  if (variant === 'unsure') {
    return (
      <Svg width={width} height={height} viewBox="0 0 56 84">
        <Circle cx={cx} cy={42} r={17} fill="none" stroke={theme.textSecondary} strokeWidth={2.5} />
        <Path
          d={`M ${cx - 6} 34 a6.5 6.5 0 1 1 9 5.6 c-2 .8-3 1.6-3 3.4`}
          fill="none"
          stroke={theme.textSecondary}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <Circle cx={cx} cy={52} r={1.8} fill={theme.textSecondary} />
      </Svg>
    );
  }

  const { shoulder: hs, waist: hw, hip: hh } = WIDTHS[variant];
  const fill = selected ? theme.text : theme.textSecondary;
  const fillOpacity = selected ? 1 : 0.5;
  const body = [
    `M ${cx - hs * 0.45} 20`,
    `L ${cx - hs} 27`,
    `Q ${cx - hw} 38 ${cx - hw} 48`,
    `Q ${cx - hh} 57 ${cx - hh} 64`,
    `L ${cx - hh + 2} 78`,
    `L ${cx + hh - 2} 78`,
    `L ${cx + hh} 64`,
    `Q ${cx + hh} 57 ${cx + hw} 48`,
    `Q ${cx + hw} 38 ${cx + hs} 27`,
    `L ${cx + hs * 0.45} 20`,
    'Z',
  ].join(' ');

  return (
    <Svg width={width} height={height} viewBox="0 0 56 84">
      <Circle cx={cx} cy={10} r={8} fill={fill} fillOpacity={fillOpacity} />
      <Path d={body} fill={fill} fillOpacity={fillOpacity} />
    </Svg>
  );
}
