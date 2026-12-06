# Lab 15 – Providers in NestJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [providers/](providers)

## Practicals Included

| # | Type | Practical | File |
| --- | --- | --- | --- |
| 1 | A | `StudentService` with `findAll`, `findOne`, `insert`, `update`, and `delete` returning `"Hello world ..."` | [student.service.ts](providers/src/student/student.service.ts) |
| 2 | A | Inject `StudentService` into `StudentController` (`/students`) | [student.controller.ts](providers/src/student/student.controller.ts) |
| 3 | A | Organize controller and provider inside `StudentModule` | [student.module.ts](providers/src/student/student.module.ts) |

## Endpoints (`http://localhost:3000/students`)
- `GET /students`
- `GET /students/:id`
- `POST /students`
- `PATCH /students/:id`
- `DELETE /students/:id`

## Run & Verify
```bash
cd providers
npm install
npm run build
npm run start:dev
npm test
```
