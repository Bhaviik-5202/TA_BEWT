import { cookies, headers } from "next/headers";
import Link from "next/link";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const currentCookie = cookieStore.get("auth_token")?.value;
  const refreshedToken = headerStore.get("x-new-token");

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-3">
        <h1 className="text-2xl font-bold text-emerald-700">Protected Dashboard</h1>
        <p className="text-slate-700">Access granted by Next.js middleware.</p>
        {refreshedToken && (
          <p className="rounded bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
            Expired token detected — middleware issued a new token:{" "}
            <code>{refreshedToken}</code>
          </p>
        )}
        <p className="text-sm text-slate-600">
          Active cookie token: <code>{currentCookie ?? "(passed via query/header)"}</code>
        </p>
        <div className="flex gap-4 text-sm pt-2">
          <Link className="text-blue-600 underline" href="/login">
            Manage Token
          </Link>
          <Link className="text-slate-600 underline" href="/">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
