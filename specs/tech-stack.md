# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types make the app's menu and booking data easier to follow and check. |
| Framework | React Native with Expo | One app codebase for Android and iOS. |
| Navigation | Expo Router, using file-based routes, a stack, and bottom tabs | Keeps the main tabs and booking/detail screens in a clear route structure. |
| Data | Local TypeScript mock data | The MVP has no server; menu and time-slot data are bundled with the app. |
| Booking storage | In-memory React state | Bookings remain available while the app stays open; closing the app clears them. |
| Styling | React Native `StyleSheet` | Built-in styling; use clear contrast, readable text, and touch-friendly controls. |
| Currency | Integer UZS amounts | Store prices and totals as whole so'm amounts and format them consistently as UZS. |

## Data model

The UML class and sequence diagrams are available in `docs/uml/` and inform
these app models. The app uses local TypeScript data and state; it does not
create backend service classes.

- **MenuCategory**: `id`, `name`.
- **MenuItem**: `id`, `categoryId`, `name`, `description`, local `photo`,
  `priceUzs`, `servingGrams`, `ingredients`, `prepTimeMinutes`.
- **Booking**: `id`, `reference`, `guestName`, `guestPhone`, `date`, `time`,
  `guestCount`, `items`, `totalUzs`, `createdAt`, `status`.
- **OrderItem**: `menuItemId`, snapshot `name` and `unitPriceUzs`, `quantity`,
  and `lineTotalUzs`.
- **PreOrder**: `items` and `totalUzs`; an empty pre-order is valid.
- **LocalTimeSlot**: a local `time` option. A confirmed booking occupies one
  date/time pair in the current session; a cancelled booking releases it.
- UML also describes **Customer** (`name`, `phone`) and **Table** (`number`,
  `seats`, availability). The app stores the guest fields on `Booking` and
  represents availability with local time slots; it does not assign a physical
  table number.

`Booking.items` is a list of `OrderItem`. Calculate each line total as
`unitPriceUzs * quantity` and `Booking.totalUzs` as the sum of line totals.
Copy the selected dish name and price into each order item so a booking remains
readable for the rest of the app session. The local schedule does not check or
guarantee real restaurant availability.

## Running the app

- `npx expo start`, then scan the QR code with Expo Go, or press `w` to open the
  app in a web browser.
- `npx tsc --noEmit` for the required TypeScript check.

## What we are not using

- No backend, database, authentication, or remote menu/availability API.
- No persistent device storage or synchronization between devices.
- No online payment provider.
- No additional libraries beyond those already in the project and approved by
  this specification.

## Design references

- `docs/wireframes/` contains the Home, Menu, dish details, booking, pre-order,
  confirmation, and Bookings flow. Follow the main user path from the Home
  action through confirmation and the Bookings tab.
- `docs/uml/` contains the class diagram and booking sequence diagram. The
  sequence diagram's availability lookup is represented by local time-slot
  data and in-memory bookings, with no backend or kitchen notification.
