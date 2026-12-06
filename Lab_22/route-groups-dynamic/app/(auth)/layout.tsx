import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-center justify-between border-b pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Auth Route Group Layout
          </span>
          <Link href="/" className="text-xs text-slate-500 underline">
            Home
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
