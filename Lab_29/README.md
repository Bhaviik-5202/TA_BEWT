# Lab 29 – Client Components and Prisma Delete Operation

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [client-components-prisma/](client-components-prisma)

## Practicals Included

| # | Type | Practical | Route / File |
| --- | --- | --- | --- |
| 1 | A | Client Component (`"use client"`) with interactive state | [/](client-components-prisma/app/page.tsx), [ClientCounter.tsx](client-components-prisma/app/components/ClientCounter.tsx) |
| 2 | A | Basic Calculator Client Component | [/calculator](client-components-prisma/app/calculator/page.tsx) |
| 3 | B | Basic Snake Game Client Component (15×15 grid + keyboard & button controls) | [/snake](client-components-prisma/app/snake/page.tsx) |
| 4 | A | Delete operation using Prisma ORM on `User` and `Task` tables | [/delete-records](client-components-prisma/app/delete-records/page.tsx), [actions.ts](client-components-prisma/app/delete-records/actions.ts) |

## Setup & Run
```bash
cd client-components-prisma
npm install
npx prisma generate
npx next build --webpack
npm run lint
npm run dev
```
Update `client-components-prisma/.env` with your MySQL `DATABASE_URL` to delete live database rows on `/delete-records`.
