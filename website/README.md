# Yarn-o-Cide Monorepo

This root now contains two clearly separated projects:

- `yarnocide-admin-web`: Next.js web storefront + admin panel
- `yarnocide-admin-mobile`: Expo React Native Android app for admin management

## Project Layout

- `src/` and related root files: web project
- `yarnocide-admin-mobile/`: mobile admin project

## Web (yarnocide-admin-web)

Start the web app:

```bash
npm run dev
```

Web app runs on `http://localhost:3000`.

## Mobile (yarnocide-admin-mobile)

Install mobile dependencies:

```bash
npm run install:mobile
```

Start Expo:

```bash
npm run dev:mobile
```

Run Android build:

```bash
npm run android:mobile
```

Configure mobile API base URL in `yarnocide-admin-mobile/.env` from `yarnocide-admin-mobile/.env.example`.

## Mobile Admin Features

- Dashboard analytics
- Inventory management (list/create/edit/delete)
- Product image upload
- Orders management (status + tracking)
- Custom orders management (status + quote + ETA)
- Subscribers management + CSV export
