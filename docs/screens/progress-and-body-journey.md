# A9 — Progress & body journey (tab)

**Status: Outline.** The honest mirror: what you've done, how your body
journey is moving (former → now → desired), and your water — all private,
all skippable, none of it shaming.

## Layout (top → bottom)
1. **This week card** — sessions watched, minutes, events attended
   (derived counts, gentle copy: *"3 sessions · 65 min this week"*).
2. **Body journey card** — the former/now/desired visualisation:
   ```
   Start (former) ─────── Now ─────── Desired (target)
   68 kg · curvy          65 kg · —        62 kg · athletic
   ```
   Weight line chart of CheckIns with dashed target line; build shown as
   start-build → latest-build → desired-build chips/silhouettes.
   `[ Log check-in ]` → sheet: weight today (unit-aware), build today
   (silhouette grid), optional note. First check-in becomes the baseline
   if onboarding body fields were skipped.
   Empty state (no body data ever): *"Add your starting point whenever
   you're ready"* — never an error, never blocks the tab.
3. **Water card** — today: ml/glasses vs personal target (default target
   editable in Profile; starting suggestion derived from weight if known,
   else a neutral 2,000 ml/8-glass preset — always user-editable, never
   medical advice copy) with `+250 ml` quick-add and − undo; week bar
   chart of daily totals. Sources merged: manual logs, in-session 💧 logs
   (A3), post-session completion-sheet logs. Units: ml | oz | glasses.
4. History list — recent sessions (video/live), bookings attended,
   check-ins; tap → detail.

## Rules
- Body fields are never required anywhere; Progress renders gracefully
  with any subset (weight only, build only, neither).
- Streaks: derived session-day streak shown only as positive copy
  ("5 active days this month"); missing a day shows nothing negative.
- All body data excluded from analytics payloads (product events only).

## Data
Reads `WatchSession` aggregates, `Booking` attended, `CheckIn` series,
`WaterLog` daily sums. Writes `CheckIn`, `WaterLog`.
