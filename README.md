# Kalakriti Corner — Luxury Handmade Brand Website

A frontend-only React + Vite + Tailwind CSS + Framer Motion editorial showcase for **Kalakriti Corner**.

## Editing Brand Content & Prices

All product details, collections, gift packages, and business contact information live in dedicated editable files under `src/data/`:

- **`src/data/brand.js`**: Business email (`hello@kalakriticorner.in`), Instagram handle/URL, WhatsApp number, and studio location.
- **`src/data/products.js`**: Product names, INR prices, categories, availability status, dimensions, customization options, and descriptions.
- **`src/data/collections.js`**: Featured collection titles, descriptions, and imagery.
- **`src/data/packages.js`**: Special Gift Package tiers, prices, included items, and popular highlight badge.
- **`src/assets/images/`**: Replace any product image here while keeping the same filename or updating the import in `src/data/`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

