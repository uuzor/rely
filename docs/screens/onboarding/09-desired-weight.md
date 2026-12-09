# O9 — Step 6 of 9: Your desired weight

**Purpose:** Records the **target** of the body journey. Pairs with O8 to
draw former → desired in Progress from day one.

**Entry:** 08 Current weight. **Exit:** → 10 Current build. Shared chrome.

## Layout

```
← Back                     Step 6 of 9
▰▰▰▰▰▰▱▱▱

And your target weight?
No wrong answer — this just shapes your plan.
You're in control of it, always.

              [ kg | lb ]

        ┌───────────────────┐
  −     │        62         │     +
        └───────────────────┘
           kg

        [ I'm happy where I am ]   ← shortcut chip
        [ Skip ]   [ Continue ]
```

## Control & rules

- Identical control to O8; initial wheel position = current weight if
  answered, else last-used personal default.
- **"I'm happy where I am"** shortcut: sets desired = current (if known)
  and auto-continues. If current was skipped, chip hides.
- **Skip** → `weightKgDesired = null` (target unset; Progress shows
  "set a target anytime"). Desired can be *above* current (gain) —
  wheel allows both directions, no directional validation.
- Goal-aware helper (only copy variation): if `mainGoal = lose_weight`,
  helper becomes *"A steady, realistic target works best — we'll build
  you up gently."* Keep it one line, never prescriptive numbers.

## Data in/out

Out: `weightKgDesired` (nullable). Feeds: Progress target line, 13 Done
plan summary ("Your target: 62 kg"), recommendation pacing.

## Accessibility & components

As O8, plus shortcut as a real button. PanelUI: chips + wheel/stepper.
