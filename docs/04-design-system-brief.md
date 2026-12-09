# 04 — Design system brief (PanelUI binding)

How the PanelUI starter (`panelui-starter/`) should look and feel in this
app. **Source of truth is the HTML style design** in the repo root
(`authdesign.html`, `Email.html`, `Board.html`, `bento.html`, … — analysed
in [07-html-design-tokens-analysis.md](./07-html-design-tokens-analysis.md));
PanelUI is only the delivery vehicle. Detailed tokens live in
`panelui-starter/global.css`; this file is the intent. When in doubt:
**white canvas, soft grey containers, one question, one action.**

> **Locked decisions (2026-12-09):** accent = **indigo** (HTML lineage:
> Email `--sa-ai #4a5cff` / `--sa-link #2a3bd8`, auth selection tint,
> designcues dark `#8fa0ff`) · **light + dark** both shipped (bento.html
> token pairing) · animations/components ported from the HTML files
> (see Motion + Components below). Not green (PanelUI `grass` rejected).

## Brand (placeholder — replace once)

- **Name:** `{{APP_NAME}}` · **Mark:** logo asset in `assets/` (TBD final).
- **Voice:** warm, plain, never medical-shaming. "Your target" not "your
  ideal body". Copy rules in each onboarding spec.

## Canvas & hierarchy

- **Background:** white (`--color-background`). Content sits on raised,
  **soft grey cards** (`--color-muted` / `--color-card` at low opacity —
  e.g. `bg-muted/60`) so foreground boxes read as "lifted from the
  background" without shadows. This is the account-choice boxes' treatment
  and the app-wide card default.
- **No borders (locked 2026-12-09):** Yue uses **no visible borders**
  anywhere — identity comes from **soft tints** (resting = warm surface
  tint, selected/pressed/active = indigo tint), typography, and spacing.
  This overrides the hairline borders in the HTML references (Email
  `.sa-card` etc.): keep their measurements and type hierarchy, drop
  their borders. (Internal-only exceptions: the navigation theme's
  border colour token, and platform chrome we don't draw.)
- **Ink buttons, indigo accent** (the HTML system): solid buttons are
  near-black (`--sa-btn #0c0c0c`, auth `.ct-go.solid #111`) using
  `--color-primary`; **indigo is the accent** — selected rows/tints
  (`--color-accent` + `--color-accent-foreground #2a3bd8`), links, focus
  ring, progress fills, chart-1. Everything else stays neutral warm grey.
- **Dark mode:** paired tokens, not inverted light (bento.html): page
  `#101012`, card `#17171a`, surfaces `#1f1f23/#2a2a2e`, muted text
  `#9ca3af`, buttons invert to white-on-dark, indigo lifts to `#8fa0ff`
  family for accent/info/ring/charts.
- **Radius (HTML scale, now the token scale):** controls 12px · buttons/
  rows 14px · cards 18px · hero cards/sheets 22px · pills fully rounded.
- **Center of attention (locked):** the element the user is meant to
  act on (stepper, input, choice cards) sits at the screen's vertical
  centre — either the whole group (icon + question + control) is centred
  between header and footer, or the control itself is centred. Never
  top-aligned in the upper third (the original Age-screen bug). Long
  lists are the exception: they scroll from the top.
- **Minimal copy (locked):** screens show the question + controls and
  nothing else — no explanatory paragraphs, helper essays, or legal
  microcopy competing for attention (Google sign-in is just logo +
  button, centered). Keep only essential short lines (e.g. the one-line
  privacy note on Age). If users already know the pattern, don't narrate it.
- **Type scale (one stepped hierarchy on EVERY screen — no screen's
  header may dwarf another's):** Inter everywhere, loaded via
  `@expo-google-fonts/inter`. Tiers, each with its colour role:
  **H1 question 30/36 · 700 · ink** (identical markup on every screen —
  "What's your height?" is never bigger than "What's your goal?") ·
  **Display value 42–44 · 600 · ink/accent** (stepper & ruler numbers
  only — the focal value, not a header) ·
  **H2 card title 20/26 · 600 · ink** (`ThemedText type="subtitle"`) ·
  **Row title 17/22 · 500 · ink** (option rows, welcome choices, focus
  pills, input text) ·
  **Button label 16 · 600 · on-primary** ·
  **Secondary 14/19–20 · 500 · muted** (subtitles, helpers, captions,
  unselected labels) ·
  **Micro 11–12 · 500 · muted** (header label, ruler decades, eyebrows).
  Colours follow role, never decoration: ink = primary text, muted =
  supporting text (darkened to `#686868` light / `#9ca3af` dark for
  contrast), accent = links/focal values only, white/black only on
  filled/photo surfaces. Selected states are **black-filled**
  (`theme.primary`/`theme.text`: toggle segment, check badges, progress
  ticks, decade tick); CTA is the black pill button (inverts in dark).

## The onboarding chrome (every form screen)

```
← Back                                Step 3 of 9
▭▭▭▭▯▯▯▯▯                            ← chipped progress bar (segmented pills)
  What are you interested in?        ← one question, large
  Pick anything that sounds good.    ← one muted helper line

  [ option cards / chips / picker ]  ← the answer, centred, room to breathe

  [ Skip ]              [ Continue ] ← sticky bottom; Continue = primary
```

- **Chipped progress bar:** segmented pills, one per question (9 total).
  Done = filled primary; current = filled primary at full opacity w/ label;
  upcoming = muted. Never a thin linear bar — segments show *how many
  questions are left*, which reduces anxiety.
- **One answer control per screen:** multi-select cards, single-select
  cards, a picker/stepper, or one text field. Nothing else competes.
- **Continue** is disabled-but-visible until valid (opacity, not removed —
  layout must not jump). **Skip** (text button, muted) on every screen
  except Name and Done; skipping a body question is always allowed.
- Sticky footer respects safe-area; keyboard never covers the CTA.

## Motion (ported from the HTML files — `panelui-starter/lib/motion.ts`)

Curves are copied 1:1 from the previews so app motion matches the reference:

| Token | Curve | HTML source | Used for |
|---|---|---|---|
| `cueTick` | `cubic-bezier(.65,0,.35,1)` .5s | authdesign `.ct-ticks`, `.ct-who` | progress fills, word swaps |
| `cueEase` | `cubic-bezier(.22,1,.36,1)` .35–.8s | landind, bento | fades, entrances |
| `cueToggle` | `cubic-bezier(.3,1.15,.45,1)` .45s | designcues pill toggle | segmented thumb (slight overshoot) |
| `cuePanel` | `cubic-bezier(.3,.7,.2,1)` .52s | Board `.aip-panel` | sheets, side panels |
| `cueList` | `cubic-bezier(.2,.8,.2,1)` .15–.25s | Email press/hover | list-row states |

- Splash: logo scales/fades in centre → wordmark reveals (auth `.ct-who`
  swap mechanics) → hold ~1.2s → cross-fade. Respect reduced motion.
- Screen transitions: gentle horizontal slide (question order) / fade.
- Option select: soft tint + check; no bounce, no confetti except Done (subtle).

## Components (PanelUI + ported Cue pieces)

PanelUI primitives first (`Button`, `Card`, `Chip`/`Badge`, `Input`, `Item`
rows, `Sheet`/`Dialog`, `Toast`; add more via `npx panelui-cli add <name>`;
icons = `lucide-react-native`), plus a small app-owned `components/cue/`
layer ported from the HTML files — reuse these, don't reinvent per screen:

| Component | HTML source | Used by |
|---|---|---|
| `ChippedProgress` | authdesign `.ct-ticks` | onboarding steps (9 pills) |
| `OptionRow` | authdesign `.ct-row` (selected `#f3f5fe` → accent tint) | interests, goals, builds |
| `SegmentedToggle` | designcues `.si-tog` (indigo gradient thumb) | unit toggle, Premade\|Live, List\|Map |
| `CircleIconButton` | authdesign `.ct-back` (36px visual, 44px hit) | onboarding Back, close ✕ |

Preview: the starter's Components tab has a live "Cue design" section —
toggle Dark mode in Settings to verify both themes (temporary QA surface,
deleted with that tab in Sprint 2).

## Accessibility (non-negotiable)

- All interactive targets ≥48px; selected state never conveyed by colour
  alone (add check icon / "Selected" label for screen readers).
- Dynamic type tolerated: layouts scroll, CTA stays reachable.
- VoiceOver/TalkBack order = visual order; progress announced as
  "Step 3 of 9".
- Contrast: muted helper text still ≥4.5:1 on white.

## Imagery

- Real teachers, real rooms (no stock-people pointing at laptops).
- Video cards: 16:9 stills with duration badge; teacher avatar + name.
- Events: venue/host photo first, map second.
- Build-step illustrations: simple, respectful silhouettes (see
  `10-current-build.md`).

## UX principles audit trail (UX.md, 16 principles)

Source: repo-root `UX.md`. Yue onboarding as of the audit — principle →
where it lives; gaps become tasks, not opinions.

| # | Principle | In Yue |
|---|---|---|
| 1 | User at the center | Real-device feedback loop drives changes (this audit included); solve primary flow first |
| 2 | Consistency | One shell/chrome for all steps; same row/toggle/stepper components everywhere; platform conventions (back top-left, bottom tab bar) |
| 3 | Scannability | One question per screen, large headings, no paragraphs |
| 4 | Don't make me think | Familiar patterns only: Google button, chevron back, segmented toggle, switch; decisions minimized per screen |
| 5 | Visual grammar | Proximity (grouped controls), alignment (centered titles, token grid), contrast (tint hierarchy), repetition (same components/spacing scale) |
| 6 | Define the problem first | `01-product-and-scope.md` (personas, MVP, success measures) |
| 7 | Simple, clear language | Minimal-copy rule; button labels 1–3 words ("Continue", "See my plan") |
| 8 | Immediate feedback | Pressed tints + `selectionTick()` haptics on every selection/stepper/toggle (`src/lib/haptics.ts`); sign-in spinner; navigation itself confirms |
| 9 | Visual hierarchy | Size/position/whitespace: focal control centered (locked rule), title > helper, ink > tint |
| 10 | Accessibility | ≥44pt targets (segmented toggle fixed 36→44), contrast-checked tokens (muted ≥4.95:1), labels on every control, reduced-motion splash |
| 11 | User control | Back anywhere, Skip on every step, autosave/resume — never trapped in the funnel |
| 12 | Whitespace | Token spacing scale (2/4/8/16/24/32/64), centered focal element surrounded by space |
| 13 | Error prevention & recovery | Constrained inputs (steppers/pickers, no free-form numbers), disabled-until-valid Continue, autosave prevents data loss |
| 14 | Progressive disclosure | Wizard: one stage at a time; sensible stepper defaults prefilled |
| 15 | Mental models | Google sign-in pattern, iOS/Android nav conventions, switch for on/off |
| 16 | Iterate on evidence | On-device testing loop with the founder each round; funnel analytics specced in `05-data-model-and-tracking.md` |

## Reference: `originalr.webp` (clean exploration)

HeyRadiant-style exploration in the repo root — adopted patterns, adapted
to Yue's indigo/no-borders/minimal-copy locks:

- **Canvas:** light-grey page (`theme.surface`) with white borderless
  cards/pills/rows on top; identity from tints and soft shadows only.
- **Header:** plain chevron back (no circle), tiny centered progress
  ticks, `Skip` as quiet text top-right (moved out of the footer).
- **Titles:** left-aligned, bold, tight — question first, controls below.
- **CTA:** one full-width **black pill** (56pt, fully rounded) — primary
  ink (`theme.primary`), white label.
- **Selected pills:** solid tint fill + filled dark check badge
  (reference lavender → our indigo selection tint, same signature).
- **Height ruler:** vertical scale on the right (decade numbers + ticks),
  selected value big in accent at left on the indicator line, drag to
  change; BMI card above the unit toggle.
- **Side illustration:** the reference's full-height cutout beside compact
  pills became the **Focus area** step (step 3 of 10 in Yue): pills down
  the left, tall photo panel on the right.
- **Header micro-label:** tiny "Getting started" → "Almost ready" over
  extra-slim ticks (76pt wide) — encouragement without step numbers.
- **Gender cards (original2.webp):** tall illustration cards (photo right,
  label bottom-left, filled check badge top-left when selected) — in Yue
  this is step 10 of 11, right before Name, plus a compact "Prefer not
  to say" text card; reference purple replaced by our tints/black badge.
