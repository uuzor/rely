# O2 — Account choice (new here / already have an account)

**Purpose:** One fork, equal weight both ways. The user picks who they are
before we ask for anything.

**Entry:** Splash with no session, or any auth guard redirect.
**Exit:** → 03 Google sign-in with `mode = new | returning`.

## Layout (top → bottom)

```
        {{APP_NAME}} mark (small, top-centre or top-left)

        Welcome                    ← large title
        Are you new here, or
        joining us again?          ← one helper question

        ┌──────────────┐ ┌──────────────┐
        │ ◉  New here  │ │ ↩  I'm back  │
        │ Create my    │ │ Sign in to   │
        │ account …    │ │ continue …   │
        └──────────────┘ └──────────────┘
        ↑ two square boxes, side by side

        [ Continue with Google ]   ← only after a box is tapped? No —
        (primary button appears          see Interactions
         once a box is selected)
```

## The two boxes (key visual)

- Two **square** cards (`aspect-ratio ≈ 1`), equal size, side by side
  (gap ~12px). On short/narrow screens or large-text settings they stack
  vertically at the same width rule — never shrink text to fit.
- **Hierarchy treatment:** background is white, so boxes are **soft grey**
  (`bg-muted/60`-style token, low opacity) — lifted a step from the page
  without shadow or border emphasis. Equal treatment = equal weight; no
  box is "recommended".
- Inside each: small icon top, title ("I'm new here" / "I already have an
  account"), one-line subtitle ("Create my account" / "Sign in &
  continue"), whole card is the tap target (min 48px+).
- Selected state: primary-tinted border/soft fill + check badge. Tapping
  again deselects.

## Interactions

- Tapping a box selects it and enables the primary footer button:
  new → **"Create account"**, returning → **"Sign in"**.
- Alternatively tapping a box **twice** (or with assistive tech, double-
  tap) can advance directly — spec: single tap selects, footer confirms;
  this keeps the fork deliberate and reversible (Back equivalent = tap
  the other box).
- No Skip / no back on this screen (first decision of the app).

## Copy

| Element | Copy |
|---|---|
| Title | `Welcome` |
| Helper | `Are you new here, or joining us again?` |
| Box A title / sub | `I'm new here` / `Create my account` |
| Box B title / sub | `I already have an account` / `Sign in to continue` |
| Footer CTA | `Create account` / `Sign in` (changes with selection) |

## States & data

- **Data in:** possible deep-link/return target (remembered through
  sign-in).
- **Data out:** `mode` param to 03 Google sign-in. Nothing saved yet.
- Error/empty states: none (static screen).

## Accessibility & components

Radio-group semantics (one selectable, arrow-key/VO adjustable); selected
announced, not colour-only. PanelUI: two `Card`s (pressable) +
theme `Button`. Icons via lucide (e.g. `Sparkles` for new, `LogIn`/arrow).
