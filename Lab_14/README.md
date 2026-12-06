# Lab 14 – Routing in NestJS

**Course:** 2501CS402 – Backend Web Technology (B. Tech. Semester – IV)

**Project Folder:** [routing/](routing) · **Controller:** [routing.controller.ts](routing/src/routing/routing.controller.ts)

## Practicals Included (Base Route: `/routing`)

| # | Type | Practical | Endpoint |
| --- | --- | --- | --- |
| 1 | A | `@All` decorator | `ALL /routing/all` |
| 2 | A | `@HttpCode(200)` decorator | `POST /routing/status` |
| 3 | A | `@Redirect` decorator | `GET /routing/redirect` |
| 4 | A | `@Header` decorator | `GET /routing/header` |
| 5 | A | Route Wildcards (`wildcard/*`) | `GET /routing/wildcard/anything` |
| 6 | A | Route parameter `id` | `GET /routing/student/:id` |
| 6 | B | Prime numbers between `start` and `end` | `GET /routing/prime/:start/:end` |
| 6 | C | Pagination (`pageNo`, 5 records per page) | `GET /routing/pagination/:pageNo` |

## Run & Verify
```bash
cd routing
npm install
npm run build
npm run start:dev
npm test
```
