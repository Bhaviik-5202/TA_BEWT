# Lab 16 – Resources in NestJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [resources/](resources)

## Practicals Included

| # | Type | Practical | Module / Files | Base Route |
| --- | --- | --- | --- | --- |
| 1 & 2 | A | Student resource & static-array CRUD API | [student/](resources/src/student) | `/student` |
| 3 | C | Static-array CRUD APIs for **3 different arrays** (`students`, `faculties`, `products`) | [student/](resources/src/student), [faculty/](resources/src/faculty), [product/](resources/src/product) | `/student`, `/faculty`, `/product` |

## Run & Verify
```bash
cd resources
npm install
npm run build
npm test          # unit tests
npm run test:e2e  # e2e tests covering all 3 resources
```
