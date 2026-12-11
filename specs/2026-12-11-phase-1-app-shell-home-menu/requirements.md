# Requirements — Phase 1: App shell, Home, and Menu

## Functional requirements

### Navigation and shell
- The app has exactly three bottom tabs, in this order: Home, Menu, Bookings.
- Home is the initial tab.
- Selecting Menu or Bookings opens that tab; the Phase 1 Bookings tab shows a
  clear empty state because booking creation is part of Phase 2.
- Selecting a dish card opens a dish details route. The guest can return to the
  catalog without losing the current category or search query where practical.

### Home
- The screen identifies the restaurant as Silk Road Kitchen.
- It shows a restaurant photo if a suitable local asset exists, otherwise a
  deliberate local placeholder; it must not depend on a remote image service.
- It shows daily opening hours of 11:00–23:00, as in the wireframe.
- “View menu” opens the Menu tab.
- “Book a table” is visible but does not create a booking in Phase 1. It may
  open a simple Phase 2 placeholder with an explanation that booking is not
  available yet.

### Menu and dish details
- Menu categories are represented by typed local data. Include at least Plov,
  Salads, and Drinks, matching the wireframe, and dishes that represent Uzbek
  and Silk Road cuisine.
- The Menu screen displays category filters and a search field. A category
  filter narrows the visible dishes to that category; the all-categories state
  shows all dishes. Search matches dish names and descriptions without regard
  to letter case and works together with the selected category.
- Each dish card shows a local image or placeholder, dish name, and price in
  UZS. Tapping the card opens its details.
- Details show dish name, image or placeholder, description, serving weight,
  ingredients, preparation time in minutes, and UZS price.
- Details may show the wireframe's “Add to Pre-order” affordance only as a
  disabled or clearly unavailable Phase 2 action. It must not mutate booking
  state in Phase 1.

### Models and data
- `MenuCategory` has a stable `id` and display `name`.
- `MenuItem` has a stable `id`, `categoryId`, `name`, `description`, local
  `photo` reference or placeholder key, integer `priceUzs`, `servingGrams`,
  `ingredients`, and `prepTimeMinutes`.
- `Booking` follows the stack model and contains a stable `id`, requested
  `date`, `time`, `guestCount`, `items`, `totalUzs`, and `createdAt`; status
  may be typed to match the UML's requested/confirmed/cancelled lifecycle.
- `PreOrder` and `OrderItem` model the UML's relationship: a pre-order belongs
  to a booking and contains one or more item/quantity entries. Each order item
  refers to a menu item and records quantity and a UZS subtotal.
- If the existing stack uses `BookingItem` rather than the UML name
  `OrderItem`, document and use one consistent type rather than duplicate
  representations.
- Booking state is initialized in memory as an empty typed collection and is
  exposed through a small app-level state boundary for Phase 2. No persistence
  or booking actions are required in this phase.
- Menu seed data is local TypeScript data, includes multiple categories and
  multiple dishes, and uses whole-number UZS prices. It includes serving size,
  ingredients, and preparation time for every dish.

### Type safety and dependencies
- `npx tsc --noEmit` completes with no errors.
- Fix the starter's missing CSS module and global CSS declaration/import
  errors without adding a package or changing package dependencies.
- Use the libraries already listed in `specs/tech-stack.md` and
  `package.json`; do not add a library.

## Non-functional requirements
- Use Expo Router and existing Expo APIs, TypeScript, React Native, and
  `StyleSheet`.
- Keep controls readable and touch-friendly on phone-sized screens.
- Use simple component and data structures suitable for a first-year student.
- Support the project's Android, iOS, and web targets without platform-only
  failure in the shared screens.
- Do not claim a table is available and do not call any server.

## Not included
- Date/time/guest booking form, local available-time-slot picker, booking
  confirmation, order total interaction, or populated bookings list.
- Persistent storage, network calls, payment, login, or staff screens.
- Creating or editing UML/wireframe images.
