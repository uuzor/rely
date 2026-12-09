# 08 — Asset sources: images, illustrations & icons

Where Yue's imagery comes from, per asset class. Rule for this app:
**onboarding is illustration/icon-led with assets we author or license
cleanly** — no hotlinked stock, no copied HTML assets (the root HTML
files contribute *patterns*, not files; the one exception is the
Board.html logo mark geometry, which is our own mark).

## 1. Icons — Lucide (`lucide-react-native`)

All UI icons on onboarding screens. Free (ISC licence), consistent
stroke style, and they inherit theme colours so light/dark just works.

| Screen | Icons used |
|---|---|
| Welcome | `Sparkles`, `LogIn`, `Check` |
| Sign-in | `UserCheck` (+ Google "G" — see TODO below) |
| Interests | `Flower2` (yoga), `PersonStanding` (pilates), `ClipboardList` (plans), `AudioLines` (breathwork), `Sparkles` (mobility), `Video` (live), `CalendarHeart` (events), `Repeat` (routine) |
| Goal | `Scale`, `Dumbbell`, `Waves`, `Moon`, `Repeat`, `Users`, `Sparkles`, `Target` |
| Age / Height / Weight | `Hourglass`, `Ruler`, `Scale` / `Target` |
| Builds | (custom silhouettes, below) |
| Name / Done | `User`, `Check`, `Play`, `MapPin`, `Bell` |
| Chrome | `ChevronLeft`, `Minus`, `Plus` |

The HTML files' icons are also mostly generic glyphs (arrows, checks,
plus) — we reuse those *patterns* via Lucide equivalents, not their SVG
markup.

## 2. Illustrations — custom-authored SVG (in-repo)

Authored for this app, in the indigo/ink palette, dark-mode adaptive:

| Asset | File | Notes |
|---|---|---|
| Logo mark | `yue/src/components/logo.tsx`, `assets/images/logo-*.png` | Board.html `.aip-logo` geometry (our mark); PNG renders generated at build time from the same paths |
| Hero art (rings + arch) | `yue/src/components/onboarding/HeroArt.tsx` | Motif borrowed from authdesign.html's ring art; per-screen icon sits centre |
| Build silhouettes | `yue/src/components/onboarding/BuildSilhouette.tsx` | Abstract figure, width variants only — no gender markers, no ranking |
| Progress ticks | `yue/src/components/cue/ChippedProgress.tsx` | authdesign `.ct-ticks` pattern |
| Option rows / pill toggle | `yue/src/components/cue/` | authdesign `.ct-row` / designcues `.si-tog` patterns |

## 3. Background-removed people (cutouts) — Gender & Focus Area

The reference designs use **cutout people** (transparent PNGs) blending
into card/panel tints. Stock libraries don't sell those directly, so we
manufacture them: take a free-licensed full-body photo (Unsplash/Pexels),
remove the background locally with **rembg** (open-source, `u2netp`
model), trim to the alpha bounding box, and bundle the PNG. Photoshop /
Canva / remove.bg do the same job graphically; rembg keeps it scriptable.

Current cutouts in `yue/assets/images/` (all from free Unsplash photos,
backgrounds removed in-repo):

| Asset | Source photo | Used on |
|---|---|---|
| `person-male.png` | photo-1526506118085-60ce8714f8c5 (pull-up, back view) | Gender → Male card |
| `person-female.png` | photo-1571019613454-1cb2f99b2d8b (woman, sit-up) | Gender → Female card |
| `person-focus.png` | photo-1518310383802-640c2de311b2 group shot, centre woman cropped | Focus Area side panel |

Reproduction: `rembg` session `u2netp`, downscale longest side to
800px, `remove()`, crop to alpha bbox + pad, resize to 1000px tall.
When original teacher photography arrives, re-cut those the same way.

## 4. Photography — later content (not onboarding)

For video posters, teacher portraits and event photos (Sprints 2+):

- **First choice: original content** — teachers' own session stills and
  venue/event photos supplied with the content. Most trustworthy and
  on-brand.
- **Free stock where originals don't exist yet:** Unsplash and Pexels
  (both free to use without attribution under their licences at time of
  writing — re-check before publishing). Search terms: *yoga studio,
  pilates reformer, outdoor yoga, sound bath, breathwork*.
- Download, self-host in the content pipeline, and record provenance in
  the content record — never hotlink.

## 5. Fonts

TikTok Sans (SIL Open Font Licence) via `@expo-google-fonts/tiktok-sans` —
loaded in `yue/src/app/_layout.tsx` (400/500/600/700 faces mapped onto the
font-weight utilities in `src/components/themed-text.tsx` /
`src/constants/theme.ts`).

## 6. TODOs owned by later sprints

- **Google "G" badge:** replace the placeholder letter with the official
  asset from Google's brand guidelines when real Google auth is wired
  (expo-auth-session). Same sprint: Apple Sign-In button (App Store 4.8).
- **Illustration set v2:** if onboarding needs richer scenes (e.g. a
  drawn figure in a pose per interest), commission/author additional
  SVG scenes in the HeroArt style rather than buying a generic set —
  generic illustration packs (undraw/storyset style) clash with the
  indigo/ink system and read "template".
- **Content photography:** shoot or license per §4 when the video/event
  catalogues land; keep a photo-credit field in the content model.

## 7. Reference screenshots (`images/`) — mapping & disposition

Founder-supplied Lasta onboarding screenshots, analysed 2026-12-09.
Patterns adopted (colours never copied — Lasta green → our indigo/ink):

| File | Shows | Maps to | Disposition |
|---|---|---|---|
| WA0002 | Gender — tall Woman/Man cards | Gender (step 10) | ✅ Adopted: side-by-side tall cards, cutout top, label strip bottom |
| WA0001 | Main goal — label + cutout person per row | Goal (step 2) | ✅ Adopted: tall illustration cards (our cutouts) |
| WA0004/0005 | Interests — icon rows, + / ✓ states, filled selected | Interests (step 1) | ✅ Adopted affordance: + when unselected, filled badge when selected (text-only rows per our lock) |
| WA0009 | Age — huge typed number + shield privacy card | Age (step 4) | ✅ Adopted: typed numeric input + shield tint card |
| WA0031 | Current weight — ruler + BMI card (value/category/advice) | Weight (step 6) | ✅ Adopted: live BMI card when height known |
| WA0015 | Desired weight — ruler + healthy-range warning card | Desired Weight (step 7) | ✅ Adopted: soft out-of-range guidance (non-shaming copy, Continue stays enabled) |
| WA0010/0011 | Target zones — pills + full-body figure, connector dots, glows | Focus Area (step 3) | ✅ Adopted (already): pills + cutout + glow highlights; + affordance added |
| WA0021 | Fitness level — progress ring + slider | — (no such step) | ⏳ Future candidate step (beginner↔advanced slider + ring), post-MVP |
| WA0008 | Eating style — icon rows | — (nutrition out of scope) | ⏳ Future: pairs with a meal-plan feature; row pattern noted |
| WA0030 | Name — minimal centered input, disabled Continue | Name (step 11) | ✅ Pattern noted; ours keeps boxed input + fallback name (never dead-ends) |
