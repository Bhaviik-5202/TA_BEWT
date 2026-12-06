# Lab 26 – Connect with Database from Next.js

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [db-connectors/](db-connectors)

## Practicals Included

| # | Type | Practical | Implementation |
| --- | --- | --- | --- |
| 1 | A | Fetch data from **MySQL** (`mysql2`) | [lib/mysql.ts](db-connectors/lib/mysql.ts), [/mysql](db-connectors/app/mysql/page.tsx) |
| 2 | A | Fetch data from **PostgreSQL** (`pg`) | [lib/postgres.ts](db-connectors/lib/postgres.ts), [/postgres](db-connectors/app/postgres/page.tsx), [/api/postgres](db-connectors/app/api/postgres/route.ts) |
| 3 | B | Fetch data from **MongoDB** (`mongodb`) | [lib/mongodb.ts](db-connectors/lib/mongodb.ts), [/mongodb](db-connectors/app/mongodb/page.tsx), [/api/mongodb](db-connectors/app/api/mongodb/route.ts) |
| 4 & 5 | B, C | Perform `getAll`, `getByID`, `search`, and `getTasksByUserID` on MySQL `User` (`UserID`, `UserName`, `Password`) and `Task` (`TaskID`, `TaskTitle`, `TaskDescription`, `IsCompleted`, `UserID`) tables | [app/api/mysql/users/](db-connectors/app/api/mysql/users/route.ts), [app/api/mysql/tasks/](db-connectors/app/api/mysql/tasks/route.ts), [schema.sql](db-connectors/schema.sql) |

## Setup & Run
1. Copy `db-connectors/.env.example` to `db-connectors/.env` and update MySQL, PostgreSQL, and MongoDB connection strings.
2. Execute [schema.sql](db-connectors/schema.sql) in MySQL and [postgres-schema.sql](db-connectors/postgres-schema.sql) in PostgreSQL.
3. Run:
   ```bash
   cd db-connectors
   npm install
   npx next build --webpack
   npm run lint
   npm run dev
   ```
