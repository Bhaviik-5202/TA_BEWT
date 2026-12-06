import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 25 - Fetching Data from MockAPI",
  description: "Consume getALL and getByID across 10 different APIs in Next.js",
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
            <Link href="/" className="font-bold text-lg">
              Lab 25 · MockAPI Explorer (10 APIs)
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              <Link href="/" className="hover:text-white">All 10 APIs</Link>
              <Link href="/resources/students" className="hover:text-white">Students (getALL)</Link>
              <Link href="/resources/students/1" className="hover:text-white">Student #1 (getByID)</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
