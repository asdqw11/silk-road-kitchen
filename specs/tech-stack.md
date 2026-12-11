# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types make the app's menu and booking data easier to follow and check. |
| Framework | React Native with Expo | One app codebase for Android and iOS. |
| Navigation | Expo Router, using file-based routes and tabs | Uses the Expo project navigation approach. |
| Data | Local TypeScript mock data | The first version has no server; menu and restaurant information are bundled with the app. |
| Booking storage | In-memory React state | Keeps bookings available while the app remains open without adding a storage library. Bookings are not retained after the app is closed. |
| Styling | React Native `StyleSheet` | Built-in styling; use clear contrast, readable text, and touch-friendly controls. |
| Currency | Integer UZS amounts | Store prices as whole so'm amounts and format totals consistently as UZS. |

## Data model

The UML class and sequence diagrams referenced by the project instructions are
not present yet; `docs/uml/` contains only a placeholder. Until diagrams are
added, use these simple TypeScript data shapes:

- **MenuCategory**: `id`, `name`.
- **MenuItem**: `id`, `categoryId`, `name`, `description`, `photo`, `priceUzs`.
- **Booking**: `id`, `date`, `time`, `guestCount`, `items`, `totalUzs`,
  `createdAt`.
- **BookingItem**: `menuItemId`, `name`, `unitPriceUzs`, `quantity`,
  `lineTotalUzs`.

`Booking.items` is a list of `BookingItem`. Calculate each line total as
`unitPriceUzs * quantity` and `Booking.totalUzs` as the sum of line totals.
Copy the selected dish name and price into the booking item so the confirmation
and booking list can show what was ordered. A booking represents a requested
reservation; it does not mean table availability has been checked.

## Running the app

- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open the
  app in a web browser.
- `npx tsc --noEmit` for the required TypeScript check.

## What we are not using

- No backend, database, authentication, or remote menu API in the first version.
- No persistent device storage until a storage choice is approved and added to
  this stack.
- No online payment provider.
- No additional libraries beyond those already in the project and approved by
  this specification.

## Design references

`docs/README.md` describes intended wireframes and UML images, but the
`docs/wireframes/` and `docs/uml/` folders currently contain only `.gitkeep`
placeholders. When those designs are added, update this specification and the
roadmap to match them before implementing affected features.
