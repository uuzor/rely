# 03 — User flows

Conventions: `◇ decision` · `→ screen`. All flows assume the onboarding
specs in `screens/onboarding/`.

## F1 — New user (first launch → engaged)

```
Splash (logo animates to name, checks session)
  → no session → Account choice
    → "I'm new here" → Google sign-in (success, account created)
      → Interests → Main goal → Age → Height → Current weight
        → Desired weight → Current build → Desired build
        → What should we call you? (prefilled from Google, editable)
        → Done — your plan
          ├─ personalised first video (from interests+goal)
          ├─ nearest upcoming event (if location allowed)
          └─ notification primer → allow → reminders armed
      → Home
```

Returning mid-funnel users resume at the first unanswered question with
answers intact (see onboarding README § Resume & autosave).

## F2 — Returning user

```
Splash → session (or sign-in) found
  → onboarding complete? ── yes → Home (deep-link target if any)
                        └─ no  → resume funnel at next question
Account choice → "I already have an account" → Google sign-in → F2 above
```

## F3 — Watch a session (premade video)

```
Videos tab / Home "Continue" / search
  → Video library (filter: category, level, duration, teacher, equipment)
  → Video detail (preview, teacher, what you'll need, related)
  → Play ── mid-way exit → progress saved ("Continue watching" on Home)
        │         (optional 💧 tap during playback logs a glass of water)
        └─ finish → mark watched (minutes + completion logged)
                  → completion sheet: "Water during this session?" chips
                  → "Schedule your next one?" / "Done"
  → Progress updates: sessions watched, minutes this week, water today
```

## F4 — Join a live / online teacher session

```
Videos → Live & online (or Home "Live soon")
  → Session detail (teacher, time in user's timezone, join link opens at start)
  → "Remind me" (default) / "Add to schedule"
  → at start time: reminder → tap → session room / join link
```

## F5 — Discover & book a wellness event

```
Events tab (location permission on first use)
  → list/map, filter by distance · date · category · price
  → Event detail (host/teacher, venue, time, spots left, what to bring)
  → Book (free RSVP in MVP; name + spots; payment slots in later)
  → Confirmation ── auto-offer "Add reminder" (on by default)
  → added to Schedule + reminder armed
  → day-of: reminder → directions / "host notes"
  → after: "You went 🎉" check-in → counts toward Progress attendance
```

## F6 — Schedule a class/session & get reminded

```
Any video/event detail → "Schedule"
  → pick date/time (+ repeat: weekly) → reminder lead time (1h / morning-of)
  → saved to Schedule; appears on Home "Today"
  → reminder fires → deep-links to video player or event detail
  → done → logged to Progress (video completion or event attended)
```

## F7 — Track progress: former vs now vs desired

```
Progress tab
  → body journey card: Start (former) → Now → Desired (weight + build)
  → "Check in" (weekly prompt, gentle) → weight/build today
  → chart/list of check-ins over time; desired stays as the target line
  → Edit anytime in Profile (also skip-able forever — see principle 3)
  → Water: +250 ml quick-adds (Home/Progress) + during/after-session logs
    roll into today's total vs personal target, week chart alongside
```

## Edge flows (must not dead-end)

- **Location denied** → Events falls back to "online events" + manual city
  search; never block the tab.
- **Notifications denied** → Schedule still works in-app; a soft banner
  offers "turn on reminders" in Settings. Never re-prompt system dialog.
- **Event full / sold out** → join waitlist → notified if a spot opens.
- **Video offline / failed load** → retry + "Download for later" (later
  sprint), error state per-screen spec.
- **Sign-in cancelled** (Google sheet dismissed) → back to Account choice,
  no error toast, no partial account.
