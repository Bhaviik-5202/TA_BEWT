import Link from "next/link";
import { notFound } from "next/navigation";
import { getByIdFromMockApi } from "@/lib/mockapi";

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;
  const result = await getByIdFromMockApi(resource, id);

  if (!result.data) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold capitalize">
            {resource} #{id} – getByID
          </h1>
          <p className="text-xs text-slate-500">
            Source: <code>{result.source}</code> ({result.endpoint})
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <Link href={`/resources/${resource}`} className="text-blue-600 underline">
            ← Back to {resource} list
          </Link>
          <Link href="/" className="text-slate-600 underline">
            Home
          </Link>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <pre className="rounded bg-slate-900 p-4 text-sm text-slate-100 overflow-x-auto">
          {JSON.stringify(result.data, null, 2)}
        </pre>
      </div>
    </div>
  );
}
