# O11 — Step 8 of 9: Your desired build

**Purpose:** The target build — pairs with O10 for former → desired.
Mirrors O10 exactly so the pair feels like one thought, two screens.

**Entry:** 10 Current build. **Exit:** → 12 What to call you. Shared chrome.

## Layout

```
← Back                     Step 8 of 9
▰▰▰▰▰▰▰▰▱

And the build you're
working towards?
Same choices — pick the closest to your goal.

  (silhouette) (silhouette) (silhouette)
      Slim       Average     Athletic
  (silhouette) (silhouette) (silhouette)
      Curvy      Muscular    Same as now

        [ Skip ]   [ Continue ]
```

## Control & rules

- Same silhouette grid/options as O10, two differences only:
  1. Title/helper ("working towards").
  2. The `unsure` slot becomes **"Same as now"** (sets
     `buildDesired = buildStart` and advances). If O10 was skipped, slot
     reads "Not sure" as before.
- Selecting the same option as O10 is allowed (equivalent intent);
  "Same as now" is just the shortcut.
- **Skip** → `buildDesired = null`.

## Data in/out

Out: `buildDesired` — target anchor. Feeds Progress journey visualisation
(start silhouette → target silhouette, with check-ins in between),
13 Done plan copy.

## Accessibility & components

As O10. Share the silhouette-grid component with O10 (prop: `variant:
"current" | "desired"`).
