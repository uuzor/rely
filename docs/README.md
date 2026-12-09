# {{APP_NAME}} — Fitness & Wellness Companion

Product, UX-flow, and per-screen specifications. This folder is the source of
truth for what we build in `panelui-starter/` (Expo + PanelUI). If a screen is
not described here, don't build it yet — add a spec first.

> `{{APP_NAME}}` is a placeholder. Replace with the final brand name + logo in
> one place: `docs/04-design-system-brief.md` § Brand, and the asset folder
> `panelui-starter/assets/`. Splash/onboarding copy uses the placeholder so the
> flow never blocks on naming.

## The product in one paragraph

A calm companion app with **two pillars**:

1. **Watch** — premade video routines (yoga, pilates, mobility, breathwork…)
   plus live/online teacher-led sessions, from real teachers.
2. **Go** — discover wellness events happening around you and book a place.

Wrapped around both: a personal **schedule with reminders** (for classes and
events you've booked or want to do at home) and a **progress / body journey**
tracker (where you started, where you are now, where you want to be).

## How to read this folder

| File | What it answers |
|---|---|
| [01-product-and-scope.md](./01-product-and-scope.md) | Why it exists, MVP vs later, what we deliberately won't build first |
| [02-information-architecture.md](./02-information-architecture.md) | Every screen, tab bar, navigation rules |
| [03-user-flows.md](./03-user-flows.md) | End-to-end flows (new user, returning user, watch, book, schedule, progress) |
| [04-design-system-brief.md](./04-design-system-brief.md) | Visual rules: white canvas, soft grey cards, one question per screen, chips/progress, motion |
| [05-data-model-and-tracking.md](./05-data-model-and-tracking.md) | Data entities, what we track (sessions, reminders, bookings, body journey), backend needs |
| [07-html-design-tokens-analysis.md](./07-html-design-tokens-analysis.md) | Root HTML files analysed: token inventory per file, PanelUI `grass` mapping, adoption plan |
| [08-asset-and-illustration-sources.md](./08-asset-and-illustration-sources.md) | Where images, illustrations and icons come from (Lucide, custom SVG, photo licensing) |
| [10-competitor-research.md](./10-competitor-research.md) | 7 competitor dashboards analysed (BetterMe, NTC, Peloton, FitOn, Alo, ClassPass, Down Dog) + screenshot contact sheet, proposed Yue dashboard v2 |
| [11-workout-dashboard-analysis.md](./11-workout-dashboard-analysis.md) | `workout.webp` reference dissected (numbered daily activities, date chip, popular rail) + what Yue adopted/adapted/rejected |
| [screens/](./screens/README.md) | One file per screen — layout top-to-bottom, copy, interactions, states, data |
| [06-roadmap-and-backlog.md](./06-roadmap-and-backlog.md) | Build order: onboarding first, then each pillar |

### Screens index

**Onboarding (detailed — build first):** [overview](./screens/onboarding/README.md) ·
Splash · Account choice (new vs returning) · Google sign-in · then a
one-question-per-screen form: Interests → Main goal → Age → Height → Current
weight → Desired weight → Current build → Desired build → What should we
call you? → Done / your plan.

**After onboarding (spec outlines — refine in sprint order):** Home ·
Video library · Video detail & player · Live/online sessions · Events
discovery · Event detail · Booking · Schedule & reminders · Progress & body
journey · Profile & settings.

## Status legend

- **Spec v1** — ready to build as written.
- **Outline** — intent + blocks agreed; detail to be written in its sprint.
- **TBD** — open question, tracked in [06-roadmap-and-backlog.md](./06-roadmap-and-backlog.md) § Open questions.

## Conventions for every screen spec

Each file in `screens/` follows the same template: Purpose → Entry/exit →
Layout (top to bottom) → Copy → Interactions → States → Data in/out →
Accessibility → PanelUI components → Open questions. Keep every screen to
**one primary question / one primary action**. If a screen needs a paragraph
to explain it, it belongs on two screens.
