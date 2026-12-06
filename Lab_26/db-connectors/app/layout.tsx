import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 26 - Connect Databases from Next.js",
  description: "MySQL, PostgreSQL, and MongoDB data fetching with getAll, getByID, search, and getTasksByUserID",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        <header className="bg-slate-900 text-white px-6 py-4">
          <div className="mx-auto max-w-5xl flex items-center justify-between">
            <Link href="/" className="font-bold">
              Lab 26 · Next.js Database Connectors
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              <Link href="/" className="hover:text-white">Overview</Link>
              <Link href="/mysql" className="hover:text-white">MySQL</Link>
              <Link href="/postgres" className="hover:text-white">PostgreSQL</Link>
              <Link href="/mongodb" className="hover:text-white">MongoDB</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
