# Requirements — Phase 2: Booking, pre-order, and Bookings

## Booking flow
- “Book a table” from Home starts a booking draft.
- The guest can choose a booking date, one available local time slot, and a
  positive whole-number guest count.
- The guest must provide a nonblank name and phone contact. Trim surrounding
  whitespace. Accept common phone formatting (digits, optional leading `+`,
  spaces, parentheses, and hyphens); do not assume a country code or connect to
  a phone-validation service.
- A date before the device's current local date is invalid.
- The available-time list comes from local TypeScript data and the current
  in-memory booking state. The UI must state that availability is local and
  does not guarantee a real restaurant table.
- One confirmed booking occupies the same date/time pair for the current app
  session. A cancelled booking does not occupy that pair. Do not assign a
  numbered physical table.
- Recheck slot availability when confirming. If unavailable, do not create a
  booking; return the guest to time selection, preserve other entered details
  where practical, and show the remaining available slots.

## Optional pre-order
- After entering booking details, the guest can continue without dishes or
  open the menu to add dishes to the current draft.
- The guest can add a dish, increase or decrease its quantity, and remove it.
- Quantities are positive whole numbers while an item is in the order. Setting
  quantity to zero removes that item.
- Show each selected dish, quantity, unit price, line subtotal, and the total.
- Calculate `lineTotalUzs = unitPriceUzs * quantity` and
  `totalUzs = sum(lineTotalUzs)` using integer UZS values only.
- An empty pre-order is allowed; its total is `0 UZS`.
- Use the menu's current local item name and price as a snapshot on the order
  item so the booking detail remains readable during the session.

## Review and confirmation
- Before saving, show a review of guest name and phone, date, time, guest
  count, selected dishes and quantities, and total in UZS.
- The guest can return to edit booking details or the pre-order before
  confirming.
- Confirmation creates exactly one booking in the in-memory store with
  `confirmed` status, a unique session booking reference, the guest details,
  requested date/time, guest count, order items, total, and creation time.
- Show a confirmation screen with the booking reference, guest name, date,
  time, guest count, ordered dishes (or “No pre-order”), and total in UZS.
- Provide a clear action from confirmation to the Bookings tab.
- Confirmation means the app recorded the request against its local mock
  schedule; it is not a live restaurant-system confirmation.

## Bookings tab and cancellation
- Show all bookings created in the current app session, including cancelled
  bookings. Show an empty state when none exist.
- Each list entry shows booking reference, date, time, guest count, status,
  and total in UZS.
- Opening a list entry shows booking details: guest name and phone, date/time,
  guest count, status, order items with quantities and subtotals, and total.
- A confirmed booking can be cancelled from its details. Ask for confirmation
  before cancelling.
- Cancellation changes status to `cancelled` and retains the record in the
  list. A cancelled booking cannot be cancelled again and is not counted as
  occupying its time slot.
- Do not provide an edit or restore action for cancelled/confirmed bookings in
  this phase.

## Data and implementation constraints
- Extend the existing `Booking` model to include guest name and phone; use one
  canonical order-item type and the existing in-memory React state store.
- Define local time slots as typed data. Keep availability computation in a
  small, readable helper that compares the selected date/time with confirmed
  bookings and ignores cancelled bookings.
- Do not add dependencies, server calls, persistent storage, payment, or staff
  screens.
- Keep the app usable on Android, iOS, and web with existing Expo/React Native
  packages and `StyleSheet`.
- `npx tsc --noEmit` must pass.

## Validation rules
- Name and phone are required after trimming whitespace.
- Phone input must contain a phone-like number with at least one digit; accept
  only common formatting characters and do not impose a country-specific
  length or prefix.
- Date and time are required; dates in the past and unavailable slots cannot
  be confirmed.
- Guest count and order quantities must be positive whole numbers.
- Empty optional pre-order is valid and yields a zero total.
