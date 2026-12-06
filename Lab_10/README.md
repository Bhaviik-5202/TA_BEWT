# Lab 10 – Setup MongoDB and Middleware in ExpressJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

## Practicals Included

| # | Type | Practical | File / Steps |
| --- | --- | --- | --- |
| 1 | A | Application-level middleware (logs method, URL, and request time via `app.use()`) | [P1.js](P1.js) |
| 2 | A | Static middleware serving files from `public/` (`about.html`, `style.css`) | [P2.js](P2.js), [public/](public) |
| 3 | A | Install MongoDB Community Server, MongoDB Compass, and `mongoose` | Guide below |
| 4 | A | Set up database and sample documents in MongoDB | Guide below |

## Setup & Run Express Middleware

```bash
npm install
npm run p1    # http://localhost:3000/
npm run p2    # http://localhost:3000/about.html
```

## MongoDB & MongoDB Compass Setup (Practicals 3 & 4)

1. Install **MongoDB Community Server** and **MongoDB Compass**, then connect Compass to `mongodb://127.0.0.1:27017`.
2. Install Mongoose in any Node project with `npm install mongoose`.
3. Create database `collegeDB` and collection `students`, then insert sample documents:
```json
{
  "name": "Amit",
  "age": 20,
  "branch": "CSE",
  "semester": 4
}
```
