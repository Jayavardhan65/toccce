# Field & Folk

A responsive weekly farm produce box storefront with a soft cream palette, forest-green actions and friendly serif typography.

## Included page views
- Home / seasonal hero
- Plans: Harvest Box, Orchard Box and Bakery Add-on
- How it works
- Our farm
- FAQ accordion
- Contact form preview
- Subscription selection with live price summary

## Local setup
Requires Node.js 18+; no third-party packages are used.

```sh
npm run build
npm test
npm run preview
```

Then open http://localhost:4173.

## Render
This repository includes `render.yaml`. For a Static Site, use build command `npm run build` and publish directory `dist`. The Render Blueprint describes the same setup.

## Production checklist
This is a front-end prototype. Subscription and contact forms only show local previews: they do not submit or store personal data and no payment is taken. Before accepting customers, connect an order API, database, payment gateway, delivery-zone and calendar logic, and publish real business contact, privacy, terms, delivery and cancellation details. Replace sample prices, placeholder contact details and illustrative copy with verified business information.
