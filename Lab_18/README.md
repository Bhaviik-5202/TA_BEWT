# Lab 18 – Perform Automated Testing in NestJS Using Jest

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [testing/](testing)

## Practical Covered
Automated unit and end-to-end testing in NestJS using **Jest** and **Supertest**.

### Test Files
- [app.controller.spec.ts](testing/src/app.controller.spec.ts) – Root controller unit test
- [student.service.spec.ts](testing/src/student/student.service.spec.ts) – `StudentService` unit tests (`findAll`, `findOne`, `create`, `update`, `remove`)
- [student.controller.spec.ts](testing/src/student/student.controller.spec.ts) – `StudentController` unit tests
- [app.e2e-spec.ts](testing/test/app.e2e-spec.ts) & [student.e2e-spec.ts](testing/test/student.e2e-spec.ts) – Full HTTP E2E tests via Supertest

## Run Tests
```bash
cd testing
npm install
npm test          # Jest unit tests
npm run test:e2e  # Jest E2E tests
npm run test:cov  # Coverage report
```
