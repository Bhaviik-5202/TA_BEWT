import Link from "next/link";

const PAGE_SIZE = 10;

export default async function RecordsPage({
  params,
}: {
  params: Promise<{ pageNo: string }>;
}) {
  const { pageNo } = await params;
  const page = Number(pageNo);
  const valid = Number.isInteger(page) && page >= 1;

  const startIndex = valid ? (page - 1) * PAGE_SIZE : 0;
  const endIndex = valid ? page * PAGE_SIZE - 1 : 0;
  const startRecord = startIndex + 1;
  const endRecord = endIndex + 1;

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">Record Pagination (10 Records / Page)</h1>
        {!valid ? (
          <p className="text-red-600">Please enter a positive integer pageNo (e.g., /records/1).</p>
        ) : (
          <div className="space-y-2 text-slate-700">
            <p>
              Page Number: <strong>{page}</strong>
            </p>
            <p>
              0-Based Array Indices: <strong>{startIndex}</strong> to <strong>{endIndex}</strong>
            </p>
            <p>
              1-Based Record Numbers: <strong>{startRecord}</strong> to <strong>{endRecord}</strong>
            </p>
          </div>
        )}
        <div className="flex gap-4 pt-2 text-sm">
          {valid && page > 1 && (
            <Link href={`/records/${page - 1}`} className="text-blue-600 underline">
              Previous Page ({page - 1})
            </Link>
          )}
          {valid && (
            <Link href={`/records/${page + 1}`} className="text-blue-600 underline">
              Next Page ({page + 1})
            </Link>
          )}
          <Link href="/" className="text-slate-600 underline">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
