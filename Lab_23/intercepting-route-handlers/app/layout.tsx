import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 23 - Intercepting Routes & Route Handlers",
  description: "Intercepting routes modal pattern and REST API Route Handlers",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
        {modal}
      </body>
    </html>
  );
}
