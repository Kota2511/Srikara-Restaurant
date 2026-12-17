# Srikara Restaurant

Responsive React and TypeScript restaurant website MVP. Customer orders, reservations, menu edits,
and dashboard totals are browser-local demos; they are not sent to the restaurant.

## Run locally

```sh
npm install
npm run dev
```

## Demo routes

- `/` — restaurant homepage
- `/menu` — searchable, filterable sample menu
- `/reserve` — local-only reservation request form
- `/admin` — public demo dashboard for sample foods, orders, and reservations
- `/about`, `/reviews`, `/contact` — restaurant information pages

Add a sample item to the cart to try `/checkout` and the demo order confirmation. Forms validate
required fields and store submitted demo data in the browser's `localStorage` under
`srikara-restaurant-demo-v1`. Clear that key in browser developer tools to reset the demo.

Menu items, dietary labels, photos, and prices are illustrative—not verified restaurant offerings.
The supplied rating, review count, address, phone number, and hours are displayed as supplied.
Checkout does not process payments, and reservation/order requests are not transmitted.
The admin route is not authenticated and must not be used for real business data.

## Checks

```sh
npm run lint
npm run build
```

Firebase and real payment/order integrations have not been configured.
