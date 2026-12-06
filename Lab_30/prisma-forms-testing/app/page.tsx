import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h1 className="text-3xl font-bold">
          Lab 30 – Prisma Insert/Update Forms &amp; Automated Testing
        </h1>
        <p className="text-slate-600 text-sm">
          Covers Prisma ORM insert and update forms alongside unit and end-to-end tests using
          Vitest, Jest, and Playwright.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/register" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-blue-700">1. User Registration Form</h2>
          <p className="text-sm text-slate-600 mt-1">Insert new User into database via Prisma ORM.</p>
        </Link>
        <Link href="/tasks/add" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-emerald-700">2. Add Task Form</h2>
          <p className="text-sm text-slate-600 mt-1">
            Insert Task (TaskID, TaskTitle, TaskDescription, IsCompleted, UserID).
          </p>
        </Link>
        <Link href="/change-password" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-amber-700">3. Change Password Form</h2>
          <p className="text-sm text-slate-600 mt-1">Update User password via Prisma ORM.</p>
        </Link>
        <Link href="/tasks/edit" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-violet-700">4. Edit Task Form</h2>
          <p className="text-sm text-slate-600 mt-1">Update stored Task record via Prisma ORM.</p>
        </Link>
      </section>
    </div>
  );
}
