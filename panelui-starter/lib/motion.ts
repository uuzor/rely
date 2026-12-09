import { Easing } from 'react-native-reanimated';

/**
 * Motion tokens lifted from the root HTML design files — the same curves the
 * web previews run, so app motion matches the reference designs 1:1.
 *
 * - `cueTick`   authdesign.html `.ct-ticks i::after` / `.ct-who`:
 *               cubic-bezier(.65,0,.35,1) .5s — progress fills & word swaps.
 * - `cueEase`   landind/bento standard: cubic-bezier(.22,1,.36,1) — fades,
 *               card entrances, sheet/panel movement.
 * - `cueToggle` designcues.httml pill-toggle thumb: cubic-bezier(.3,1.15,.45,1)
 *               — slight overshoot, used by SegmentedToggle.
 * - `cuePanel`  Board.html `.aip-panel`: cubic-bezier(.3,.7,.2,1) .52s — side
 *               panels & schedule sheet slides.
 * - `cueList`   Email.html press/hover: cubic-bezier(.2,.8,.2,1) — list states.
 */
export const cueTick = Easing.bezier(0.65, 0, 0.35, 1);
export const cueEase = Easing.bezier(0.22, 1, 0.36, 1);
export const cueToggle = Easing.bezier(0.3, 1.15, 0.45, 1);
export const cuePanel = Easing.bezier(0.3, 0.7, 0.2, 1);
export const cueList = Easing.bezier(0.2, 0.8, 0.2, 1);

/** Durations (ms) as used across the HTML files, by role. */
export const cueDuration = {
  /** Hover/press colour changes (Email .15s, auth .2s). */
  micro: 150,
  /** Option select, chip toggles. */
  state: 250,
  /** Screen transitions (gentle horizontal slide). */
  screen: 350,
  /** Segmented-toggle thumb travel (designcues .45–.5s). */
  toggle: 450,
  /** Progress-segment fill (auth .ct-ticks .5s). */
  tick: 500,
  /** Side panel / sheet slides (Board .52s). */
  panel: 520,
} as const;
