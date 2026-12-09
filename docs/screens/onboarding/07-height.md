# O7 — Step 4 of 9: What's your height?

**Purpose:** Completes the body baseline with weight (next two steps).
This screen also establishes the **unit system** for all body fields.

**Entry:** 06 Age. **Exit:** → 08 Current weight. Shared chrome per README.

## Layout

```
← Back                     Step 4 of 9
▰▰▰▰▱▱▱▱▱

What's your height?
You can skip this — it just helps us tailor
your plan and track progress.

              [ cm | ft·in ]        ← segmented unit toggle

   metric:        ┌─────────────┐
            −     │     168     │      +
                  └─────────────┘
                     cm

   imperial:  ┌──────┐  ┌──────┐
              │  5′  │  │  6″  │   ← two slim wheels/inputs
              └──────┘  └──────┘
                 ft       in

        [ Skip ]   [ Continue ]
```

## Control & rules

- **Unit toggle first** (segmented `cm | ft·in`), default from device
  locale (`en-US` → imperial, else metric). Choosing here sets
  `unitSystem` used by steps 5–6; user can flip anytime in Profile.
- Metric: single wheel/stepper, range 100–220 cm. Imperial: paired
  ft (3–7) + in (0–11) wheels. Switching units converts the current
  value exactly (168 cm ↔ 5′6″) — no rounding loss beyond display.
- **Skip** → `heightCm = null`; weight steps still work.

## Data in/out

Out: `heightCm` (canonical, nullable), `unitSystem`.
Feeds: Progress body journey, optional BMI-ish context in later
recommendations (never shown as a judgement score in v1).

## Accessibility & components

Unit toggle as segmented control with selected announced; wheels/steppers
labelled. PanelUI: `SegmentedControl`-style chips + wheel-picker custom.
