# Lab 23 – Intercepting Routes and Route Handlers

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [intercepting-route-handlers/](intercepting-route-handlers)

## Practicals Included

| # | Type | Practical | Implementation |
| --- | --- | --- | --- |
| 1 | A | Intercepting routes (`@modal/(.)photos/[id]` modal on soft navigation vs full `/photos/[id]` on reload) | [app/@modal/(.)photos/[id]/page.tsx](intercepting-route-handlers/app/@modal/(.)photos/[id]/page.tsx), [app/photos/[id]/page.tsx](intercepting-route-handlers/app/photos/[id]/page.tsx) |
| 2 | A | Route Handler demo (`GET`, `POST`) | [app/api/hello/route.ts](intercepting-route-handlers/app/api/hello/route.ts) |
| 3 | B | Array CRUD REST API via Route Handlers (`GET`, `POST`, `PUT`, `DELETE`) | [app/api/students/route.ts](intercepting-route-handlers/app/api/students/route.ts), [app/api/students/[id]/route.ts](intercepting-route-handlers/app/api/students/[id]/route.ts), [lib/studentsStore.ts](intercepting-route-handlers/lib/studentsStore.ts) |

## Run & Verify
```bash
cd intercepting-route-handlers
npm install
npm run build
npm run lint
npm run dev
```
Open `http://localhost:3000`.
