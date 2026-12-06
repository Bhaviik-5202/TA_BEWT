import Link from "next/link";
import { MOCK_RESOURCES } from "@/lib/mockData";
import { getAllFromMockApi, getByIdFromMockApi } from "@/lib/mockapi";

export default async function HomePage() {
  const allStudents = await getAllFromMockApi("students");
  const studentOne = await getByIdFromMockApi("students", "1");

  return (
    <div className="space-y-8">
      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h1 className="text-2xl font-bold">
          Lab 25 – Consuming getALL &amp; getByID Across 10 APIs
        </h1>
        <p className="text-slate-600 text-sm">
          Uses <code>MOCKAPI_BASE_URL</code> from <code>.env</code> when configured, or built-in{" "}
          <code>/api/mock/*</code> endpoints locally.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
          <h2 className="font-semibold text-lg">Inline getALL Demo (Students)</h2>
          <pre className="rounded bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
            {JSON.stringify(allStudents.data, null, 2)}
          </pre>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm space-y-3">
          <h2 className="font-semibold text-lg">Inline getByID Demo (Student #1)</h2>
          <pre className="rounded bg-slate-900 p-3 text-xs text-slate-100 overflow-x-auto">
            {JSON.stringify(studentOne.data, null, 2)}
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">All 10 APIs (getALL &amp; getByID Pages)</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_RESOURCES.map((res) => (
            <div key={res.key} className="rounded-xl border bg-white p-4 shadow-sm space-y-3">
              <div>
                <h3 className="font-semibold text-slate-900">{res.label}</h3>
                <p className="text-xs text-slate-500">{res.description}</p>
              </div>
              <div className="flex gap-3 text-sm">
                <Link
                  href={`/resources/${res.key}`}
                  className="rounded bg-blue-600 px-3 py-1 text-white font-medium"
                >
                  getALL
                </Link>
                <Link
                  href={`/resources/${res.key}/1`}
                  className="rounded border px-3 py-1 text-slate-700 font-medium"
                >
                  getByID (#1)
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
