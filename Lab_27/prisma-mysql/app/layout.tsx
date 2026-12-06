import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 27 - Prisma ORM with MySQL",
  description: "Prisma ORM integration with User and Task tables in Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
