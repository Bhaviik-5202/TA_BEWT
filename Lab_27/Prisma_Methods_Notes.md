# Exploring Prisma ORM Methods

| Method | Purpose | Example |
| --- | --- | --- |
| `findMany()` | Fetch multiple records with filtering (`where`), sorting (`orderBy`), and relations (`include`). | `prisma.task.findMany({ where: { UserID: 1 } })` |
| `findUnique()` | Fetch a single record by `@id` or `@unique` field. | `prisma.user.findUnique({ where: { UserID: 1 } })` |
| `findFirst()` | Fetch the first record matching arbitrary non-unique criteria. | `prisma.task.findFirst({ where: { IsCompleted: false } })` |
| `create()` | Insert a new record into the database. | `prisma.user.create({ data: { UserName: "neha", Password: "..." } })` |
| `update()` | Update an existing unique record. | `prisma.task.update({ where: { TaskID: 1 }, data: { IsCompleted: true } })` |
| `delete()` | Delete a record by unique identifier. | `prisma.task.delete({ where: { TaskID: 1 } })` |
| `upsert()` | Update a record if it exists, or create it if missing. | `prisma.user.upsert({ where: { UserName }, update: {}, create: {...} })` |
| `count()` | Count records matching a filter. | `prisma.task.count({ where: { IsCompleted: true } })` |
