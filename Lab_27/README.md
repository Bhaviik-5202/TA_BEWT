# Lab 27 – Connect with Database Using Prisma ORM

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [prisma-mysql/](prisma-mysql)

## Practicals Included

| # | Type | Practical | Reference |
| --- | --- | --- | --- |
| 1 | A | Install and initialize Prisma ORM | [schema.prisma](prisma-mysql/prisma/schema.prisma), [lib/prisma.ts](prisma-mysql/lib/prisma.ts) |
| 2 | A | Explore Prisma methods (`findMany`, `findUnique`, `findFirst`, `create`, `update`, `delete`, `upsert`, `count`) | [Prisma_Methods_Notes.md](Prisma_Methods_Notes.md) |
| 3 | A | Perform `getAll`, `getByID`, `search`, and `getTasksByUserID` using Prisma ORM on MySQL `User` & `Task` tables | [lib/taskService.ts](prisma-mysql/lib/taskService.ts), [app/page.tsx](prisma-mysql/app/page.tsx), [app/api/users/](prisma-mysql/app/api/users/route.ts), [app/api/tasks/](prisma-mysql/app/api/tasks/route.ts) |

## Setup & Run
1. Update `DATABASE_URL` in `prisma-mysql/.env` (see `prisma-mysql/.env.example`).
2. Run:
   ```bash
   cd prisma-mysql
   npm install
   npx prisma generate
   npx prisma db push
   npx next build --webpack
   npm run lint
   npm run dev
   ```
