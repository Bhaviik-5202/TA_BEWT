# Lab 25 – Fetching Data from MockAPI

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [mockapi-app/](mockapi-app)

## Practicals Included

| # | Type | Practical | Implementation |
| --- | --- | --- | --- |
| 1 & 2 | A | Consume `getALL` and `getByID` APIs and display data on the page | [app/page.tsx](mockapi-app/app/page.tsx), [lib/mockapi.ts](mockapi-app/lib/mockapi.ts) |
| 3 | B | Display `getALL` and `getByID` on separate pages with `<Link>` navigation | [/resources/[resource]](mockapi-app/app/resources/[resource]/page.tsx), [/resources/[resource]/[id]](mockapi-app/app/resources/[resource]/[id]/page.tsx) |
| 4 & 5 | B, C | Consume `getALL` and `getByID` across **10 different APIs** (`users`, `students`, `faculties`, `courses`, `books`, `products`, `orders`, `tasks`, `events`, `departments`) | [lib/mockData.ts](mockapi-app/lib/mockData.ts), [app/api/mock/[resource]](mockapi-app/app/api/mock/[resource]/route.ts) |

## Configuration
- Copy `mockapi-app/.env.example` to `mockapi-app/.env` and set `MOCKAPI_BASE_URL` to your MockAPI.io project URL to fetch live remote data.
- If `MOCKAPI_BASE_URL` is left blank, the app uses the built-in `/api/mock/[resource]` fallback endpoints.

## Run & Verify
```bash
cd mockapi-app
npm install
npm run build
npm run lint
npm run dev
```
Open `http://localhost:3000`.
