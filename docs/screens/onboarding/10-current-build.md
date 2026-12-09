# O10 — Step 7 of 9: How would you describe your build now?

**Purpose:** Captures perceived build — the qualitative half of the body
journey (former build), complementing weight. Used for plan framing and
Progress "build journey", never for medical labelling.

**Entry:** 09 Desired weight. **Exit:** → 11 Desired build. Shared chrome.

## Layout

```
← Back                     Step 7 of 9
▰▰▰▰▰▰▰▱▱

How would you describe
your build right now?
Pick the closest one — there's no wrong answer.

  (silhouette) (silhouette) (silhouette)
      Slim       Average     Athletic
  (silhouette) (silhouette) (silhouette)
      Curvy      Muscular    Not sure

        [ Skip ]   [ Continue ]
```

## Control & rules

- **Single-select silhouette cards** (2–3 col grid): simple, gender-
  neutral abstract human silhouettes varying in width/muscle suggestion
  only. Label under each; selected = primary ring + ✓.
- Options (keys): `slim`, `average`, `athletic`, `curvy`, `muscular`,
  `unsure` ("Not sure" also covers prefer-not-to-say; tapping it is an
  answer, distinct from Skip below but same data effect `null`).
- Art direction guardrails: no faces/gender markers, no "before/after"
  framing, no ranking implied by position (order above is presentational,
  copy never calls any option better/worse).
- **Skip** → `buildStart = null`.

## Data in/out

Out: `buildStart` — the **former build** anchor; rendered in Progress
alongside start weight and later check-ins.

## Accessibility & components

Cards as radio buttons; silhouette `accessibilityLabel` = option name
only (don't describe bodies to screen readers beyond the chosen word).
PanelUI: `Card` grid + SVG silhouette assets (to commission in assets/).
