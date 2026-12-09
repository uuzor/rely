# O1 — Splash

**Purpose:** Brand moment + silent session check. The logo appears centre
screen, animates into our name, then we route. No choices, no buttons.

**Entry:** Cold launch only. **Exit:** automatic (see Routing).

## Layout (top → bottom)

Full-screen white (theme `--color-background`). Nothing else on screen.

```
        (vertical centre)
           ◉  LogoMark            ← ~96–120px, centred
           {{APP_NAME}}            ← wordmark reveals beside/below mark
        feel well, together        ← tagline, only if brand confirms one
```

## Animation (the point of this screen)

1. `0.0s` LogoMark fades in + scales 0.9 → 1.0 (ease-out ~400ms).
2. `0.35s` Wordmark letters reveal — mark shifts slightly left/up so the
   lockup (mark + name) ends centred as one unit (~600ms).
3. `~1.0s` Tagline fades in (muted), if present.
4. Hold until session check resolves, minimum total ~1.4s, maximum ~2.4s,
   then cross-fade to destination. Never hold past 2.4s for a slow network —
   route on cached session and reconcile in background.

**Reduced motion:** static centred lockup (mark + name together), shorter
hold, straight cross-fade.

## Routing (decided while splash plays)

| State | Destination |
|---|---|
| No session | 02 Account choice |
| Session, onboarding incomplete | Resume at first unanswered step (04–12) |
| Session, onboarding complete | Home tab (or deep-link target) |
| Session check fails (offline) | Home/nav shell with cached profile if any, else 02 |

## Data in/out

Reads: auth session, `onboardingComplete`, `onboardingStep`.
Writes: nothing (except refreshing session tokens).

## Accessibility / components

Mark + wordmark grouped as one labelled image ("{{APP_NAME}}"). No
interactions. PanelUI: plain `View` + `Image`/SVG logo + `Text`;
 optionally `expo-splash-screen` native splash matches first frame so
there's no white flash before the animation.

## Open questions

- Final logo asset + lockup direction (mark-left vs stacked) — TBD brand.
