# Plan — Phase 2: Booking, pre-order, and Bookings

## Goal
Complete the guest flow from requesting a table time through an optional dish
pre-order, confirmation, and session-only booking management. Availability and
booking state remain local to the app; there is no backend.

## Scope
- Start the booking flow from Home's “Book a table” action.
- Collect the guest's name and phone contact, requested date, available time,
  and guest count.
- Offer time slots from a local schedule. A confirmed booking occupies its
  selected date/time for the current app session. An active booking is the
  booking with `confirmed` status; a cancelled booking does not occupy its
  slot. Availability is app-only and is not a live restaurant guarantee.
- After booking details, offer an optional pre-order from the existing local
  menu. The guest can add dishes, change quantities, and remove dishes.
- Calculate item subtotals and pre-order total using integer UZS amounts.
- Show a review/confirmation flow with guest, date/time, guest count, selected
  dishes, quantities, and total. An empty pre-order is valid.
- Create a locally confirmed booking with a readable booking reference and
  keep it in the existing in-memory booking store.
- Make Bookings show current-session bookings, allow opening a booking's
  details, and allow cancellation with a confirmation prompt.
- Keep cancelled bookings visible with their cancelled status; cancellation
  releases the date/time slot for a new booking during the session.

## Design alignment
- The wireframe flow is Home → Book a table → choose date/time/guests → optional
  pre-order → review and book → confirmation → My Bookings.
- The wireframe includes Plov and Achichuk Salad examples, a UZS total,
  quantity controls, kitchen preparation time, and suggested alternative times
  when a time is unavailable.
- The class diagram connects Customer, Booking, Table, PreOrder, OrderItem, and
  MenuItem. Use the existing `Booking`, `OrderItem`, and `PreOrder` TypeScript
  types as the canonical model; extend Booking with guest name and phone data
  without duplicating order item types.
- The sequence diagram's availability check is implemented by checking the
  local time-slot schedule and current in-memory bookings. No service request,
  backend table lookup, or kitchen notification is made.
- For this MVP, a date/time slot is the unit of local availability: one
  confirmed booking occupies that date/time, and cancellation releases it.
  The app does not assign or promise a numbered physical table.

## Implementation approach
1. Add typed local time-slot data and helpers to list available slots for a
   selected date, excluding date/time pairs occupied by confirmed bookings.
2. Extend the in-memory booking store with add/cancel actions; keep cancelled
   records for the Bookings list and ignore them for slot availability.
3. Build the booking details screen with date, time, guest count, guest name,
   and phone fields and required-field validation.
4. Build the optional pre-order screen using the existing menu data; support
   quantity changes/removal and calculate totals in whole UZS.
5. Add a review step and confirmation screen; on confirmation, add one booking
   to the store and show its reference and complete summary.
6. Replace the Bookings placeholder with a current-session list, booking
   details, and cancel action with a confirmation prompt.
7. Connect Home and dish-detail actions to the booking/pre-order flow while
   keeping navigation/back behavior clear.
8. Run `npx tsc --noEmit` and manually validate the flows on Expo Go or web.

## Validation and edge cases
- Reject missing/blank name or phone, missing date/time, and guest counts that
  are not positive whole numbers.
- Do not allow a past date or a time slot that is unavailable at the time of
  confirmation.
- Recheck availability when confirming, so a draft cannot occupy a slot that
  another booking has since taken in the same session.
- If a selected slot becomes unavailable, keep guest and pre-order input where
  possible and ask the guest to choose another available time.
- Changing an order quantity updates its line subtotal and total immediately;
  removing the last dish leaves a valid zero-total booking.
- Confirming a booking creates one record; cancelling changes its status once
  and frees its slot without deleting the record.

## Out of scope
- Backend or real-time restaurant availability, physical table assignment,
  staff approval, and kitchen notifications.
- Payment, persistent storage, synchronization, and push notifications.
- Editing a confirmed booking or restoring a cancelled booking.
- New libraries not listed in `specs/tech-stack.md`.

## Acceptance handoff
Implement only after this plan, `requirements.md`, and `validation.md` are
approved. Keep Phase 2 work on its own branch.
