# Validation — Phase 2: Booking, pre-order, and Bookings

## Automated check
- Run `npx tsc --noEmit`; it must finish without errors.

## Manual booking flow
1. Start with `npx expo start` and open the app in Expo Go or the web preview.
2. From Home, press “Book a table”. Confirm the booking form is shown.
3. Try to continue with blank name, blank phone, no date/time, and invalid
   guest counts (blank, zero, negative, or fractional). Each invalid field
   must show a clear validation message and no booking may be created.
4. Enter a name and a phone with common formatting. Confirm the app accepts it
   without requiring a country-specific code. Confirm whitespace-only values
   are rejected.
5. Choose today or a future date. Confirm past dates cannot be submitted.
6. Confirm only available local times are selectable and the UI explains that
   availability is a local mock schedule, not a live restaurant check.

## Optional pre-order and totals
7. Continue without selecting any dishes. Confirm review and confirmation show
   “No pre-order” and a total of `0 UZS`.
8. Start another draft, add at least two dishes, increase and decrease their
   quantities, and remove one. Confirm line totals and the total update to the
   sum of integer UZS prices times quantities.
9. Return from review to edit the booking or pre-order. Confirm entered details
   and selected quantities are preserved where practical.

## Confirmation, Bookings, and slot release
10. Confirm a booking. Verify one confirmation appears with a unique reference,
    name, phone, date, time, guest count, pre-order, and total.
11. Open Bookings from the tab bar or confirmation action. Verify the new
    booking appears with its status and UZS total.
12. Open its details and confirm all guest, booking, and order data is present.
13. Try to create a second booking for the same date/time. Confirm the slot is
    unavailable and the guest must select another available time.
14. Cancel the first booking and confirm the cancellation prompt. Verify the
    record remains visible as cancelled and its slot becomes available for a
    new booking in the current app session.
15. Verify cancelled bookings cannot be cancelled again and do not block the
    slot. Verify bookings disappear after the app session ends, as storage is
    in memory only.

## Scope and platform check
- Confirm no network request, backend, payment, persistent storage, new
  dependency, physical table assignment, or kitchen notification is used.
- Check the booking, confirmation, and Bookings screens on a narrow web
  viewport and at least one Expo Go target; controls and validation messages
  remain readable and reachable.
