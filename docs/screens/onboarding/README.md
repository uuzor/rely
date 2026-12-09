# Onboarding — overview & shared chrome

The funnel is **9 questions, one per screen**, after splash → account
choice → sign-in. Every form screen (steps 1–9) inherits the chrome and
rules below; each step file only specifies what's different.

## Flow

```
01 Splash ──► 02 Account choice ──► 03 Google sign-in ──► 04 Interests (1/9)
                                                              │
        ┌────────────────────────────────────────────────────────┘
        ▼
05 Goal (2) → 06 Age (3) → 07 Height (4) → 08 Current weight (5)
→ 09 Desired weight (6) → 10 Current build (7) → 11 Desired build (8)
→ 12 Name (9) → 13 Done / your plan ──► Home tab
```

## Shared chrome (steps 1–9)

Top-to-bottom on every question screen — nothing else competes with the
one question:

```
← Back                      Step 3 of 9 ······· (small, muted)
▰▰▰▱▱▱▱▱▱                  ← chipped progress: 9 segmented pills
                             Done = filled · current = filled · ahead = muted
How old are you?             ← the ONE question, large semibold
Helper line beneath.         ← exactly one muted sentence, max

[ answer control ]           ← card grid / chips / wheel / stepper / input

        [ Skip ]   [ Continue ]    ← sticky bottom footer (safe-area aware)
```

Rules:
- **Continue** is the only primary button; disabled-looking (muted) until
  a valid answer exists, but never removed (no layout jump).
- **Skip** is a quiet text button, present on steps 1–8. Skipping stores
  `null` for that field and moves on — profile can complete it later.
  Step 9 (name) has no Skip; it pre-fills from Google (see step file).
- **Back** (top-left chevron) returns to the previous question **with the
  previous answer intact and editable**. Back from step 1 goes to sign-in.
- **Autosave:** every Continue/Skip immediately saves that answer +
  `onboardingStep` to the backend. If the app is killed or the user
  returns later, splash/sign-in resumes at the first unanswered step.
- **No dead ends:** every field is either answerable or skippable; invalid
  input explains itself under the control, never via a blocking dialog.
- Haptics: light tick on select/continue. Transitions: horizontal slide in
  the direction of travel.
- Analytics per step: `onboarding_step_viewed`, `_completed`, `_skipped`
  with `step` param (never the body values themselves).

## Unit & sensitive-field rules (steps 3–8)

- One **unit toggle** lives on step 4 (Height: cm | ft·in) and carries into
  both weight steps (kg | lb). Default follows device locale; the toggle
  converts the shown value, never data loss.
- Canonical storage is metric (`heightCm`, `weightKg`); display converts.
- Age/height/weight/build screens share one helper pattern: *"Only used
  for your plan. You can skip this and change it anytime in Profile."*
  Shown verbatim on first sensitive screen (Age), shortened after.

## Component mapping (PanelUI)

`Screen` shell + custom `ChippedProgress` (9 pills) · option `Card`/`Chip`
with check state · wheel/stepper for numbers · `Input` for name ·
`Button` (primary Continue, ghost Skip). Implement `ChippedProgress` once
in onboarding layout so steps can't drift.
