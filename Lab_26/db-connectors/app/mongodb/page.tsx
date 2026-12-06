import { fetchMongoRecords } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export default async function MongoDbPage() {
  let docs: Record<string, unknown>[] = [];
  let errorMsg = "";

  try {
    docs = await fetchMongoRecords();
  } catch (err) {
    errorMsg = (err as Error).message;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">MongoDB Data Fetch</h1>
      {errorMsg ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          MongoDB connection failed ({errorMsg}). Ensure MongoDB is running at{" "}
          <code>MONGODB_URI</code>.
        </div>
      ) : (
        <pre className="rounded-xl bg-slate-900 p-4 text-xs text-slate-100 overflow-x-auto">
          {JSON.stringify(docs, null, 2)}
        </pre>
      )}
    </div>
  );
}
