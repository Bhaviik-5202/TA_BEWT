# Lab 28 – Server Actions in Next.js

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [server-actions/](server-actions)

## Practicals Included

| # | Type | Practical | Implementation |
| --- | --- | --- | --- |
| 1 & 2 | A | Demonstrate inline Server Action (`"use server"`) and print submitted form data on the server | [app/page.tsx](server-actions/app/page.tsx) |
| 3 | B | Define Server Actions in a separate file and call them from components | [app/actions/formActions.ts](server-actions/app/actions/formActions.ts) |
| 4 | C | Validate form data on the server using `validateStudentFormAction` and `useActionState` | [app/actions/formActions.ts](server-actions/app/actions/formActions.ts), [ValidatedForm.tsx](server-actions/app/components/ValidatedForm.tsx) |

## Run & Verify
```bash
cd server-actions
npm install
npm run build
npm run lint
npm run dev
```
Open `http://localhost:3000`.
