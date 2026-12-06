import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-slate-100">
      <aside className="w-64 bg-slate-900 text-slate-100 p-6 flex flex-col justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Admin Route Group
          </p>
          <h2 className="text-xl font-bold mt-1 mb-6">Admin Console</h2>
          <nav className="flex flex-col gap-2 text-sm">
            <Link className="rounded px-3 py-2 hover:bg-slate-800" href="/dashboard">
              Dashboard
            </Link>
            <Link className="rounded px-3 py-2 hover:bg-slate-800" href="/users">
              Manage Users
            </Link>
            <Link className="rounded px-3 py-2 text-slate-400 hover:bg-slate-800" href="/">
              Back to Home
            </Link>
          </nav>
        </div>
        <small className="text-slate-400">Sidebar Layout ((admin))</small>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
