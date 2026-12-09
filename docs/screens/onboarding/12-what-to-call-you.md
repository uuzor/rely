# O12 — Step 9 of 9: What should we call you?

**Purpose:** The personal touch that closes the funnel — the name used in
greetings, reminders ("Time for yoga, Maya"), and Done screen. Last
question, deliberately human after eight data questions.

**Entry:** 11 Desired build. **Exit:** → 13 Done. Shared chrome, footer
variant below.

## Layout

```
← Back                     Step 9 of 9
▰▰▰▰▰▰▰▰▰                  ← all 9 chips filled

What should we call you?
We'll use this in your reminders and greetings.

        ┌─────────────────────────┐
        │  Maya                   │  ← text input, prefilled from Google
        └─────────────────────────┘

        [ Continue ]               ← footer: full-width primary,
                                     label "See my plan →" (no Skip)
```

## Control & rules

- **Single text input**, prefilled with Google `givenName` (editable,
  select-all on focus so retyping is one tap). Placeholder if Google gave
  none: `Your name`.
- Validation: trim, 1–30 chars, letters/spaces/`-'`/`'` accepted; emoji
  rejected with inline helper. Empty input → Continue uses Google
  `givenName` if present, else `"there"` fallback copy (Home greeting
  becomes "Good morning" without a name) — but the field is never blank-
  blocked mid-typing.
- Keyboard: `return` submits like Continue; footer input-avoidance keeps
  the button reachable (see README chrome rule).
- No Skip button; Back still works (→ O11 with answers intact).

## Data in/out

Out: `displayName`. Marks onboarding data complete server-side on
Continue (steps 1–8 already autosaved individually).

## Accessibility & components

Input labelled by the question itself; helper announced. PanelUI: `Input`
+ primary `Button` full-width variant.
