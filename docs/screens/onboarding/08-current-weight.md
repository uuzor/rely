# O8 — Step 5 of 9: Your current weight

**Purpose:** Records the **"former / start"** point of the body journey
(Progress: former → now → desired). First body-journey anchor.

**Entry:** 07 Height. **Exit:** → 09 Desired weight. Shared chrome per README.

## Layout

```
← Back                     Step 5 of 9
▰▰▰▰▰▱▱▱▱

What's your weight right now?
This is your starting point — you can skip it,
and update it anytime in Profile.

              [ kg | lb ]          ← carried from O7 toggle

        ┌───────────────────┐
  −     │        68         │     +
        └───────────────────┘
           kg  (or lb)             ← wheel/stepper, whole units
           (decimal .5 allowed
            via stepper taps)

        [ Skip ]   [ Continue ]
```

## Control & rules

- Same wheel/stepper pattern as O7; unit from `unitSystem` (toggle
  available here too, stays in sync with step 6).
- Ranges: 30–250 kg (66–550 lb) display-clamped; value outside range
  clamps with helper text, never errors.
- **Skip** → baseline stays empty; Progress treats first future check-in
  as the start point (see data model § BodyBaseline).
- Copy is deliberately neutral ("starting point", never "current problem").

## Data in/out

Out: `weightKgStart` (+ `recordedAt` = completion time) — the **former**
anchor. Never overwritten later; later weigh-ins become CheckIns.

## Accessibility & components

As O7. PanelUI: segmented chips + wheel/stepper custom component.
