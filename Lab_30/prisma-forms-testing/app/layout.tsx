import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 30 - Prisma Forms & Automated Testing",
  description: "Prisma insert/update forms tested with Vitest, Jest, and Playwright",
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
              Lab 30 · Prisma Forms &amp; Testing
            </Link>
            <nav className="flex flex-wrap gap-4 text-sm text-slate-300">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/register" className="hover:text-white">Register User</Link>
              <Link href="/tasks/add" className="hover:text-white">Add Task</Link>
              <Link href="/change-password" className="hover:text-white">Change Password</Link>
              <Link href="/tasks/edit" className="hover:text-white">Edit Task</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
