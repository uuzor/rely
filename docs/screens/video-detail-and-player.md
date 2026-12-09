# A3 — Video detail & player

**Status: Outline.** The watching experience — detail sells it, player
serves it, and the completion sheet quietly captures **water intake
during the session**.

## Detail layout
1. Poster/preview (tap → player), duration badge.
2. Title · teacher (avatar, name, "Follow" later) · category/level/equipment/duration chips.
3. About (teacher's own words, 2–3 lines) · "What you'll need".
4. Actions: **Play** (primary; "Resume at 08:12" if in progress) · **Schedule** · Save (later).
5. Related videos (same teacher/category).

## Player
- Full-screen, native controls + playback speed, captions toggle (asset TBD), PiP where platform allows.
- Progress auto-saved every ~10s and on exit (`WatchProgress`).
- Exit via ✕/swipe-down → back to detail with progress intact; never
  prompts "are you sure".
- **Water during session (optional, discreet):** a subtle 💧 button on
  player chrome logs a glass (250 ml default) *without pausing* — one tap
  = `WaterLog(source=session, videoId)`. Shown only if the user has
  enabled water tracking in Profile (default on, can hide during yoga
  flows where reaching for phone is unrealistic — teachers also model
  water breaks in longer videos; post-session log below is the safety net).

## Completion sheet (on finish or manual "Mark done")
1. *"Nice work, Maya 🎉"* (muted, no confetti cannon) + minutes watched.
2. **How much water did you have during this session?**
   chips: `None · 250 ml · 500 ml · 750 ml+` (single tap logs + sums into
   today's water; Skip link = no log, no pressure).
3. `Schedule next` · `Find a related event` · `Done`.

## States / data
Loading/error per player; offline download = later sprint.
Writes: `WatchSession`, `WatchProgress`, `WaterLog?`, schedule items.
