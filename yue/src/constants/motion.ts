import { Easing } from 'react-native-reanimated';

/**
 * Motion tokens lifted 1:1 from the root HTML design files, so app motion
 * matches the reference designs (see docs/04-design-system-brief.md).
 *
 * - `cueTick`   authdesign.html .ct-ticks/.ct-who: cubic-bezier(.65,0,.35,1)
 * - `cueEase`   landind/bento standard: cubic-bezier(.22,1,.36,1)
 * - `cueToggle` designcues.httml pill toggle: cubic-bezier(.3,1.15,.45,1)
 * - `cuePanel`  Board.html .aip-panel: cubic-bezier(.3,.7,.2,1)
 * - `cueList`   Email.html press states: cubic-bezier(.2,.8,.2,1)
 */
export const cueTick = Easing.bezier(0.65, 0, 0.35, 1);
export const cueEase = Easing.bezier(0.22, 1, 0.36, 1);
export const cueToggle = Easing.bezier(0.3, 1.15, 0.45, 1);
export const cuePanel = Easing.bezier(0.3, 0.7, 0.2, 1);
export const cueList = Easing.bezier(0.2, 0.8, 0.2, 1);

export const cueDuration = {
  micro: 150,
  state: 250,
  screen: 350,
  toggle: 450,
  tick: 500,
  panel: 520,
} as const;
