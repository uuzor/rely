# A2 — Video library (tab)

**Status: Outline.** Purpose: browse all premade routines + entry to live/online sessions. Videos are the home-practice pillar.

## Layout (top → bottom)
1. Search bar (title, teacher, category).
2. Segment: **Premade | Live & online** (Live → [live-online-sessions.md](./live-online-sessions.md) list).
3. Filter chips row: Category (Yoga, Pilates, Mobility, Breathwork, Strength…) · Level · Duration (≤15 / 15–30 / 30+) · Equipment · Teacher.
4. Continue watching strip (if any) — horizontally scrollable, progress bars.
5. Video cards (grid/list toggle TBD): 16:9 poster, duration badge, title, teacher avatar+name, level · equipment, watched ✓ / progress %.
6. Programs/series shelf (later): "Beginner Yoga — 7 days" ordered playlists.

## Primary actions
Open video detail · resume · filter · search.

## States / data
Empty filter result → "Clear filters". Offline → cached/downloads (later).
Reads: `Video[]`, `Teacher[]`, user's `WatchProgress`.

## Decisions
- External-source videos (YouTube/Vimeo embeds) show source badge; hosted preferred for progress tracking reliability.
- No autoplay anywhere in library.
