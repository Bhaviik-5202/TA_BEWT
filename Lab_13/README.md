# Lab 13 – Controllers in NestJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

## Practicals Included

| # | Type | Practical | Project Folder | Controller File |
| --- | --- | --- | --- | --- |
| 1 & 2 | A | Student controller with `helloWorld`, `findAll`, `findOne`, `insert`, `update`, and `delete` | [student/](student) | [student.controller.ts](student/src/student/student.controller.ts) |
| 3 | C | Three separate NestJS controller apps (`student`, `faculty`, `product`) with all HTTP methods | [student/](student), [faculty/](faculty), [product/](product) | [faculty.controller.ts](faculty/src/faculty/faculty.controller.ts), [product.controller.ts](product/src/product/product.controller.ts) |

## Routes Implemented (in each app on port `3000`)
Replace `<resource>` with `student`, `faculty`, or `product`:
- `GET /<resource>/helloWorld` → `"hello world"`
- `GET /<resource>` → list all
- `GET /<resource>/:id` → find by ID
- `POST /<resource>` → insert
- `PUT /<resource>/:id` → update by ID
- `DELETE /<resource>/:id` → delete by ID

## Run & Verify
```bash
cd student   # or faculty / product
npm install
npm run build
npm run start:dev
npm test
```
