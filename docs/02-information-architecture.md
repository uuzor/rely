# 02 — Information architecture & navigation

## Tab bar (after onboarding)

Five tabs max. Home · Videos · Events · Schedule · Progress.
Profile lives behind the avatar on Home (and in Progress → settings gear).

| Tab | Screen | One-line job |
|---|---|---|
| Home | [Home](./screens/home.md) | "What should I do today?" — resume, today's schedule, recommended video + nearby event |
| Videos | [Video library](./screens/video-library.md) | Browse premade routines + live/online sessions |
| Events | [Events discovery](./screens/events-discovery.md) | Wellness events around me |
| Schedule | [Schedule & reminders](./screens/schedule-and-reminders.md) | My classes, sessions & reminders, day by day |
| Progress | [Progress & body journey](./screens/progress-and-body-journey.md) | Sessions watched, bookings, former → now → desired |

Stack screens (pushed, back button, not tabs): Video detail → Player ·
Live session detail · Event detail → Booking → Confirmation ·
Check-in (body metrics) · Profile & settings · Edit body profile.

> Implementation note: the starter ships 3 tabs (Home/Components/Settings).
> Replace with the 5 above when building the post-onboarding shell — see
> [06-roadmap-and-backlog.md](./06-roadmap-and-backlog.md) Sprint 2.

## Screen inventory

| # | Screen | File | Status |
|---|---|---|---|
| O1 | Splash | screens/onboarding/01-splash.md | Spec v1 |
| O2 | Account choice (new / returning) | screens/onboarding/02-account-choice.md | Spec v1 |
| O3 | Google sign-in | screens/onboarding/03-google-sign-in.md | Spec v1 |
| O4–O12 | One-question form ×9 | screens/onboarding/04…12-*.md | Spec v1 |
| O13 | Done — your plan | screens/onboarding/13-done-your-plan.md | Spec v1 |
| A1 | Home | screens/home.md | Outline |
| A2 | Video library | screens/video-library.md | Outline |
| A3 | Video detail & player | screens/video-detail-and-player.md | Outline |
| A4 | Live / online sessions | screens/live-online-sessions.md | Outline |
| A5 | Events discovery | screens/events-discovery.md | Outline |
| A6 | Event detail | screens/event-detail.md | Outline |
| A7 | Booking & confirmation | screens/booking.md | Outline |
| A8 | Schedule & reminders | screens/schedule-and-reminders.md | Outline |
| A9 | Progress & body journey | screens/progress-and-body-journey.md | Outline |
| A10 | Profile & settings | screens/profile-and-settings.md | Outline |

## Navigation rules

1. **Onboarding is a locked funnel until Done** (or "returning user" sign-in).
   Back = previous question. There's no tab bar; progress is the chipped
   progress bar. Exiting mid-form saves progress server-side (see
   onboarding README § Resume) — returning users land back on the last
   unanswered question.
2. **Tabs preserve their own stack.** Switching tabs never loses scroll or
   a half-filled filter.
3. **Video player is modal** (swipe-down / ✕ to exit, progress saved
   automatically). Finishing a video offers: schedule next / book related
   event / done.
4. **Booking is a stack flow:** Event detail → Booking → Confirmation →
   "Add reminder?" (default on) → lands on Schedule, event highlighted.
5. **Every schedule/reminder entry links back** to its video or event so a
   reminder tap opens the right thing (deep link).
6. **Auth guard:** any tab/deep-link without a session routes to O2
   (account choice), and returns to the original destination after sign-in.

## Routing map (Expo Router, target)

```
app/
  _layout.tsx            # root: PanelUIProvider, auth/onboarding gate
  (onboarding)/
    splash.tsx  welcome.tsx  sign-in.tsx
    interests.tsx goal.tsx age.tsx height.tsx weight.tsx
    desired-weight.tsx current-build.tsx desired-build.tsx name.tsx done.tsx
  (tabs)/
    index.tsx            # Home
    videos.tsx  events.tsx  schedule.tsx  progress.tsx
  video/[id].tsx  video/[id]/play.tsx
  live/[id].tsx
  event/[id].tsx  event/[id]/book.tsx
  check-in.tsx  profile.tsx
```
Onboarding should live **outside** `(tabs)` so the tab bar never flashes
before the funnel completes.
