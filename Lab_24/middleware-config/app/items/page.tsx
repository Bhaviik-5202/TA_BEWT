import Link from "next/link";

export default async function ItemsPage({
  searchParams,
}: {
  searchParams: Promise<{ pageNo?: string }>;
}) {
  const params = await searchParams;
  const pageNo = params.pageNo ?? "not-set";

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-3">
        <h1 className="text-2xl font-bold">Items Page</h1>
        <p className="text-slate-700">
          Current <code>pageNo</code> query parameter: <strong>{pageNo}</strong>
        </p>
        <Link href="/" className="text-sm text-blue-600 underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
