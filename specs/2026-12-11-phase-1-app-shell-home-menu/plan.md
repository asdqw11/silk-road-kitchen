# Plan — Phase 1: App shell, Home, and Menu

## Goal
Replace the Expo example experience with the first usable Silk Road Kitchen
slice: a three-tab app shell, a restaurant Home screen, an in-memory data
foundation, a searchable/filterable dish catalog, and dish details.

## Scope
- Configure Expo Router with bottom tabs named Home, Menu, and Bookings.
- Create TypeScript models for menu categories, dishes, bookings, pre-orders,
  and order items, plus local mock categories and Uzbek/Silk Road dishes.
- Keep menu prices as integer UZS amounts. Include description, serving weight,
  ingredients, preparation time, and a local photo or placeholder for each dish.
- Provide an in-memory booking state/store initialized to an empty list for use
  by Phase 2; do not implement booking creation or persistence yet.
- Build Home with restaurant name, a local hero image or placeholder, opening
  hours, and actions for viewing the menu and starting a booking. The booking
  action may lead to a clear Phase 2 placeholder.
- Build Menu with category filters, text search, readable dish cards, and
  navigation to each dish's details screen.
- Build dish details with its image, description, serving weight, ingredients,
  preparation time, and UZS price.
- Resolve the known template TypeScript errors, including the missing CSS and
  global style declarations/import setup, without adding dependencies.

## Design alignment
- The wireframe shows Home, Menu, and Bookings tabs; its Home screen includes
  restaurant name, image, daily hours (11:00–23:00), and booking/menu actions.
- The Menu wireframe shows category filters (Plov, Salads, Drinks), dish
  images, names, UZS prices, and a detail screen with preparation time and an
  “Add to Pre-order” action. The action is reserved for Phase 2; Phase 1 details
  must not create a booking or pre-order.
- UML concepts inform the model foundation: MenuItem, Booking, PreOrder,
  OrderItem, and Table. Phase 1 does not implement table availability checks,
  booking services, or kitchen notifications.
- The user's clarification defines availability for Phase 2 as selection from
  local time slots, with no backend.

## Implementation approach
1. Inspect the existing Expo Router layout and starter components; retain only
   useful project configuration and installed dependencies.
2. Add typed models and local mock data with integer UZS prices.
3. Add an in-memory booking state context/store with a typed empty initial list.
4. Replace starter routes with the three tabs and a dish detail route.
5. Implement Home, Menu search/category filtering, dish cards, and details
   using React Native components and `StyleSheet`.
6. Fix the template's missing CSS module and global CSS type/import errors
   using the project's current setup and without installing a library.
7. Run `npx tsc --noEmit` and manually inspect the app on Expo Go or web.

## Out of scope
- Booking form, local time-slot selection UI, pre-order editing, totals for an
  order, confirmation, and populated Bookings screen. These are Phase 2.
- Backend, persistent storage, payments, staff tools, or live availability.
- New libraries not listed in `specs/tech-stack.md`.

## Acceptance handoff
Implement only after this plan, `requirements.md`, and `validation.md` are
approved. Keep the work on a dedicated Phase 1 branch.
