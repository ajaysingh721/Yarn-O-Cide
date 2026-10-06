# Yarn-o-Cide

Yarn-o-Cide is a full-stack Next.js storefront and admin dashboard for a handmade crochet / yarn brand. The app includes product browsing, cart flow, custom order requests, subscriber/referral tracking, and admin analytics for products, orders, and revenue.

## Overview

This repository is a single Next.js application, not a multi-project monorepo. It contains:

- A customer storefront with product catalog, product detail pages, checkout flow, and custom order form
- An admin panel for dashboard analytics, inventory management, order tracking, and subscriber management
- A local SQLite database (`data.db`) seeded with sample catalog and order data
- API routes for storefront functionality and admin operations

## Tech stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- SQLite via `better-sqlite3`
- Prisma schema included for future database migration work
- Recharts for analytics dashboards

## Project structure

```text
.
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── data.db
├── deploy.sh
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── prisma/
│   └── schema.prisma
├── public/
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   ├── window.svg
│   ├── images/
│   │   ├── brand/
│   │   └── products/
│   └── uploads/
│       └── products/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── checkout/
│   │   ├── customs/
│   │   ├── health/
│   │   ├── shop/
│   │   ├── yarn-guide/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── admin/
│   │   ├── customs/
│   │   ├── home/
│   │   ├── ui/
│   │   └── ProductDetailClient.tsx
│   ├── data/
│   │   └── index.ts
│   ├── hooks/
│   │   └── use-store.ts
│   ├── lib/
│   │   ├── db.ts
│   │   └── utils.ts
│   ├── stores/
│   │   ├── cart-store.ts
│   │   └── custom-order-store.ts
│   ├── types/
│   │   └── index.ts
│   └── ...
├── tsconfig.json
├── vercel.json
└── .gitignore
```

## Key application areas

### Storefront
- Home page and shop catalog: `src/app/page.tsx`, `src/app/shop/page.tsx`
- Product detail pages: `src/app/shop/[slug]/page.tsx`
- Cart and checkout flow: `src/components/ui/CartDrawer.tsx`, `src/app/checkout/page.tsx`
- Custom order form: `src/app/customs/page.tsx`, `src/components/customs/`

### Admin dashboard
- Dashboard overview: `src/app/admin/page.tsx`
- Inventory management: `src/app/admin/inventory/page.tsx`
- Orders management: `src/app/admin/orders/page.tsx`
- Custom orders management: `src/app/admin/customs/page.tsx`
- Subscribers management: `src/app/admin/subscribers/page.tsx`

### API layer
- Product APIs: `src/app/api/products/**`
- Order APIs: `src/app/api/orders/**`
- Custom order APIs: `src/app/api/custom-orders/**`
- Upload API: `src/app/api/upload/**`
- Newsletter API: `src/app/api/newsletter/**`
- Admin stats: `src/app/api/admin/stats/route.ts`
- Health route: `src/app/api/health/route.ts`

### Data layer
- SQLite database bootstrap and CRUD helpers: `src/lib/db.ts`
- Product and app data definitions: `src/data/index.ts`
- Prisma schema for relational modeling: `prisma/schema.prisma`

## Getting started

### 1) Install dependencies

```bash
npm install
```

### 2) Run the app locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Useful scripts

```bash
npm run dev      # start Next.js development server
npm run build    # production build
npm run start    # run production server
npm run lint     # run ESLint checks
```

## Database

The app uses SQLite via `better-sqlite3` and stores data in the repository root file:

```text
data.db
```

A seeded dataset is created automatically when the database is first initialized. The database logic lives in:

- `src/lib/db.ts`
- `src/data/index.ts`

## Notes

- The repo includes a `prisma/schema.prisma`, but the current app is primarily configured around SQLite and the app-level database helpers.
- Static assets and product imagery are stored under `public/images` and `public/uploads`.
- The project is structured as a single application with customer-facing routes and an admin area under `src/app`.

## License

This repository does not currently include a license file in the root. If you plan to publish or distribute the project, add an appropriate license before release.
