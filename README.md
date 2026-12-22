# AURELIS AIR — a fictional airline website

A large, multi-page airline site built as a design and engineering demo. **Aurelis is not a real airline**: every fare, schedule, flight number and aircraft name on the site is invented, no payment is taken, and no booking is valid for travel.

- **Live:** https://aurelis-air.vercel.app
- **Stack:** React 19 + Vite + TypeScript, React Router, Framer Motion, hand-written CSS design system
- **Languages:** English (default) and a full Arabic RTL interface set in El Messiri
- **Theme:** light and dark, remembered across visits

## What is in it

| Area | What works |
| --- | --- |
| Flight search | From/to across 36 airports, one-way or return, dates, up to 6 passengers, three cabins |
| Results | Deterministic schedules per route and date, filters (nonstop, departure window, maximum fare), sort by price, duration or time |
| Fare families | Light / Classic / Flex, each with its own bag, seat, change and refund rules and mileage rate |
| Booking | Three steps — passengers and contact, seat map and checked bags, demo payment — then a booking reference |
| Confirmation | Reference, itinerary, passengers, seats, bags, price breakdown |
| Manage booking | Lookup by reference and surname, add bags, change seats, cancel, jump to check-in |
| Check-in | Seat selection and a boarding-pass card with a scannable-style code, gate, zone and sequence |
| Destinations | 24 city pages across 22 country guides, with nonstop times from the nearest hub |
| Route map | World map drawn from Natural Earth outlines, every nonstop route as an animated arc, region filters, full route table |
| Baggage | Cabin and checked allowances, fees, special items, restricted goods, and a fare + bag + seat calculator |
| Loyalty | Four tiers with a benefits matrix and a demo account that progresses as you simulate flights |
| Onboard and fleet | Three cabins, dining, connectivity, families, accessibility, and three aircraft with specs and layouts |
| Help centre | 26 searchable FAQs across seven topics |
| Flight status | Any Aurelis flight number and date returns state, gate, terminal, belt and times |

Everything runs in the browser: bookings, the loyalty demo account, language and theme live in `localStorage`, so there is no backend and no account.

## Screenshots

| Home | Search results |
| --- | --- |
| ![Home](screenshots/01-home.png) | ![Search results](screenshots/02-search-results.png) |

| Route map | Booking confirmation |
| --- | --- |
| ![Route map](screenshots/03-route-map.png) | ![Confirmation](screenshots/04-confirmation.png) |

![Boarding pass](screenshots/05-boarding-pass.png)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Deployed on Vercel with a single-page rewrite; `vercel.json` also caches `/img` immutably.

## Notes

- **Imagery:** every photograph on the site was generated for this project. No stock photography is used.
- **Data:** the map outline comes from Natural Earth 1:110m land polygons (public domain). Distances use the haversine formula; durations, fares, schedules and statuses are generated deterministically from the route and date.
- **Arabic:** the interface is fully translated, switches direction with `dir="rtl"`, and uses El Messiri for headings and body text.
- **No dead links:** every link and button in the site resolves to a page or a working action.
