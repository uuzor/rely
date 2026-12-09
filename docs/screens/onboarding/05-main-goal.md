# O5 — Step 2 of 9: What's your main goal?

**Purpose:** The one thing the plan optimises for. Single main goal keeps
the Done-screen plan (and later recommendations) honest.

**Entry:** 04 Interests. **Exit:** → 06 Age. Shared chrome per README.

## Layout

```
← Back                     Step 2 of 9
▰▰▱▱▱▱▱▱

What's your main goal?
Choose the one that matters most right now.

┌─────────────────────────────────┐
│ ⚖  Lose weight                  │
├─────────────────────────────────┤
│ 💪 Tone up & feel stronger      │  ← full-width option rows,
├─────────────────────────────────┤    icon + label + radio/check
│ 🧘 Move & bend more easily      │
├─────────────────────────────────┤
│ 🌙 Feel calmer & sleep better   │
├─────────────────────────────────┤
│ 🔁 Build a steady routine       │
├─────────────────────────────────┤
│ 🎉 Get out to events & meet     │
│    people                       │
├─────────────────────────────────┤
│ ✨ Just feel generally well     │
└─────────────────────────────────┘

        [ Skip ]   [ Continue ]
```

## Control & rules

- **Single-select option rows** (full-width cards, one per row ≥56px).
  Selected = primary soft fill + filled radio/check. Tap another = moves
  selection (radio behaviour).
- Options (keys in `()`): Lose weight (`lose_weight`), Tone up / feel
  stronger (`tone_up`), Move & bend more easily — flexibility/mobility
  (`flexibility`), Feel calmer & sleep better (`calm_sleep`), Build a
  steady routine (`routine`), Get out to events & meet people (`events`),
  Feel generally well (`wellness`). Secondary goals: not asked now —
  editable later in Profile ("additional goals" multi-select).
- If `interests` includes events, don't reorder/headline differently —
  keep order stable (learnability > cleverness at v1).
- **Skip** stores `mainGoal = null`; Done screen uses generic plan copy.

## Data in/out

Out: `mainGoal` (key). Feeds: 09/11 framing (desired weight/build helpers
reference the goal in copy, e.g. lose_weight → desired-weight helper),
13 Done plan, Home recommendations.

## Accessibility & components

Radio-group; list scrolls if viewport short, footer stays pinned.
PanelUI: `Card`/radio rows + lucide icons (`Scale`, `Dumbbell`, `Waves`,
`Moon`, `Repeat`, `Users`, `Sparkles`).
