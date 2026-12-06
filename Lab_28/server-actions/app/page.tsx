import { logSeparateFormDataAction } from "./actions/formActions";
import ValidatedForm from "./components/ValidatedForm";

export default function HomePage() {
  async function inlinePrintAction(formData: FormData) {
    "use server";
    const name = formData.get("studentName");
    const branch = formData.get("branch");
    console.log("[Inline Server Action] Printed Form Data:", { name, branch });
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 space-y-8">
      <header>
        <h1 className="text-3xl font-bold">Lab 28 – Next.js Server Actions</h1>
        <p className="text-slate-600 text-sm mt-1">
          Demonstrates inline Server Actions, printing form data on the server, separate{" "}
          <code>&quot;use server&quot;</code> action modules, and server-side form validation.
        </p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">
          1 &amp; 2. Inline Server Action (Print Form Data)
        </h2>
        <form action={inlinePrintAction} className="grid gap-3 sm:grid-cols-3">
          <input
            name="studentName"
            placeholder="Student Name"
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            name="branch"
            placeholder="Branch (e.g. CSE)"
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Print on Server
          </button>
        </form>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">
          3. Server Action in Separate File (<code>app/actions/formActions.ts</code>)
        </h2>
        <form action={logSeparateFormDataAction} className="grid gap-3 sm:grid-cols-3">
          <input
            name="title"
            placeholder="Course Title"
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            name="semester"
            placeholder="Semester"
            required
            className="rounded border px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Run Separate Action
          </button>
        </form>
      </section>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">
          4. Validated Server Action (<code>useActionState</code>)
        </h2>
        <ValidatedForm />
      </section>
    </main>
  );
}
