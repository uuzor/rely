# A1 — Home (tab)

**Status: Implemented in Yue (v1 scaffold).** Purpose: answer *"What should I do today?"* in 5 seconds.
Yue v1 layout (2026-12-09): time-aware greeting with their name + monogram avatar → full-bleed **Today** image card (focal action, black pill CTA toggles to Scheduled) → quick tiles (Events photo tile → Explore tab, Schedule tint tile) → **Water today** card with +250ml quick-add and progress tint bar → **For you** chips built from onboarding answers (interests + goal) + recommended session card. Content is placeholder until the catalogue/schedule/water-log backends land; layout order above remains the target.

## Layout (top → bottom)
1. Header: greeting (`Good morning, Maya`) + avatar (→ Profile).
2. **Today card** — next scheduled item (session/event) with time, "Join/Play/Directions". Empty state: *"Nothing scheduled — add a session"* → Schedule.
3. **Continue watching** — in-progress video with progress bar (from `WatchProgress`), tap resumes mid-session. Hidden if none (no empty slot).
4. **Water today** (mini) — today's ml/glasses vs personal target, `+250 ml` quick-add. Hidden until first log (Progress owns full UI).
5. **Recommended for you** — 1 video (interests+goal) + 1 event nearby; "See all" → tabs.
6. **Live soon** — next online teacher session within 24h + Remind me.

## Primary actions
Play/resume · open today item · quick-add water · manage schedule.

## States / data
Skeleton cards while loading; offline → cached today/continue + banner.
Reads: schedule today, watch progress, recommendations, water today.

## Open questions
Greeting-by-time copy final; does Home show streak? (decision: gentle
"3 sessions this week", no flame/streak-shame — see Progress spec.)
