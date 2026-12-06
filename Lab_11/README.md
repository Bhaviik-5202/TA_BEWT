# Lab 11 – Create CRUD API Using Express, MongoDB and Node.js

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

## Prerequisites
1. Ensure local **MongoDB** is running on `mongodb://127.0.0.1:27017`.
2. Install dependencies:
   ```bash
   npm install
   ```

## Practicals Included

| # | Type | Practical | Server File | Model | Database | Base Route |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A | Faculty RESTful CRUD API | [Server1.js](Server1.js) | [Faculty.js](models/Faculty.js) | `FacultyDB` | `/faculty` |
| 2 | B | Student RESTful CRUD API | [Server2.js](Server2.js) | [Student.js](models/Student.js) | `StudentDB` | `/student` |
| 3 | C | Product RESTful CRUD API | [Server3.js](Server3.js) | [Product.js](models/Product.js) | `ProductDB` | `/product` |

## 1. Faculty CRUD API (`node Server1.js`)
- `POST /faculty` – Add faculty
- `GET /faculty` – Fetch all faculties
- `GET /faculty/:id` – Fetch faculty by `_id`
- `PUT /faculty/:id` – Update faculty by `_id`
- `DELETE /faculty/:id` – Delete faculty by `_id`

Sample JSON:
```json
{
  "facultyId": 101,
  "name": "Ramesh Patel",
  "email": "ramesh@example.com",
  "department": "CSE",
  "subject": "Backend Web Technology",
  "salary": 75000
}
```

## 2. Student CRUD API (`node Server2.js`)
- `POST /student`, `GET /student`, `GET /student/:id`, `PUT /student/:id`, `DELETE /student/:id`

Sample JSON:
```json
{
  "studentId": 201,
  "name": "Amit Shah",
  "email": "amit@example.com",
  "semester": 4,
  "branch": "CSE"
}
```

## 3. Product CRUD API (`node Server3.js`)
- `POST /product`, `GET /product`, `GET /product/:id`, `PUT /product/:id`, `DELETE /product/:id`

Sample JSON:
```json
{
  "productId": 501,
  "productName": "Mechanical Keyboard",
  "price": 2499,
  "quantity": 15,
  "category": "Accessories"
}
```

All three servers listen on `http://localhost:3000` (run one at a time).
