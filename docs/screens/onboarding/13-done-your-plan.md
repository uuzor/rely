# O13 — Done: your plan

**Purpose:** Payoff screen. Shows the user their plan *working* — first
recommendations + reminders armed — then hands off to Home. This screen
earns the notification permission.

**Entry:** 12 Name (Continue). **Exit:** → Home tab (funnel locked open).
No progress chips, no Back-to-questions (edits live in Profile).

## Layout (top → bottom, scrolls if needed)

```
        ◉  (small celebratory mark — subtle)

        You're in, Maya.            ← uses displayName from O12

        Here's your starting plan,
        built around feeling stronger.

        ┌───────────────────────────────┐
        │ YOUR PLAN SO FAR              │  ← soft grey summary card
        │ Interests · Yoga, Pilates     │
        │ Goal · Tone up & feel stronger│
        │ Target · 62 kg · Athletic     │  (only fields answered;
        │                               │   skipped fields omitted,
        │              [ Edit ]         │   never shown as blank)
        └───────────────────────────────┘

        ┌───────────────────────────────┐
        │ START HERE                    │
        │ [video thumb] Morning Tone    │
        │ 20 min · Maya R. · Beginner   │
        │        [ Play ] [ Schedule ]  │
        └───────────────────────────────┘
        ↑ first video matched from interests+goal (fallback: most
          popular beginner video)

        ┌───────────────────────────────┐
        │ NEAR YOU                      │  (only if location granted
        │ [event] Sunrise Park Yoga     │   earlier OR honest empty
        │ Sat 8:00 · 1.2 km             │   state with "Find events
        │        [ View ] [ Book ]      │   near me" → asks permission)
        └───────────────────────────────┘

        ┌───────────────────────────────┐
        │ 🔔 Reminders                  │
        │ Gentle nudges for your        │
        │ sessions & bookings.          │
        │              [ toggle ON/OFF ]│
        └───────────────────────────────┘
        ↑ toggling ON is the one moment we
          request the OS notification permission

        [ Start exploring ]          ← full-width primary, sticky
```

## Interactions & rules

- **Reminders toggle, not a system-dialog ambush:** default OFF in UI;
  the user explicitly flips it, which triggers the OS permission prompt
  once (priming). Denying keeps the toggle OFF with muted copy
  *"No problem — you'll find everything in Schedule."* Re-enable path:
  Profile → Notifications.
- **Play** → player directly (session logged). **Schedule** → schedule
  sheet (see [schedule-and-reminders](../schedule-and-reminders.md)).
- **Edit** → Profile screen (post-onboarding) with the answered fields
  pre-filled — not back into the funnel.
- Skipped-body-fields users see fewer summary rows; no guilt copy
  ("Add yours anytime in Profile" appears once, muted, only if ≥1 skip).
- **Start exploring** always available, regardless of toggles.

## Data in/out

In: full onboarding profile. Writes: `onboardingComplete = true`,
`notificationsOptedIn` intent. Reads: recommended first video, nearest
event (location-gated).

## Accessibility & components

Headings in reading order; cards as grouped regions. PanelUI: `Card`,
`Switch`, `Button`, video/event mini-cards (shared with Home).
