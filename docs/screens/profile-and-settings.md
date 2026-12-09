# A10 — Profile & settings

**Status: Outline.** Owns everything onboarding asked — editable, skippable,
deletable. Reached via Home avatar / Progress gear.

## Layout (grouped list, top → bottom)
1. Header: avatar, `displayName`, email, provider badge (Google).
2. **Your plan** — interests (multi-select), main goal (+ secondary goals),
   each row → same controls as onboarding steps 1–2.
3. **Body** — age, height, current/target weight, current/desired build
   rows (same controls as steps 3–8; unit toggle here too). Rows for
   skipped fields show "Add" — including the former/start baseline, which
   edits the *latest* value only, never rewrites check-in history
   (history edits = new check-in, by design).
4. **Water** — tracking on/off, daily target, unit (ml/oz/glasses),
   in-session quick-log on/off.
5. **Notifications** — reminders master toggle, default lead time,
   per-type toggles (sessions / events / live starts); OS-permission
   status with "Open settings" deep-link when denied.
6. **Location** — permission status, search radius, default city.
7. Account: Sign out · Delete account (deletes profile, history,
   bookings, schedules, check-ins, water logs — confirmed with explicit
   typed/press-and-hold confirmation, per data-model privacy rules).

## Rules
- Every onboarding answer maps 1:1 to an editable row here; no field is
  editable only in onboarding.
- Changes save immediately (toast "Saved"), no save-button hunt.
