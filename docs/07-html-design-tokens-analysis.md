# 07 — HTML design tokens: root files analysed

Source files in repo root: `Board.html`, `Email.html`, `Image.html`,
`authdesign.html`, `bento.html`, `designcues.httml`, `landind.html`,
`shop.html`. Question: what tokens do they actually define, what is common
vs one-off, and how do we use them in the Expo/PanelUI app?

## TL;DR verdict

1. **It's one system, not eight.** Every file is a "Cue — live preview"
   export: **Inter** everywhere, warm-neutral greys, near-black ink
   (`#151517`–`#1c1c1a`), hairline `#ececea`-family borders, white cards,
   border-first (almost shadowless) elevation, 500-weight UI text. Each
   file only swaps **one accent colour** and demonstrates **one pattern**.
2. **PanelUI's `grass` theme already speaks this language** (see mapping
   below): ink `#171717`, white bg, `muted` = black at 5% (your "grey box
   faded from a white background"), radius 22px cards / 14px rows, green
   accent family. Your starter was created with `--theme panel` (light),
   but `grass` is already registered in `metro.config.js` `extraThemes`.
3. **Don't copy the HTML.** Per-file CSS-var namespaces (`--aip-*`, `--sa-*`,
   `--alf-*`, `--ct-*`, `--ig-*`, `--si-*`), kit-shield preflight resets,
   `--tw-*` Tailwind mechanics, React-18-via-esm.sh snippets and
   chrome-extension scripts are export artefacts. Mine the **values and
   patterns**; implement them as PanelUI/Uniwind tokens + RN components.

## Per-file inventory

### Board.html — `--aip-*` · notes/board UI, sage wash
- **Tokens:** ink `#161616`, text `#2a2a2a`, muted `#8d8d86`, faint `#a3a39c`,
  line `#ececea`, soft `#f4f4f2`, card `#fff`, pill `#2b2b2b` (dark button),
  saved-dot green `#3fae6a`.
- **Background:** layered radial wash — `#cfe0c2` bottom-right, `#f4f6f1`
  top-left over `#e6ebe2`. The only coloured page background in the set.
- **Shape/type/motion:** cards `22px`, icon toggles 36px/`11px` radius,
  top bar 60px, Inter 14px/1.5, slide-panel `.52s cubic-bezier(.3,.7,.2,1)`,
  shadows: none (borders do the work).
- **Reuse for us:** Schedule/board layout, Home card radius, the sage wash
  as *decorative* splash/Done background tint.

### Email.html — `--sa-*` · editor/list UI, indigo accent
- **Tokens:** page `#f7f6f3` (warm), card `#fff`, line `#ecebe7`/`#f0efeb`,
  ink `#161616`, ink2 `#3a3a38`, sub `#85847f`, faint `#b4b3ad`, hover
  `#f3f2ef`, press `#ebeae6`, selected `#dfe3ff`, chip `#f1f0ec`, mention
  peach `#fde8d4` on `#7a3d0a`, red `#e5484d`, link/add-ink `#2a3bd8`,
  AI-indigo `#4a5cff`, button `#0c0c0c`.
- **Shape/type:** radius 8–12px controls, Inter 15–18px, weights 500/600.
- **Reuse:** list rows with hover/press/selected states (Schedule,
  reminders), chip fills, teacher-mention highlight pattern, warm page tint.

### Image.html — `--ig-*`/bare vars · media generation UI
- **Tokens:** ink `#1c1c1a`, mute `#8c8b86`, line `#ecebe6`, bg `#f9f8f5`;
  accents blue `#2f45e0` (hover), terracotta `#E07A5F`, sage `#7AA874`.
- **Shape:** pills `999px`, small radii 6–14px, translucent white overlays.
- **Reuse:** video/event media cards, duration pills on thumbnails,
  terracotta/sage as *category* dots only (not global accent).

### authdesign.html — `--ct-*` · ⭐ closest to our onboarding
- **Tokens:** ink `#151517`, soft `#5d5e64`, mute `#9b9ca2`, line `#ececee`,
  chip `#f3f3f4`; blue `#1A6FE8` (links/buttons), green `#22A861` (success).
- **Shell:** page `#ececee`, modal card `22px` radius, white, `1px rgba(0,0,0,.06)`.
- **Left art:** blue radial/linear gradient (`#9fb7f5`, `#c9d6fb`, `#c3d1fa→#cfdcfb`)
  with rings of floating 40px icon tiles (`12px` radius).
- **Key patterns:**
  - `.ct-pill` — centred white pill, 52px tall, `999px`, shadowless.
  - `.ct-ticks` — progress segments: 3px tall, `#ececee` track, **ink fill**
    animating `scaleX` `.5s cubic-bezier(.65,0,.35,1)`. Direct ancestor of
    our chipped progress bar (ours will be taller pills, same idea).
  - `.ct-row` — option rows: 14px radius, padding `10px 16px`, 40px logo
    tile; selected = `#f3f5fe` fill + `#d7defa` tile border (**selection-tint pattern**).
  - `.ct-back` 36px circle, `.ct-go` 38px/`11px` chip button, `.ct-pick`
    12.5px muted helper, `.ct-plus` black 36px circle add-button,
    `.ct-who` animated word-swap (`.55s cubic-bezier(.65,0,.35,1)`) — great
    for the splash logo→name and goal-word swaps.
- **Reuse:** splash lockup, account-choice boxes, onboarding chrome
  (ticks/back/helper/rows). Desktop 2-pane modal becomes 1 column on phone.

### bento.html — `--alf-*` · bento grid landing, orange accent, light+dark
- **Only file with full light/dark token pairs** — steal this *structure*:
  | Token | Light | Dark |
  |---|---|---|
  | bg-body | `#F4F4F5` | `#050505` |
  | card-bg | `#FFFFFF` | `#111111` |
  | border | `#E4E4E7` | `#2A2A2A` |
  | text-main | `#0F172A` | `#FFFFFF` |
  | text-muted | `#64748B` | `#9CA3AF` |
  | btn | black bg / white text | inverted |
  | skeleton | `#EAE6DF` | `#333333` |
  | blur-bg | `rgba(255,255,255,.7)` | `rgba(10,10,10,.7)` |
- **Accent:** orange `#FF6B4A` + glow `rgba(255,107,74,.15–.2)`; warm grid
  `#F3F1ED`/`#EAE6DF`; soft shadows `0 4px 12px rgba(0,0,0,.03–.05)`;
  badge = pill, monospace, letterspaced; title 48px/400, tracking −1px.
- **Reuse:** Home bento grid (today/continue/water/recommended), dark-mode
  pairing, blur sticky headers. Orange: drop or reserve — don't run two accents.

### designcues.httml — `--si-*`/`--cc-*` · cue *collection* (9 demos, 1042 lines)
Not one theme — a parts bin. Notable: warm glow palette `--core #ff9a3c`,
`--mid #ffc24a`, `--outer #ffe2a3`, `--dot #f7b733` (plus alt hues green
`#20c48f`, violet `#8a6cff`, blue `#3b6cf6`); gradient pill toggle
(`999px`, sliding thumb `cubic-bezier(.3,1.15,.45,1)`); "intensity %"
colour-temperature sliders; soft coloured shadows.
- **Reuse (selectively):** segmented pill toggle → our unit toggle
  (cm/kg), Premade|Live segment, List|Map; amber glow → splash/Done
  celebration warmth only. Everything else: reference, not tokens.

### landind.html — Tailwind v3 compiled + serif display
- **Tokens (real ones):** slate text `#0F172A/#475569/#64748B`, emerald
  `#10B981` badges on `#DCFCE7`, bg `#F8FAFC`, ink `#0F0F0F`/`#111`;
  radius mostly `rounded-full` pills + `[12px]/[16px]/[20px]`;
  shadow `0 20px 40px -10px rgba(0,0,0,.08)`; 11–16px text, 42px display.
- **Fonts:** Inter + **Instrument Serif** for display headings — the only
  serif in the set (editorial/wellness feel; optional splash wordmark accent).
- The 152 `--tw-*` variables are Tailwind preflight mechanics, **not design tokens**.
- **Reuse:** greeting header pattern, emerald = success/completed-watched
  badges, pill filter chips, soft large shadow for hero cards only.

### shop.html — captured DOM, not a token source
Single-line minified page (Shop app). No `<style>`: Tailwind v4 classes
reference `--color-brand` (value not in file), brand-tinted shadows
`0 4px 4px -2px brand/15%…`, squircle logo tile
(`18px` radius → `28.8px` superellipse), floating pill nav `bg #FBFBFB/80`
+ blur, 56px round icon buttons.
- **Reuse (pattern only):** floating pill tab/nav bar, squircle app-icon/logo
  tile. Extract nothing else.

## The common system (consensus tokens)

| Role | Consensus value | Sources |
|---|---|---|
| Font | Inter; 400 body, **500** UI emphasis, 600 headings | all files (serif: landing only) |
| Page bg | `#f3f3f2`–`#f7f6f3` warm grey, or white | Email, Image, previews |
| Card | `#ffffff` | everywhere |
| Ink (headings) | `#151517`–`#1c1c1a` | auth, Board, Email, Image |
| Body/secondary | `#2a2a2a`–`#3a3a38`, soft `#5d5e64` | Board, Email, auth |
| Muted (small text) | `#85847f`–`#9b9ca2` ⚠️ see a11y | everywhere |
| Hairline | `#ececea`–`#ececee`, or `rgba(0,0,0,.06–.08)` | everywhere |
| Soft fill/chip | `#f1f0ec`–`#f4f4f2` | Email, Board, auth |
| Primary button | near-black `#0c0c0c`–`#2b2b2b`, white text | Email, Board, bento (inverted in dark) |
| Radius | controls 8–12px · rows 14px · cards 18–22px · pills 999px · circles 50% | everywhere |
| Elevation | borders first; shadows rare & soft (`rgba(0,0,0,.03–.08)`, large blur) | bento, landing |
| Motion | `.15s` micro · `.3–.55s` panels/progress; easings `cubic-bezier(.22,1,.36,1)`, `(.2,.8,.2,1)`, auth `(.65,0,.35,1)` | everywhere |
| Type scale | 12.5–13 helper · 14–15.5 body · 17–20 headings · 34–48 display, tight tracking | everywhere |

**Accent conflict to resolve:** indigo (Email/auth), orange (bento),
emerald (landing), amber glow (designcues), terracotta/sage (Image),
blue `#1A6FE8` (auth). Running all of them = rainbow. Pick **one**.

## Mapping onto PanelUI (the starter's actual tokens)

Starter theme today: `panel` = PanelUI **light** variant. `grass` +
`grass-dark`, `moon`, `moon-dark` are registered in `metro.config.js`.
Side-by-side (light vs grass values from `panelui-native/theme.css`):

| HTML consensus | PanelUI token | light (current) | grass | Verdict |
|---|---|---|---|---|
| Page/card white | `--color-background/card` | `#fff/#fff` | `#fff/#fff` | ✅ identical |
| Ink `#161616` | `--color-foreground` | `#262626` | `#171717` | grass ≈ exact |
| Soft grey box on white | `--color-muted` | `rgba(0,0,0,.06)` | `rgba(0,0,0,.05)` | ✅ this *is* your account-choice boxes |
| Muted text | `--color-muted-foreground` | `#686868` (5.57:1) | `#707070` (4.95:1) | ✅ use PanelUI, not HTML `#8d8d86` (3.34:1 ❌ small text) |
| Hairline `#ececea` | `--color-border` | `rgba(0,0,0,.08)` | same | ✅ visually equivalent |
| Near-black button | `--color-primary` | `#262626`, fg `#fafafa` | `#24b47e`, fg `#052e1b` | light matches HTML buttons; grass goes green |
| Green accent/success | `--color-accent/success` | accent neutral; success `#10b981` (= landing emerald exactly) | accent `rgba(62,207,142,.1)`, accent-fg `#16794c` (5.42:1), success `#24b47e`, ring `#3ecf8e` | grass accent system richer |
| Selection tint `#f3f5fe/#dfe3ff` | `--color-accent` (bg) | neutral 6% | green 10% tint | ✅ pattern exists; tint hue follows accent choice |
| Danger `#e5484d` | `--color-destructive` | `#ef4444` | `#ef4444` | ✅ close enough |
| Warning peach `#fde8d4` | `--color-warning-soft/subtle` | `rgba(245,158,11,.1/.08)` | same | ✅ |
| Card `22px`, row `14px` | `--radius-*` | xl14 2xl16 3xl24 | xl18 **2xl22** 3xl28, lg14, md12 | **grass radius scale = HTML scale** |
| Warm page `#f7f6f3`, soft `#f4f4f2` | `--color-surface*` | `#f7f7f7/#f1f1f1/#eaeaea` (cool) | `#f8f9fa/#f1f3f5/#e9ecef` (cooler) | ⚠️ override warm (below) |
| Charts (body/water) | `--color-chart-1..5` | ink/blue/emerald/amber/violet | green `#24b47e`/ink/blue/amber/pink | set per-feature below |

## Recommended adoption (Sprint 1, when approved)

Base theme **`grass`** (radius + accent + success/rings already match),
registered so no Metro change needed; keep buttons ink-black per the
HTML consensus by overriding `--color-primary` back to ink in the grass
variant, and warm the surfaces to the Board/Email values. Apply in
`panelui-starter/global.css` **after** the `panelui-native/theme.css`
import (PanelUI explicitly designs these tokens to be overridden there),
then verify in Expo that the variant override compiles:

```css
/* proposed — NOT yet applied */
@variant grass {
  --color-foreground: #161616;
  --color-primary: #161616;
  --color-primary-foreground: #f7f6f3;
  --color-surface: #f7f6f3;            /* Email page / warm */
  --color-surface-secondary: #f1f0ec;  /* Email chip / Board soft */
  --color-surface-tertiary: #ececea;   /* hairline family */
  --color-border: rgba(22, 22, 22, 0.08);
}
```
Fallback if the variant override fights Uniwind: stay on `grass` green
primary (`#24b47e` with its dark-green foreground `#052e1b` is the
library's intended pairing) and use ink only for progress fills via
`foreground` token — visually near-identical outcome.

Component-level rules to carry over:
- **Buttons:** ink fill, white text, radius `lg` (14px grass), 48px+ tall.
- **Selected states:** grass accent tint bg + `accent-foreground` text +
  check icon (auth `.ct-row.sel` pattern, green instead of indigo).
- **Progress chips:** auth `.ct-ticks` mechanics, our taller pill shape,
  ink fill (or accent-green fill if primary stays green — pick one).
- **Cards:** white on `surface-secondary` page bands or white page with
  `muted` boxes; 22px (`2xl`) hero cards, 18px (`xl`) standard, hairline border.
- **Shadows:** none by default; soft `rgba(0,0,0,.05)` blur only for
  floating pills/nav (bento blur-header, shop pill nav).
- **Charts:** body-weight journey = `chart-1` green w/ dashed target;
  water = `--color-info` blue; category dots reuse Image's
  terracotta/sage as *data* colours, not theme.
- **Fonts:** load **Inter** 400/500/600/700 via expo-font; PanelUI ships
  no sans token (only `--font-mono`), so wire Inter as the app font in
  the Sprint-1 spike. Instrument Serif = optional splash/marketing only.

## Accessibility flags (from measured contrast on white)

| Colour | Ratio | Safe use |
|---|---|---|
| `#8d8d86` / `#9b9ca2` (HTML muted) | 3.3:1 / ~2.9:1 | ❌ small text — use `#686868`/`#707070` (PanelUI) instead |
| Emerald `#10b981`, grass `#24b47e`, orange `#FF6B4A`, green `#3fae6a` | 2.5–2.8:1 | fills/badges/large only, never body text on white; pair with dark fg |
| Grass accent-fg `#16794c` | 5.42:1 | ✅ green text on white/tint |
| Indigo `#2a3bd8` | 7.73:1 | ✅ (if indigo were chosen) |

## Screen sourcing map (which HTML → which app screen)

| App screen | Primary HTML source | Pattern borrowed |
|---|---|---|
| Splash | authdesign + designcues glow | ring/pill lockup, word-swap animation |
| Account choice | authdesign | option rows → square soft-grey boxes |
| Onboarding steps | authdesign | ticks→chips, rows, helper, back circle |
| Unit/segment toggles | designcues | sliding gradient pill toggle |
| Home | bento + landing | bento grid cards, greeting, blur header |
| Video library/player | Image + landing | media cards, duration pills, emerald watched badges |
| Events | bento/landing + shop | cards, pill filters, floating pill nav |
| Booking | Email | form rows, press/selected states, ink button |
| Schedule | Board + Email | board/week layout, slide panel, list states |
| Progress/body+water | landing + PanelUI charts | success emerald, chart series tokens |
| Profile/settings | Email | hairline row list system |

## Open decisions before Sprint 1 styling

1. Accent: **green (recommended, grass)** vs indigo (Email/auth lineage)
   vs staying ink-only with green reserved for success/charts.
2. Primary buttons: ink-black (HTML consensus) vs grass green.
3. Serif (Instrument Serif) anywhere, or Inter-only?
4. Splash/Done decorative wash: Board sage gradient vs auth blue rings
   vs plain white (calmest, matches current docs).

## Decision record + implementation (2026-12-09)

**Decided by product:** keep **indigo accent** (HTML lineage wins over the
grass recommendation above), ship **light + dark** (bento.html pairing),
port HTML **animations + reusable components**, and treat the **HTML style
design as source of truth** (PanelUI supplies primitives, HTML supplies look).

Implemented in the starter:
- `global.css` — `@variant light/dark` overrides after the PanelUI import:
  ink `#161616/#111111` buttons (invert to white in dark), indigo accent
  `#2a3bd8` light / `#8fa0ff` family dark, warm surfaces light, bento-style
  dark surfaces, HTML radius scale (12/14/18/22), chart ramp indigo-led,
  Inter faces mapped to `font-normal/medium/semibold/bold`.
- `app/_layout.tsx` — Inter (400/500/600/700) loaded via
  `@expo-google-fonts/inter`, splash held until loaded.
- `lib/motion.ts` — the five HTML curves + durations as Reanimated tokens.
- `components/cue/` — `ChippedProgress` (auth `.ct-ticks`), `OptionRow`
  (auth `.ct-row`), `SegmentedToggle` (designcues `.si-tog`),
  `CircleIconButton` (auth `.ct-back`); previewed live in the starter's
  Components tab (“Cue design” section) in both modes.
- Still open: serif usage (default: none — Inter-only), splash wash
  (default: plain white; Board sage/auth rings remain options), and
  whether Moon/Grass families stay exposed in Settings (final app should
  keep only the customised panel light/dark — see Sprint 2 shell work).
