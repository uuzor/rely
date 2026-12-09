# A6 — Event detail

**Status: Outline.** Everything needed to commit to going.

## Layout (top → bottom)
1. Hero photo(s) · category + Free/price badge.
2. Title · host/teacher (avatar+name) · date & time (+ timezone) · duration.
3. Venue card: name, address, distance, [Directions] (opens maps), parking/
   transit note if provided. Online events: "Join link sent after booking".
4. About the event (host's words) · What to bring · Good to know
   (level, equipment, age guidance, cancellation policy).
5. Spots: capacity bar (Booked X of Y) — honest counts only.
6. Sticky footer: **Book** (primary) or **Join waitlist** (full) ·
   secondary Add to schedule / Share.

## States / data
Past events → disabled footer "Event ended" + similar upcoming events.
Reads `Event`; writes none until Booking (A7).
