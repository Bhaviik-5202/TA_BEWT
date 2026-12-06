import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 21 - CSS & HTML/CSS Templates in Next.js",
  description: "Apply custom CSS to static site and implement 3 distinct HTML/CSS templates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="site-nav">
            <Link href="/" className="site-brand">
              Lab 21 CSS Studio
            </Link>
            <div className="site-links">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/template-1">Template 1</Link>
              <Link href="/template-2">Template 2</Link>
              <Link href="/template-3">Template 3</Link>
            </div>
          </nav>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          2501CS402 Backend Web Technology – Lab 21 (CSS &amp; Templates in Next.js)
        </footer>
      </body>
    </html>
  );
}
