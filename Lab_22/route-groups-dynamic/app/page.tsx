import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-slate-900">
          Lab 22 – Route Groups &amp; Dynamic Routes in Next.js
        </h1>
        <p className="mt-2 text-slate-600">
          Explore route groups with independent layouts and dynamic route parameters.
        </p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">1. Route Groups (Different Layouts)</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold text-indigo-700">(auth) Group</h3>
            <p className="text-sm text-slate-600 mb-3">Centered card layout</p>
            <div className="flex flex-col gap-1 text-sm">
              <Link className="text-blue-600 underline" href="/login">/login</Link>
              <Link className="text-blue-600 underline" href="/register">/register</Link>
            </div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold text-slate-900">(admin) Group</h3>
            <p className="text-sm text-slate-600 mb-3">Dark sidebar layout</p>
            <div className="flex flex-col gap-1 text-sm">
              <Link className="text-blue-600 underline" href="/dashboard">/dashboard</Link>
              <Link className="text-blue-600 underline" href="/users">/users</Link>
            </div>
          </div>
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold text-emerald-700">(client) Group</h3>
            <p className="text-sm text-slate-600 mb-3">Top navbar portal layout</p>
            <div className="flex flex-col gap-1 text-sm">
              <Link className="text-blue-600 underline" href="/portal">/portal</Link>
              <Link className="text-blue-600 underline" href="/profile">/profile</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-xl font-semibold">2. Dynamic Routes</h2>
        <ul className="list-disc pl-6 space-y-2 text-blue-700">
          <li>
            <Link className="underline" href="/item/101">
              /item/101 — Print route parameter <code>id</code>
            </Link>
          </li>
          <li>
            <Link className="underline" href="/prime/10/50">
              /prime/10/50 — Prime numbers between <code>start</code> and <code>end</code>
            </Link>
          </li>
          <li>
            <Link className="underline" href="/records/2">
              /records/2 — Start &amp; end index for <code>pageNo</code> (10 records per page)
            </Link>
          </li>
        </ul>
      </section>
    </main>
  );
}
