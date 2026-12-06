# Lab 09 – Route Handlers, Route Parameters and Query Parameters in ExpressJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

## Practicals Included

| # | Type | Practical | File | Example Endpoints |
| --- | --- | --- | --- | --- |
| 1 | A | Different HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `app.route()`) | [P1.js](P1.js) | `GET /users`, `POST /users`, `PUT /users/:id`, `PATCH /users/:id`, `DELETE /users/:id` |
| 2 | A | Single route parameters | [P2.js](P2.js) | `GET /student/101`, `GET /greet/Arjun` |
| 3 | A | Multiple route parameters | [P3.js](P3.js) | `GET /users/10/orders/99`, `GET /department/cse/semester/4` |
| 4 | A | Query parameters | [P4.js](P4.js) | `GET /search?keyword=node&category=api`, `GET /greet?name=Riya&city=Rajkot` |
| 5 | B | Odd numbers till limit via route parameter | [P5.js](P5.js) | `GET /odd/10` |
| 6 | B | Odd numbers between `start` and `end` route parameters | [P6.js](P6.js) | `GET /odd/5/12` |
| 7 | C | Pagination using query parameters | [P7.js](P7.js) | `GET /items?page=2&limit=5` |
| 8 | C | Product filtering using route & query parameters | [P8.js](P8.js) | `GET /products/electronics?minPrice=500&maxPrice=2500&inStock=true&sort=desc` |

## Setup, Run & Verify
```bash
npm install
npm run p1    # runs P1.js on http://localhost:3000 (p1..p8 available)
npm test      # runs verify.test.js across all 8 practicals
```
