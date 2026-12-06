# Lab 22 – Route Groups and Dynamic Routes in Next.js

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [route-groups-dynamic/](route-groups-dynamic)

## Practicals Included

| # | Type | Practical | Routes / Files |
| --- | --- | --- | --- |
| 1 | A, C | Route Groups `(auth)`, `(admin)`, and `(client)` with distinct layouts | [app/(auth)](route-groups-dynamic/app/(auth)/layout.tsx) (`/login`, `/register`), [app/(admin)](route-groups-dynamic/app/(admin)/layout.tsx) (`/dashboard`, `/users`), [app/(client)](route-groups-dynamic/app/(client)/layout.tsx) (`/portal`, `/profile`) |
| 2 | A | Dynamic route printing `id` parameter | `/item/[id]` → [app/item/[id]/page.tsx](route-groups-dynamic/app/item/[id]/page.tsx) |
| 2 | A | Dynamic route printing prime numbers between `start` and `end` | `/prime/[start]/[end]` → [app/prime/[start]/[end]/page.tsx](route-groups-dynamic/app/prime/[start]/[end]/page.tsx) |
| 2 | C | Dynamic route printing start/end record indices for `pageNo` (10 records/page) | `/records/[pageNo]` → [app/records/[pageNo]/page.tsx](route-groups-dynamic/app/records/[pageNo]/page.tsx) |

## Run & Verify
```bash
cd route-groups-dynamic
npm install
npm run build
npm run lint
npm run dev
```
Open `http://localhost:3000`.
