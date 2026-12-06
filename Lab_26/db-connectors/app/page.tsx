import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h1 className="text-2xl font-bold">
          Lab 26 – Connect with MySQL, PostgreSQL, and MongoDB from Next.js
        </h1>
        <p className="text-slate-600 text-sm">
          Includes raw driver integration (`mysql2`, `pg`, `mongodb`) plus MySQL{" "}
          <code>getAll</code>, <code>getByID</code>, <code>search</code>, and{" "}
          <code>getTasksByUserID</code> operations for <code>User</code> &amp; <code>Task</code> tables.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/mysql" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-blue-700">MySQL (User &amp; Task)</h2>
          <p className="text-sm text-slate-600 mt-1">
            getAll, getByID, search, and getTasksByUserID via <code>mysql2</code>.
          </p>
        </Link>

        <Link href="/postgres" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-indigo-700">PostgreSQL</h2>
          <p className="text-sm text-slate-600 mt-1">
            Fetch records from PostgreSQL via <code>pg</code>.
          </p>
        </Link>

        <Link href="/mongodb" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-emerald-700">MongoDB</h2>
          <p className="text-sm text-slate-600 mt-1">
            Fetch documents from MongoDB via <code>mongodb</code> driver.
          </p>
        </Link>
      </div>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h2 className="font-semibold text-lg">API Endpoints</h2>
        <ul className="list-disc pl-6 text-sm text-slate-700 space-y-1">
          <li><code>GET /api/mysql/users</code> &amp; <code>?search=aarav</code></li>
          <li><code>GET /api/mysql/users/[id]</code></li>
          <li><code>GET /api/mysql/users/[id]/tasks</code> (<code>getTasksByUserID</code>)</li>
          <li><code>GET /api/mysql/tasks</code> &amp; <code>?search=mysql</code></li>
          <li><code>GET /api/mysql/tasks/[id]</code></li>
          <li><code>GET /api/postgres</code></li>
          <li><code>GET /api/mongodb</code></li>
        </ul>
      </section>
    </div>
  );
}
