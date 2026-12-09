# O4 — Step 1 of 9: What are you interested in?

**Purpose:** First personalisation signal. Drives Home recommendations and
the Done-screen plan. Wide net on purpose — refine later in Profile.

**Entry:** Google sign-in (new) or resume. **Exit:** → 05 Main goal.
Shared chrome per [onboarding README](./README.md).

## Layout

```
← Back                     Step 1 of 9
▰▱▱▱▱▱▱▱▱

What are you interested in?
Pick anything that sounds good — you can change these later.

[🧘 Yoga videos        ] [🩰 Pilates          ]
[📋 Workout plans      ] [🌬 Breathwork       ]
[🧎 Mobility & stretch ] [🎥 Live online      ]
[🎉 Wellness events    ] [🔔 A gentle routine]  ← cards, 2-col grid
near me                      / reminder habit

[ chips / cards scroll if needed ]

        [ Skip ]   [ Continue ]
```

## Control & rules

- **Multi-select cards** (2-column grid, icon + label; soft grey resting
  state, primary fill + ✓ when selected). Whole card is the tap target.
- Options (v1, tap to finalise copy): `Yoga videos`, `Pilates`,
  `Workout plans`, `Breathwork & meditation`, `Mobility & flexibility`,
  `Live online classes`, `Wellness events near me`, `Building a routine`.
  (Later: Sound baths, Strength, Dance… — grid is data-driven.)
- **Continue** requires ≥1 selected; **Skip** stores `interests = []` and
  Home falls back to "popular this week".
- No timers, no "select exactly 3" — any number, including all.

## Data in/out

Out: `interests[]` (keys). Feeds: 05 goal options ordering, 13 Done plan,
Home feed. Analytics: step events only (values excluded).

## Accessibility & components

Checkbox semantics per card; selected announced. PanelUI: `Card` grid +
lucide icons (`Flower2` yoga, `AudioLines` breathwork, `CalendarHeart`
events…) — final icon per option in implementation PR. Reduced-data mode:
cards render text-only fine.
