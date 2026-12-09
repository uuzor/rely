# 06 — Roadmap & backlog

Build order follows the docs: onboarding first (it's fully specified),
then one pillar at a time, each pillar shipping with its tracking.

## Sprints

| Sprint | Deliver | Docs |
|---|---|---|
| 0 | Docs reviewed; brand name/logo slot decided; backend chosen (auth, DB, push) | this folder |
| 1 | **Onboarding shell** — splash, account choice, Google sign-in, 9-step chipped form, Done; autosave/resume; Profile rows for onboarding fields | onboarding/01–13 |
| 2 | **Watch pillar** — 5-tab shell (replace starter tabs), Video library, detail/player, watch progress + completion sheet incl. water log; Home v1 (today/continue/recommended) | A1–A3 |
| 3 | **Schedule & reminders** — schedule sheet, Schedule tab, local+push reminders, deep-links | A8 |
| 4 | **Events pillar** — discovery (geo, filters), event detail, booking + confirmation, attendance check-in | A5–A7 |
| 5 | **Live/online + Progress** — live list/join/reminders; body journey (check-ins, former→now→desired charts), weekly water view | A4, A9 |
| 6 | Polish: payments-ready booking fields, Apple/email sign-in, offline/downloads decision, store submission | O3 open Qs |

Starter note: `panelui-starter/` currently has 3 tabs
(Home/Components/Settings). Sprint 2 replaces them with the 5-tab IA in
[02-information-architecture.md](./02-information-architecture.md); the
onboarding stack lives outside `(tabs)` from Sprint 1.

## MVP acceptance (definition of done per screen)
- Implements its spec file's layout, copy, states, and data contracts.
- Analytics events (§05) fire; body values never in analytics.
- Accessibility bar in [04-design-system-brief.md](./04-design-system-brief.md) met.
- Works with every field empty/skipped (no crash path on `null` profile).

## Open questions (blockers marked ⚠️)

1. ⚠️ **Brand:** final app name, logo mark/wordmark assets, tagline.
2. ⚠️ **Age gate:** minimum age + under-age behaviour; event age rules.
3. ⚠️ **iOS sign-in:** Apple Sign-In required for App Store with Google
   offered — schedule in Sprint 6 at latest (see O3).
4. **Video hosting:** self-hosted streams vs YouTube/Vimeo embeds;
   captions/subtitles ownership.
5. **Live stack:** Zoom/Meet links vs embedded provider; replay SLA.
6. **Build silhouettes:** commission gender-neutral artwork; review with
   diverse users before shipping O10/O11.
7. **Payments:** when paid events/subscriptions enter (data model ready).
8. **Water target:** default formula/preset + disclaimer copy review.
9. **Geo scope v1:** launch city/region(s) + search radius default.
10. **Content ops:** who uploads videos/events, CMS choice (§05 backend).
