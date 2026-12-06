# Lab 30 – Insert & Update Records Using Prisma ORM with Automated Testing

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [prisma-forms-testing/](prisma-forms-testing)

## Practicals Included

| # | Type | Practical | File / Route |
| --- | --- | --- | --- |
| 1 | A | User Registration form inserting into `User` via Prisma ORM | [/register](prisma-forms-testing/app/register/page.tsx) |
| 2 | B | Add Task form (`TaskID`, `TaskTitle`, `TaskDescription`, `IsCompleted`, `UserID`) inserting into `Task` via Prisma ORM | [/tasks/add](prisma-forms-testing/app/tasks/add/page.tsx) |
| 3 | A | Change Password form updating `User.Password` via Prisma ORM | [/change-password](prisma-forms-testing/app/change-password/page.tsx) |
| 4 | B | Edit Task form updating `Task` via Prisma ORM | [/tasks/edit](prisma-forms-testing/app/tasks/edit/page.tsx) |
| 5 | A | Unit testing Next.js app with **Vitest** | [forms.vitest.test.tsx](prisma-forms-testing/__tests__/vitest/forms.vitest.test.tsx), [vitest.config.ts](prisma-forms-testing/vitest.config.ts) |
| 6 | A | Component & validation testing with **Jest** | [validation.jest.test.js](prisma-forms-testing/__tests__/jest/validation.jest.test.js), [jest.config.mjs](prisma-forms-testing/jest.config.mjs) |
| 7 | A | Basic E2E navigation testing with **Playwright** | [app.spec.ts](prisma-forms-testing/e2e/app.spec.ts) |
| 8 | B | Fill form to add user & generate HTML report with **Playwright** | [add-user.spec.ts](prisma-forms-testing/e2e/add-user.spec.ts), [playwright.config.ts](prisma-forms-testing/playwright.config.ts) |

## Setup, Run & Test
```bash
cd prisma-forms-testing
npm install
npx prisma generate
npm run build
npm run lint
npm run test:vitest
npm run test:jest
npm run test:e2e          # runs Playwright E2E and generates playwright-report/index.html
npm run test:e2e:report   # opens the Playwright HTML report
```

> **Note:** Configure `DATABASE_URL` in `prisma-forms-testing/.env` for live MySQL operations. Playwright uses `USE_MOCK_DB=true` in [playwright.config.ts](prisma-forms-testing/playwright.config.ts) so E2E tests execute reliably without an external MySQL daemon.
