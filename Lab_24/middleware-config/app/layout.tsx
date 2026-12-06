import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 24 - Middleware & Next.js Configuration",
  description: "Next.js Middleware for pageNo default, token check, token refresh, and next.config.ts",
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
