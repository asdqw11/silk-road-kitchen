# Roadmap

Build one phase at a time, on its own git branch. Before coding a feature,
create its `specs/YYYY-MM-DD-feature-name/plan.md`, `requirements.md`, and
`validation.md`, and get approval for those files. The design folders currently
have no wireframes or UML diagrams; align future feature specifications with
them if they are added.

## Phase 1 — App shell and home
- [ ] Remove the Expo template example screen as appropriate for the existing project.
- [ ] Add tab navigation for Home, Menu, and My Bookings.
- [ ] Add a home screen with restaurant name and information, plus buttons to
  open the menu and begin a booking.
- [ ] Keep layout and text readable on common phone sizes.

## Phase 2 — Menu and dish details
- [ ] Add typed local mock categories and menu items, including UZS prices and
  dish photos or local placeholders.
- [ ] Show the catalog grouped by category, with dish photo, name, and price.
- [ ] Add a dish details screen with description, photo, and price.
- [ ] Provide a clear way to start a booking/pre-order from a dish or the menu.

## Phase 3 — Booking details
- [ ] Let the guest choose a booking date, time, and number of guests.
- [ ] Validate that required booking details are entered and guest count is
  positive before continuing.
- [ ] Carry booking details into the pre-order and confirmation flow.
- [ ] Make clear that the app records a requested time and does not check live
  table availability.

## Phase 4 — Pre-order and confirmation
- [ ] Let the guest select menu dishes and quantities for the booking.
- [ ] Show selected dishes, quantities, item prices, and a correctly calculated
  total in UZS.
- [ ] Allow the guest to review booking details and pre-order before confirming.
- [ ] Show a confirmation with date, time, guest count, ordered dishes, and
  total in UZS.
- [ ] Add the confirmed booking to in-memory app state for the current session.

## Phase 5 — My Bookings
- [ ] Show bookings created during the current app session.
- [ ] Include date, time, guest count, ordered dishes, and total in UZS for each
  booking.
- [ ] Show a helpful empty state when there are no bookings.
- [ ] Confirm the user can navigate from a completed confirmation to My Bookings.

## Later, outside the MVP
- Online payment.
- Persistent booking storage and synchronization across devices.
- Live table availability and restaurant staff booking tools.
- Reviews, notifications, and loyalty points.
