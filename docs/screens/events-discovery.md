# A5 — Events discovery (tab)

**Status: Outline.** Purpose: wellness events around the user — the
in-person pillar. Browsing must work even with location denied.

## Layout (top → bottom)
1. Header: location line (`Near Koramangala ▾` / "Online events") + search.
2. View toggle: List | Map (map = later enhancement, list is MVP).
3. Filter chips: Today · This weekend · Category (Yoga in the park, Sound
   bath, Breathwork, Pilates, Markets/wellness…) · Distance · Free only.
4. Event cards: photo, title, host/teacher, date/time, venue + distance,
   category chip, spots-left urgency only when <20% ("3 spots left"),
   price/Free. Booked events show ✓ Booked.
5. Online events section (always present; sole content if no location).

## Permissions & empty states
- First visit asks location with priming copy ("See events near you");
  deny → city picker + online events, tab fully usable, re-ask only via
  the location line tap.
- No events in radius → widen-radius prompt + online events, never blank.

## Data
Reads `Event[]` by geo radius + filters; writes none (booking is A6/A7).
