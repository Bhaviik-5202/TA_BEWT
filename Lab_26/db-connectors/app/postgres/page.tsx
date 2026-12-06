import { fetchPostgresRecords } from "@/lib/postgres";

export const dynamic = "force-dynamic";

export default async function PostgresPage() {
  let rows: Record<string, unknown>[] = [];
  let errorMsg = "";

  try {
    rows = await fetchPostgresRecords();
  } catch (err) {
    errorMsg = (err as Error).message;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">PostgreSQL Data Fetch</h1>
      {errorMsg ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          PostgreSQL connection failed ({errorMsg}). Configure <code>POSTGRES_URL</code> in{" "}
          <code>.env</code> and run <code>postgres-schema.sql</code>.
        </div>
      ) : (
        <pre className="rounded-xl bg-slate-900 p-4 text-xs text-slate-100 overflow-x-auto">
          {JSON.stringify(rows, null, 2)}
        </pre>
      )}
    </div>
  );
}
