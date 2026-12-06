import type { Metadata } from "next";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 20 - Next.js Routing & Bootstrap Layout",
  description: "Basic routing, layout, Bootstrap UI, and Link navigation in Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="d-flex flex-column min-vh-100 bg-light">
        <header>
          <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
            <div className="container">
              <Link className="navbar-brand fw-bold" href="/">
                BEWT NextApp
              </Link>
              <div className="navbar-nav ms-auto d-flex flex-row gap-3">
                <Link className="nav-link text-white" href="/">
                  Home
                </Link>
                <Link className="nav-link text-white" href="/about">
                  About
                </Link>
                <Link className="nav-link text-white" href="/contact">
                  Contact
                </Link>
              </div>
            </div>
          </nav>
        </header>

        <main className="container my-5 flex-grow-1">{children}</main>

        <footer className="bg-dark text-white text-center py-3 mt-auto">
          <div className="container">
            <small>2501CS402 Backend Web Technology – Lab 20 (Next.js + Bootstrap)</small>
          </div>
        </footer>
      </body>
    </html>
  );
}
