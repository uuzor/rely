# 01 — Product & scope

## Problem

People want to move more and feel well, but guidance is scattered: a video
here, an event flyer there, no schedule, no follow-through. `{{APP_NAME}}`
pulls both into one calm place: **do a session at home, or show up somewhere
near you** — and remembers what you've done so you can see yourself progress.

## Who it's for (v1 personas)

| Persona | Comes for | Needs first |
|---|---|---|
| **Beginner at home** | Gentle yoga/pilates videos, no pressure | Short routines by level/duration, resume where she left off |
| **Event-goer** | Wellness events near her (sound baths, park yoga, breathwork) | Discover nearby, book in <1 min, reminder so she actually goes |
| **Returning practitioner** | Teacher-led routines + live online classes | Programs/series, schedule, progress over time |

## The two pillars (+ two support loops)

1. **Videos** — premade routines (in-app hosted) **and** live/online
   teacher sessions. Every video: teacher, duration, level, equipment,
   category (yoga / pilates / mobility / breathwork…).
2. **Events** — local wellness events around the user, bookable in-app.
3. **Schedule & reminders** *(support loop)* — put a video session or a
   booked class on your own schedule; we remind you. This is the
   follow-through engine for both pillars.
4. **Progress / body journey** *(support loop)* — sessions watched, minutes,
   streaks, body check-ins (**former (start) → now → desired**), and
   **water intake** (logged manually or during/after sessions). See
   [05-data-model-and-tracking.md](./05-data-model-and-tracking.md) for the
   exact decision on what is tracked and why.

## MVP scope (first release)

- Onboarding (§ screens/onboarding) → personalised Home
- Video library (premade) with detail + player + "mark watched / resume"
- Events discovery (nearby, date/category filters) + event detail + booking
- My Schedule: add sessions/events, reminders (local notifications)
- Progress: sessions/minutes watched, bookings attended, body check-ins
  (start vs now vs desired), water intake (manual + during sessions),
  editable in Profile
- Google sign-in (Apple/email as fast-follow — see onboarding spec §03)

## Explicitly later (not MVP)

- Payments for paid events / subscriptions (booking is free RSVP in MVP;
  design the booking object so payment can attach later)
- Social features (friends, feeds, comments) — progress is private by default
- Teacher onboarding/upload tools (content is added by admins in v1)
- Nutrition, meal plans, medical/health integrations (HealthKit/Health
  Connect) — revisit after retention is proven
- Marketplace / reviews of venues

## Success measures (what "working" looks like)

- Onboarding completion rate (target: >70% of sign-ins) — hence one question
  per screen, skip-safe fields, no dead ends
- Activation: first session watched **or** first event booked within 24h
- Return: schedule created, reminder enabled, session #2 within 7 days
- Booking → attendance rate (did the reminder work?)

## Principles

1. **One screen, one question.** Never jam-pack. (This is the core UX rule
   of the whole app — see [04-design-system-brief.md](./04-design-system-brief.md).)
2. **Calm over gamified.** No shaming streaks, no red badges. Progress is a
   journey (former → now → desired), not a score.
3. **Body data is private and skippable.** Height/weight/build can be
   skipped or edited any time; never required to use Videos or Events.
4. **A booking/schedule isn't done until it's reminded.** Every "book" and
   "schedule" action ends with a reminder offer.
5. **Teachers are the content.** Name the teacher everywhere; trust comes
   from people, not stock footage.
