import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-4">
        <h1 className="h2 fw-bold text-primary mb-3">About Us</h1>
        <p className="lead text-secondary">
          Department of Computer Science &amp; Engineering – Backend Web Technology (2501CS402).
        </p>
        <p>
          In Next.js App Router, placing a <code>page.tsx</code> inside <code>app/about/</code>{" "}
          automatically exposes the <code>/about</code> route while inheriting the root Bootstrap layout.
        </p>
        <div className="mt-4 d-flex gap-2">
          <Link href="/" className="btn btn-secondary">
            Back to Home
          </Link>
          <Link href="/contact" className="btn btn-primary">
            Go to Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
