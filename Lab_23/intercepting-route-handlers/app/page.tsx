import Link from "next/link";
import { PHOTOS } from "@/lib/photos";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <header>
        <h1 className="text-3xl font-bold">
          Lab 23 – Intercepting Routes &amp; Route Handlers
        </h1>
        <p className="mt-2 text-slate-600">
          Click a card below to open the intercepted modal via <code>@modal/(.)photos/[id]</code>.
          Refreshing that URL opens the full page <code>/photos/[id]</code>.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-3">
        {PHOTOS.map((photo) => (
          <Link
            key={photo.id}
            href={`/photos/${photo.id}`}
            className="block rounded-xl border bg-white p-4 shadow-sm hover:shadow-md transition"
          >
            <div className={`h-28 rounded-lg ${photo.color} flex items-center justify-center text-white font-bold mb-3`}>
              Photo #{photo.id}
            </div>
            <h2 className="font-semibold text-lg">{photo.title}</h2>
            <p className="text-sm text-slate-600 mt-1">{photo.description}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h2 className="text-xl font-semibold">Route Handler Endpoints</h2>
        <ul className="list-disc pl-6 text-sm text-slate-700 space-y-1">
          <li><code>GET / POST /api/hello</code> – Basic Route Handler demo</li>
          <li><code>GET / POST /api/students</code> – Array list &amp; create</li>
          <li><code>GET / PUT / DELETE /api/students/[id]</code> – Array item CRUD</li>
        </ul>
      </section>
    </main>
  );
}
