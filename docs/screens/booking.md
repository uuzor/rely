# A7 — Booking & confirmation

**Status: Outline.** One short form, then a reminder — a booking isn't
done until it's on the schedule.

## Booking layout (stack screen from A6)
1. Event summary mini-card (photo, title, date/time, venue).
2. Spots stepper (`− 1 +`, max = spots left / per-booking cap TBD).
3. Name (prefilled `displayName`) · phone for host updates (prefilled if
   known, optional in MVP) · note to host (optional, one line).
4. Price row: "Free" in MVP (payment slot designed in data model).
5. **Reminder toggle ON by default** — *"Remind me 2 hours before"* with
   lead-time picker (30m / 2h / morning-of).
6. Footer: **Confirm booking**.

## Confirmation
1. ✓ Booked card (spots, date/time, venue) + booking ref.
2. "Added to your Schedule with a reminder." (or explicit Add if toggled off).
3. Actions: [View in Schedule] [Directions] [Done].
4. Cancel/reschedule entry point lives here + in Schedule item
   (cancel policy from event data; waitlist promotion notifies instantly).

## States / data
Sold-out race → inline error + waitlist offer. Writes `Booking`,
`ScheduleItem`, `Reminder`. Push confirmation sent.
