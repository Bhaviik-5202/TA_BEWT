import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 22 - Route Groups & Dynamic Routes",
  description: "Next.js Route Groups with distinct layouts and Dynamic Routes",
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
