# A8 — Schedule & reminders (tab)

**Status: Outline.** The follow-through hub: classes you've booked,
sessions you scheduled, live classes you saved — with reminders.

## Layout (top → bottom)
1. Week strip (Mon–Sun, today highlighted, dots for busy days) + month
   mini-calendar toggle (Later).
2. Day list: time-ordered items — type icon (▶ video · 🎥 live · 📍 event),
   title, teacher/host, time, reminder state (🔔 on/off), status
   (Start/Joined/Attended/Done actions contextual).
3. "Plan something" FAB/`+` → sheet: Schedule a video (pick from library
   or resume), Add live session, Browse events.
4. Past section (collapsed): completed/attended history counts toward
   Progress.

## Schedule sheet (from any detail screen: Video/Live/Event)
Pick date · time · repeat (None/Weekly) · reminder lead (At time / 1h
before / Morning of) · [Save]. Save → toast "Scheduled for Sat 8:00 —
we'll remind you" + appears on Home Today.

## Reminder behaviour
- Fires: push (if granted) deep-linking to player/join/event;
  in-app Schedule always works without permission.
- Permission denied → muted banner in Schedule: "Reminders are off —
  turn on in Settings" (links to Profile → Notifications).
- Event bookings auto-create schedule items (A7); cancelling booking
  asks about its reminder item.

## Data
Reads/writes `ScheduleItem` + `Reminder`; completion events feed Progress.
