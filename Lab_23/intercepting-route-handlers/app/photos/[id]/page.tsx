import Link from "next/link";
import { PHOTOS } from "@/lib/photos";

export default async function FullPhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = PHOTOS.find((p) => p.id === id);

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-2xl border bg-white p-8 shadow-sm space-y-4">
        <span className="inline-block rounded bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800">
          Full Page Route /photos/{id}
        </span>

        {photo ? (
          <>
            <div className={`h-48 rounded-xl ${photo.color} flex items-center justify-center text-white text-2xl font-bold`}>
              Photo #{photo.id}
            </div>
            <h1 className="text-2xl font-bold">{photo.title}</h1>
            <p className="text-slate-600">{photo.description}</p>
          </>
        ) : (
          <p className="text-red-600">Photo #{id} not found.</p>
        )}

        <Link href="/" className="inline-block text-sm text-blue-600 underline">
          ← Back to Gallery
        </Link>
      </div>
    </main>
  );
}
