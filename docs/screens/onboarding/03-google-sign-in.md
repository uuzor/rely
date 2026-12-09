# O3 — Google sign-in

**Purpose:** Fast, trusted identity. One button; Google's own sheet does
the rest. Copy adapts to `mode` from O2 but the screen is one component.

**Entry:** O2 footer CTA. **Exit:**
- `mode=new` + success → 04 Interests (Step 1 of 9), with Google name/photo saved to the pending profile.
- `mode=returning` + success → Home if onboarding complete, else resume step.
- Cancelled/failed → back to O2, silent (no error toast).

## Layout (top → bottom)

```
← Back

        ◉  {{APP_NAME}} mark

        Let's get you set up        ← mode=new
        Welcome back                ← mode=returning

        One tap with Google — we'll
        save your sessions, bookings
        and reminders to your account.

        ┌───────────────────────────────┐
        │  G   Continue with Google     │  ← white card button, border,
        └───────────────────────────────┘     Google "G", ~56px tall

        By continuing you agree to our
        Terms & Privacy Policy.        ← muted microcopy, links tappable
```

## Interactions & states

- **Loading:** button shows spinner, screen non-dismissable mid-request;
  Google account-picker sheet is the native/OS flow (don't rebuild it).
- **Cancelled** (user backs out of Google sheet): return to O2 with the
  previous box still selected — zero friction to retry or switch mode.
- **Failed** (network/no account): inline muted message under button —
  *"Couldn't sign in. Check your connection and try again."* + Retry.
- **Success, existing Google account but `mode=new` tapped by mistake:**
  backend detects existing user → route as returning (Home/resume) and
  the Done/plan logic handles it; never create a duplicate.
- **Success, new user:** create account; store Google `givenName` +
  avatar as prefill for Step 9 (name) — user still confirms/edits there.

## Data in/out

In: `mode`, return target. Out: authenticated `userId`, session tokens;
for new users `displayName`/`avatarUrl` prefill. Onboarding step pointer
initialised to step 1.

## Accessibility & components

Button ≥56px, label includes provider ("Continue with Google").
PanelUI `Button` (secondary/outline style) + Google "G" asset; back
chevron. Terms links open in-app browser sheet.

## Open questions / fast-follow

- **Apple Sign-In** (required on iOS if Google is offered — App Store
  guideline 4.8) and **email link** for Android/web: add as secondary
  buttons under Google in the first store release. Design now: button
  stack reserves the tidy slot; build post-MVP. ⚠️ Must resolve before
  iOS submission.
- Web build: Google button uses web OAuth redirect instead of native.
