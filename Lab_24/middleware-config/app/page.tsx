import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Lab 24 – Middleware &amp; Next.js Configuration</h1>
      <p className="text-slate-600">
        Test the three middleware behaviors and explore <code>next.config.ts</code> settings.
      </p>

      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-3">
        <h2 className="text-lg font-semibold">Middleware Test Links</h2>
        <ul className="list-disc pl-6 space-y-2 text-blue-700">
          <li>
            <Link className="underline" href="/items">
              /items (without params) → Middleware redirects to /items?pageNo=0
            </Link>
          </li>
          <li>
            <Link className="underline" href="/dashboard">
              /dashboard (without token) → Middleware redirects to /login
            </Link>
          </li>
          <li>
            <Link className="underline" href="/dashboard?token=expired">
              /dashboard?token=expired → Middleware issues a new token cookie &amp; header
            </Link>
          </li>
          <li>
            <Link className="underline" href="/login">
              /login → Issue valid or expired demo token cookies
            </Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
