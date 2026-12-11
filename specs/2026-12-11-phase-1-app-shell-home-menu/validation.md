# Validation — Phase 1: App shell, Home, and Menu

## Automated check
- Run `npx tsc --noEmit`; it must finish without errors, including the current
  starter CSS module and global CSS import errors.

## Manual app check
1. Start with `npx expo start` and open the project in Expo Go or the web
   preview.
2. Confirm Home is the initial screen and the bottom bar contains Home, Menu,
   and Bookings.
3. On Home, confirm Silk Road Kitchen, an image or local placeholder, daily
   hours of 11:00–23:00, and the “Book a table” and “View menu” actions are
   visible. “View menu” must open Menu. “Book a table” must not create a
   booking.
4. Open Menu. Confirm category filters include Plov, Salads, and Drinks and
   that dish cards show names, images/placeholders, and UZS prices.
5. Select each category and verify only matching dishes remain. Return to all
   categories and search for a dish by part of its name; verify results narrow
   correctly. Search and category filtering must work together. A no-match
   search should show a clear empty state.
6. Open a dish card and verify details show description, serving size,
   ingredients, preparation minutes, and UZS price. Return to Menu.
7. Open Bookings and verify an empty state appears and no sample booking is
   fabricated.
8. Verify menu prices are whole-number UZS values and no screen implies that
   live table availability was checked.
9. Resize the web preview to a narrow phone-like viewport and verify the
   content remains readable and the main controls are reachable.

## Scope check
- Confirm there are no booking creation, local slot selection, pre-order
  mutation, confirmation, persistence, backend, or new dependency changes in
  this phase.
- Confirm no files outside the approved Phase 1 scope and relevant app shell
  have been changed.
