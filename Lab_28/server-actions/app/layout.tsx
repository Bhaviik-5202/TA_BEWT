import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 28 - Next.js Server Actions",
  description: "Inline server action, print form data, separate file actions, and server-side validation",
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
