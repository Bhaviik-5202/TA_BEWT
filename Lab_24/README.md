# Lab 24 – Middleware and Configuring Next.js Application

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [middleware-config/](middleware-config)

## Practicals Included

| # | Type | Practical | Implementation |
| --- | --- | --- | --- |
| 1 | A | Add `pageNo=0` when `/items` request lacks query parameters | [middleware.ts](middleware-config/middleware.ts) |
| 2 | B | Check token on `/dashboard`; redirect to `/login` if missing | [middleware.ts](middleware-config/middleware.ts), [app/login/page.tsx](middleware-config/app/login/page.tsx) |
| 3 | C | Issue a new refreshed token (`auth_token` cookie + `x-new-token` header) when received token is expired | [middleware.ts](middleware-config/middleware.ts), [app/dashboard/page.tsx](middleware-config/app/dashboard/page.tsx) |
| 4 | A | Explore Next.js configurations (`poweredByHeader`, `trailingSlash`, `images`, `headers`, `redirects`, `turbopack`) | [next.config.ts](middleware-config/next.config.ts), [NextJS_Configuration_Notes.md](NextJS_Configuration_Notes.md) |

## Run & Verify
```bash
cd middleware-config
npm install
npm run build
npm run lint
npm run dev
```
Open `http://localhost:3000` and test `/items`, `/dashboard`, and `/dashboard?token=expired`.
