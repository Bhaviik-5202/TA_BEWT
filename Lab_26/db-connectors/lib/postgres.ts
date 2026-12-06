import { Pool } from "pg";

let pgPool: Pool | null = null;

export function getPostgresPool(): Pool {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString:
        process.env.POSTGRES_URL ??
        "postgresql://postgres:postgres@127.0.0.1:5432/bewt_db",
    });
  }
  return pgPool;
}

export async function fetchPostgresRecords() {
  const result = await getPostgresPool().query(
    "SELECT id, name, branch, semester FROM students ORDER BY id ASC"
  );
  return result.rows;
}
