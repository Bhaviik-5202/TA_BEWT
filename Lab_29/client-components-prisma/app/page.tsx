import Link from "next/link";
import ClientCounter from "./components/ClientCounter";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold">
          Lab 29 – Client Components &amp; Prisma Delete Operation
        </h1>
      </header>

      <ClientCounter />

      <section className="grid gap-4 sm:grid-cols-3">
        <Link href="/calculator" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-blue-700">2. Basic Calculator</h2>
          <p className="text-sm text-slate-600 mt-1">Interactive arithmetic calculator Client Component.</p>
        </Link>
        <Link href="/snake" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-emerald-700">3. Snake Game</h2>
          <p className="text-sm text-slate-600 mt-1">15×15 grid Snake game using React hooks.</p>
        </Link>
        <Link href="/delete-records" className="rounded-xl border bg-white p-5 shadow-sm hover:shadow-md">
          <h2 className="font-bold text-lg text-rose-700">4. Prisma Delete</h2>
          <p className="text-sm text-slate-600 mt-1">Delete Task and User records using Prisma ORM.</p>
        </Link>
      </section>
    </div>
  );
}
