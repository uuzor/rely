# O6 — Step 3 of 9: How old are you?

**Purpose:** Age-bands personalise intensity/safety defaults (and satisfy
any age-gating we owe). Asked as age in years — not date of birth.

**Entry:** 05 Main goal. **Exit:** → 07 Height. Shared chrome per README.

## Layout

```
← Back                     Step 3 of 9
▰▰▰▱▱▱▱▱

How old are you?
Only used to tailor your plan. You can skip this
and change it anytime in Profile.

        ┌───────────────────┐
 −      │        28         │      +
        └───────────────────┘
        years                      ← big number, wheel/stepper area

        ( wheel picker: 13 … 90,        ← scroll wheel OR −/+ stepper
          snaps to whole years )          + direct digit entry

        [ Skip ]   [ Continue ]
```

## Control & rules

- **Wheel/stepper hybrid:** vertical wheel picker (snap, whole years,
  range 13–100 TBD), flanking `−`/`+` buttons for precise adjustment;
  typing jumps are via accessibility rotor/alternative text entry.
- Helper sensitivity line shown in full here (first body question).
- **Skip** always available → `age = null`. If entered age is under the
  legal minimum (TBD, see Open questions), show a gentle blocking message
  screen — never just silently continue.
- No DOB, no zodiac, no "account age" tricks. Age is editable in Profile.

## Data in/out

Out: `ageYears` (int, nullable). Used: plan intensity defaults,
recommendation filtering (weekend-evening events etc.), analytics only as
age-band (18–24, 25–34…) — never raw age in product analytics.

## Accessibility & components

Stepper buttons labelled "Decrease age"/"Increase age"; value announced
on change. PanelUI: wheel picker (custom, driven by `FlatList` snap) or
stepper if wheel is dropped — decide in build spike; `Button` footer.

## Open questions

- Minimum age + under-age handling (parental consent / 18+ events?) —
  needs product/legal decision before store submission.
