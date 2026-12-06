import Link from "next/link";
import { PHOTOS } from "@/lib/photos";

export default async function InterceptedPhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const photo = PHOTOS.find((p) => p.id === id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
            Intercepted Modal View (.)photos/[id]
          </span>
          <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            Close ✕
          </Link>
        </div>

        {photo ? (
          <>
            <div className={`h-36 rounded-xl ${photo.color} flex items-center justify-center text-white text-xl font-bold`}>
              Photo #{photo.id}
            </div>
            <h2 className="text-xl font-bold">{photo.title}</h2>
            <p className="text-slate-600">{photo.description}</p>
          </>
        ) : (
          <p className="text-red-600">Photo #{id} not found.</p>
        )}

        <p className="text-xs text-slate-500">
          Refresh the page to load the full standalone route at <code>/photos/{id}</code>.
        </p>
      </div>
    </div>
  );
}
