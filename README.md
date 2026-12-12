# Stone Stellar online store

Custom storefront and admin for Stone Stellar LLC: natural stone, slabs and
landscape materials for retail, commercial and wholesale customers in Arizona.

Stack: Next.js (App Router, Cache Components), TypeScript, Tailwind CSS,
Postgres with Prisma 7. Stripe and PayPal checkout arrive in week 4.

## Run locally

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to a Postgres database.
2. `npm install`
3. `npm run db:migrate` to create the tables.
4. `npm run db:seed` to load the sample catalog and placeholder photos.
5. `npm run dev` and open http://localhost:3000

## What is in week 1

- Data model for products, variants, slabs, stock by location, change log,
  price lists (retail / wholesale / commercial), customers, orders, quotes,
  coupons, promo banners and vendor ad slots (`prisma/schema.prisma`).
- Storefront: home page with hero and sale scroller, collection pages with
  material / size / color / finish filters and price sort, and product pages
  with a zoomable photo gallery (hover magnifier, full-screen viewer with
  zoom buttons, mouse wheel, double-click, pinch and drag).
- Sample catalog of 12 products with stone-textured placeholder images sized
  like final photos (1600 x 1200). Real photos replace them without layout
  changes. Names, prices and stock in the seed are examples only.

## Not yet built

Admin and login (week 2), CSV import (week 3), cart and payments (week 4),
wholesale pricing, tax, delivery fee, coupons and banner editor (week 5),
barcode scanner app and reports (week 6), vendor ad slots (week 7).
