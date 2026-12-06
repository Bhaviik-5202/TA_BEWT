import Link from "next/link";

export default async function ItemByIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold">Dynamic Route: ID Parameter</h1>
        <p className="text-lg">
          Received ID: <strong className="text-blue-600">{id}</strong>
        </p>
        <Link href="/" className="inline-block text-sm text-blue-600 underline">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
