# Yarnocide Admin Mobile

Android-ready Expo React Native application for the Yarn-o-Cide admin section.

## Features

- Dashboard stats
- Inventory list + create/update/delete
- Product image upload to existing `/api/upload`
- Orders status + tracking management
- Custom orders status + quote + ETA management
- Subscribers list + CSV export/share

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure API base URL:

```bash
cp .env.example .env
```

Set `EXPO_PUBLIC_API_BASE_URL`:

- Android emulator: `http://10.0.2.2:3000`
- Physical Android device on same Wi-Fi: `http://YOUR_COMPUTER_LAN_IP:3000`

3. Start app:

```bash
npm run start
```

4. Run on Android:

```bash
npm run android
```
