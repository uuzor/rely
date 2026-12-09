# 11 — Reference analysis: `workout.webp` dashboard

Founder-supplied reference (two screens, dark theme). Analysis of the
right-hand **Explore dashboard**, screen anatomy top → bottom:

1. **Header row** — circular avatar photo (left), points balance `810 ⚡`
   (right). No greeting text at all.
2. **Context eyebrow + H1** — small grey "Your Daily Activities" over a
   large bold white "Explore"; a yellow **date chip** (month over day
   number) floats at the right of the H1 block.
3. **Numbered daily-activity list** — the core pattern: photo thumb
   (rounded square) with a tiny badge (✓ on item 1, circled numbers on
   the rest), title (semibold white) + meta line in grey
   ("Legs • 15 min"), and a circular play button at the right edge.
   Sequence is explicit: do #1, then #2, then #3.
4. **"Popular workouts" rail** — section title + "See all" link; big
   coloured cards (green/coral/purple) with a white circular icon tile
   top-left and label bottom-left; next card peeks from the edge.
5. **Floating pill tab bar** — detached dark pill, 3 icons, active icon
   filled circle. (Left card in the next row is cut off — carousel.)

Left screen ("What motivated you most?") is an onboarding question in
the same system: dark rows, selected = coral-orange gradient fill +
white icon tile, others dark with faint figure glyphs, white pill
"Done" CTA, step counter in a dark circle top-right.

## Strengths worth borrowing

- The numbered plan list with play affordances — zero ambiguity about
  what to do next, and completion is visible per item
- Date chip + avatar make the header feel like a daily cockpit, not a menu
- Category cards are pure image/label — no paragraphs anywhere
- Floating bottom bar keeps thumb reach short

## Weaknesses (why we adapt, not copy)

- Dark-only, saturated rainbow cards (green/coral/purple/yellow) clash
  with Yue's calm light/indigo system — we keep the *structure*, swap
  fills for imagery + tints
- Grey meta text on black is low-contrast; points (`810 ⚡`) are
  unexplained gamification (against our no-score principle)
- No greeting/personalization, no events/schedule (our pillar 2), no
  water/progress proof beyond item checks
- Tiny figure glyphs read as emoji-like; ours are real cutout photos

## Adopted into Yue Home v2 (`src/app/(tabs)/index.tsx`)

| Reference | Yue adaptation |
|---|---|
| Avatar + points header | Greeting (name) + **date chip** (black fill, real current date) + monogram avatar; no points |
| Numbered daily activities | **Today's plan** numbered rows: photo thumb, number/check badge, title + `target • minutes` meta, play circle (black-filled for the next-up item); tapping play completes the item |
| Popular workouts rail | **Popular** horizontal cards: photo/cutout imagery, label bottom-left; Events card switches to Explore tab |
| Floating pill tab bar | Kept platform native tabs (external consistency + safe-area handling) |
| Left screen motivation cards | Already our Goal/Focus patterns (tint + dark check badge) |

## Sibling screens in the same folder (implemented)

| File | Screen | Yue implementation |
|---|---|---|
| `workout.webp` (left) | "What motivated you most?" rows | **Goal (step 2)** rebuilt: figure tile first, label same line, arrow trailing; selected = solid ink fill (ref coral adapted), white tile |
| `wtch.webp` (left) | Workout detail: photo header, meta over photo, Set list rows, Start | **`/workout-detail`** new route: photo header + back circle + points chip, Set 1 exercise rows (thumb/name/reps), black pill Start |
| `wtch.webp` (right) + `wtchlarge.webp` (landscape) | Player: full-bleed exercise photo, next-up thumb, kcal/bpm chips, bottom progress band with knob + remaining time | **`/player`** new route: same layout, real 8:12 countdown timer, Finish shortcut → congrats. Landscape ref confirms the layout is orientation-free (photo + bottom band) |
| `congrats.webp` | Completion: confetti, bolt tile, stats row, Save pill | **`/congrats`** new route (post-workout) + Done onboarding screen refreshed to the same language (confetti, bolt tile, stats from answers, auto-home) |
