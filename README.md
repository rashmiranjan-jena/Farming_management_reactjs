# Farming Management Frontend

This is a Vite + React 18 + Tailwind CSS frontend scaffold for a dynamic multi-farm management dashboard.

Quick start:

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Project structure follows clean architecture principles with feature slices and reusable UI components.

Mock mode (frontend-only)
- This project can run entirely without a backend by using mock static data.
- `src/utils/config.js` contains `USE_MOCK = true` and sample users.

Sample credentials (mock):
- Admin: `admin@example.com` / `admin123` (roles: `admin`)
- Viewer: `viewer@example.com` / `viewer123` (roles: `viewer`)

To switch to a real backend later, set `USE_MOCK = false` and update `src/api/axios.js` baseURL or use a vite proxy.
