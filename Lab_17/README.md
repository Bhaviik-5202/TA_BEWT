# Lab 17 – Creating NestJS API (MySQL CRUD & Auth)

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [mysql_crud/](mysql_crud)

## Practicals Included

| # | Type | Practical | Module / Files |
| --- | --- | --- | --- |
| 1 | A | Complete MySQL REST CRUD API for `students` (`StudentID`, `StudentName`, `StudentAge`, `StudentGender`, `StudentRollNo`, `StudentSemester`) | [student/](mysql_crud/src/student) |
| 2 | B | Authentication API with `register` and `login` (JWT + `bcrypt`) | [auth/](mysql_crud/src/auth), [users/](mysql_crud/src/users) |
| 3 | C | Forgot password & reset password feature API (`POST /auth/forgot-password`, `POST /auth/reset-password`) | [auth.controller.ts](mysql_crud/src/auth/auth.controller.ts), [auth.service.ts](mysql_crud/src/auth/auth.service.ts) |

## Endpoints

### Students (`/students`)
- `POST /students`, `GET /students`, `GET /students/:id`, `PUT /students/:id`, `DELETE /students/:id`

### Authentication (`/auth`)
- `POST /auth/register` (`{ name, email, password }`)
- `POST /auth/login` (`{ email, password }`)
- `POST /auth/forgot-password` (`{ email }`)
- `POST /auth/reset-password` (`{ token, newPassword }`)

## Setup, Run & Verify
1. Configure MySQL credentials and `JWT_SECRET` in `mysql_crud/src/.env` (see `mysql_crud/.env.example`) and ensure the `student_db` database exists in MySQL.
2. Run:
   ```bash
   cd mysql_crud
   npm install
   npm run build
   npx vitest run src/auth/auth.service.spec.ts
   npm run start:dev
   ```
