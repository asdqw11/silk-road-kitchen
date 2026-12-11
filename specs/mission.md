# Mission

## Why
Silk Road Kitchen needs a simpler way to help guests plan a visit and choose
their food ahead of time. The app lets guests book a table and pre-order dishes,
giving the restaurant an organized view of the guest's plans before arrival.

## What the app does
A mobile app for Silk Road Kitchen, built with Expo and React Native. Guests can
browse the dish catalog, view dish details, choose a booking date and time and
number of guests, add dishes to a pre-order, see the total in Uzbekistani so'm
(UZS), review a confirmation, and view their bookings.

## Who it serves
- **Guests** — browse food and prices, plan a visit, and keep track of bookings.
- **Restaurant staff** — receive the booking and pre-order information guests
  enter. The MVP does not include a separate staff-facing interface.

## Scope of the first version (MVP)
- Home screen with restaurant information and entry points to the menu and
  booking flow.
- Dish catalog grouped by category, with photos and prices in UZS.
- Dish details.
- Table booking with date, time, and guest count.
- Pre-order dishes and calculate the order total in UZS.
- Review and confirmation screen for the booking and pre-order.
- My Bookings list for bookings created in the current app session.
- Local mock menu data; no connection to restaurant systems.

## Not in the first version
- Online payment, refunds, or payment card handling.
- Server, database, or synchronization between devices.
- Staff login, staff tools, table availability management, or booking approval.
- Live menu updates, notifications, reviews, and loyalty points.
- Guaranteed reservation availability: the MVP collects a requested date and
  time but does not check a live restaurant schedule.

## What success looks like
- A guest can complete the flow from browsing a dish through confirming a
  booking with a pre-order and can find that booking in My Bookings during the
  same app session.
- The pre-order total equals the sum of the selected dish prices multiplied by
  their quantities, displayed in UZS.
- The app can be launched on Android and iOS through Expo Go.
