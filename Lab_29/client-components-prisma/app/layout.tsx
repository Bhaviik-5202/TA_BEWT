import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 29 - Client Components & Prisma Delete",
  description: "Client component demo, calculator, snake game, and Prisma delete operation",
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
          <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="font-bold">
              Lab 29 · Client Components &amp; Prisma Delete
            </Link>
            <nav className="flex gap-4 text-sm text-slate-300">
              <Link href="/" className="hover:text-white">Client Component</Link>
              <Link href="/calculator" className="hover:text-white">Calculator</Link>
              <Link href="/snake" className="hover:text-white">Snake Game</Link>
              <Link href="/delete-records" className="hover:text-white">Prisma Delete</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
