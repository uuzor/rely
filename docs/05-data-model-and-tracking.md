# 05 — Data model & tracking decisions

Direct answer to "should we track sessions watched, reminders, schedules,
former vs now build…?" — **yes, all four, but quietly.** Tracking is what
makes Progress, resume, and reminders work; it must be invisible until the
user looks at Progress. Everything below is private to the user by default.

## Entities

### User & onboarding profile

```
User            id, auth provider (google/apple/email), email, avatarUrl,
                createdAt, onboardingComplete, onboardingStep (resume)
Profile         displayName ("what should we call you")
                interests[]        e.g. yoga, pilates, events, breathwork
                mainGoal           e.g. lose_weight, tone_up, de-stress…
                goals[] (secondary, optional)
                dateOfBirth / age  (nullable — skippable)
                heightCm / heightFtIn (nullable, store canonical cm + unit pref)
                unitSystem         metric | imperial
BodyBaseline    weightKgStart ("former"), buildStart
                recordedAt = onboarding completion (or first check-in)
BodyTarget      weightKgDesired, buildDesired
CheckIn         id, userId, date, weightKg?, build?, note?   (append-only)
```
Rule: **former = the first recorded baseline; now = latest check-in;
desired = target.** Never overwrite history — check-ins append, so
former-vs-now-vs-desired charts draw themselves. If baseline was skipped
in onboarding, first check-in becomes the baseline.

### Content (videos & live sessions)

```
Teacher         id, name, photo, bio, specialties[]
Video           id, title, teacherId, category (yoga|pilates|mobility|
                breathwork|strength…), durationSec, level (beginner|
                intermediate|advanced|all), equipment[], source
                (hosted|external), streamUrl?, posterUrl, publishedAt
LiveSession     id, title, teacherId, startsAt, durationMin, joinUrl,
                category, level, capacity?
Program/Series  (later) ordered playlist of Videos by a teacher
```

### Engagement (the tracking core)

```
WatchProgress   userId, videoId, positionSec, completedAt?, updatedAt
WatchSession    id, userId, videoId, startedAt, secondsWatched, finished (bool)
                → aggregates: sessions watched, minutes/week, streaks
ScheduleItem    id, userId, type (video|live|event), refId, startsAt,
                repeats? (weekly), reminderLeadMin, createdAt
Reminder        id, scheduleItemId, fireAt, channel (push|local), sentAt?, status
WaterLog        id, userId, date, amountMl,
                source (manual|session_quick|session_summary), videoId?
                → daily totals feed Progress water card + Home mini-ring;
                  target is a Profile setting (editable, never medical copy)
```

### Events & bookings

```
Event           id, title, host/teacher, venue{name,address,geo},
                startsAt, endsAt, category, capacity, spotsTaken,
                price (0 in MVP), imageUrl, whatToBring[]
Booking         id, userId, eventId, spots, status
                (confirmed|waitlist|cancelled|attended), createdAt
```

## What we track — decisions

| Signal | Track? | Why / where shown |
|---|---|---|
| Sessions watched (+ minutes, completion) | ✅ MVP | Progress, resume, recommendations |
| Schedules created + reminders armed/fired | ✅ MVP | Schedule tab; reminder-funnel metrics |
| Event bookings + attended flag | ✅ MVP | Schedule, Progress attendance |
| Body journey: start / check-ins / desired (weight + build) | ✅ MVP, skippable | Progress "former → now → desired" |
| Water intake (manual + during sessions) | ✅ MVP, skippable | Player 💧 quick-log, post-session sheet, Progress daily/weekly totals |
| Interests + main goal | ✅ onboarding | Personalised Home & Done screen |
| Streaks | ⚠️ derived only | Compute from watch sessions; gentle copy, never punitive |
| Location (precise) | ❌ store coarse city/geo-radius only | Events discovery; permission-gated, revocable |
| Social activity | ❌ not in MVP | Privacy by default |

## Backend needs (v1)

- Auth: Google (required) · Apple + email (fast-follow). Session persisted;
  onboarding progress saved server-side per user (resume on any device).
- REST/GraphQL endpoints: profile+onboarding, videos (+progress), live
  sessions, events (+geo search), bookings, schedule/reminders,
  check-ins. Admin/CMS for teachers/videos/events (no teacher-facing app v1).
- Push: APNs/FCM for reminder fires + live-session starts + waitlist spots.
- Analytics events (product, not body data): `onboarding_step_completed`,
  `onboarding_skipped_field`, `video_started/completed`, `event_booked`,
  `schedule_created`, `reminder_enabled`, `checkin_logged`.

## Privacy rules

Body fields (age/height/weight/build) are optional, editable, deletable,
and excluded from analytics payloads and any sharing. Deleting the account
deletes profile, check-ins, watch history, bookings, and schedules.
