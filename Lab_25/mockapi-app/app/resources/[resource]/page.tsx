import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllFromMockApi } from "@/lib/mockapi";

export default async function ResourceListPage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  const result = await getAllFromMockApi(resource);

  if (!result.data) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold capitalize">{resource} – getALL</h1>
          <p className="text-xs text-slate-500">
            Source: <code>{result.source}</code> ({result.endpoint})
          </p>
        </div>
        <Link href="/" className="text-sm text-blue-600 underline">
          ← All 10 APIs
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {result.data.map((item) => {
          const itemId = String(item.id ?? "");
          return (
            <div key={itemId} className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
              <pre className="text-xs bg-slate-50 p-3 rounded border overflow-x-auto">
                {JSON.stringify(item, null, 2)}
              </pre>
              <Link
                href={`/resources/${resource}/${itemId}`}
                className="inline-block rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              >
                View Details (getByID #{itemId})
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
