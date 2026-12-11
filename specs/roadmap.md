# Roadmap

Build one phase at a time, on its own git branch. Before coding a feature,
create its `specs/YYYY-MM-DD-feature-name/plan.md`, `requirements.md`, and
`validation.md`, and get approval for those files. Follow the wireframe and UML
images in `docs/`.

## Phase 1 — App shell, Home, and Menu
- [ ] Replace the Expo starter screens with the Silk Road Kitchen app shell.
- [ ] Add three bottom tabs: Home, Menu, and Bookings.
- [ ] Define typed menu, category, booking, pre-order, and order-item models;
  keep mock menu data and an empty booking state in memory.
- [ ] Store menu prices as integer UZS amounts and display them as UZS.
- [ ] Fix existing starter-template TypeScript errors so `npx tsc --noEmit`
  passes.
- [ ] Build Home with restaurant name, photo or local placeholder, daily
  opening hours, and “Book a table” / “View menu” actions.
- [ ] Build the Menu catalog with category filters, dish search, and dish cards.
- [ ] Build dish details with photo, description, serving size, ingredients,
  price, and preparation time.
- [ ] Allow navigation from a menu card to its dish details and back.

## Phase 2 — Booking, pre-order, confirmation, and Bookings
- [ ] Let a guest choose a date, guest count, and an available time from local
  time slots; do not connect to a backend or claim live availability.
- [ ] Let the guest add dishes and quantities to the booking pre-order.
- [ ] Calculate and display order line totals and the total in UZS.
- [ ] Review and confirm the booking and pre-order.
- [ ] Show a confirmation with booking reference, requested date/time, guest
  count, pre-order, and total.
- [ ] Save confirmed bookings in in-memory app state and show them in the
  Bookings tab for the current app session.
- [ ] Show an empty state when there are no bookings.

## Later, outside the MVP
- Online payment.
- Persistent booking storage and synchronization across devices.
- Backend table availability, staff tools, and live menu updates.
- Reviews, notifications, and loyalty points.
