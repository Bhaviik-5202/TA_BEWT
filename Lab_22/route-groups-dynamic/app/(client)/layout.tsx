import Link from "next/link";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-emerald-50">
      <header className="bg-emerald-700 text-white px-6 py-4 shadow">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <span className="font-bold">Client Portal ((client) Layout)</span>
          <nav className="flex gap-4 text-sm">
            <Link className="hover:underline" href="/portal">Portal</Link>
            <Link className="hover:underline" href="/profile">Profile</Link>
            <Link className="hover:underline" href="/">Home</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl w-full flex-1 p-8">{children}</main>
    </div>
  );
}
