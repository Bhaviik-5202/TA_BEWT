import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <div className="p-5 mb-4 bg-white rounded-3 shadow-sm border">
        <div className="container-fluid py-3">
          <h1 className="display-5 fw-bold text-primary">Welcome to Next.js Routing</h1>
          <p className="col-md-8 fs-5 text-secondary">
            This application demonstrates Home, About, and Contact pages, a shared Root Layout,
            Bootstrap styling, and client-side navigation using Next.js <code>&lt;Link&gt;</code>.
          </p>
          <div className="d-flex gap-2 mt-3">
            <Link href="/about" className="btn btn-primary btn-lg">
              Explore About
            </Link>
            <Link href="/contact" className="btn btn-outline-primary btn-lg">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">App Router Pages</h5>
              <p className="card-text text-muted">
                Routes are created by folders inside <code>app/</code> with a <code>page.tsx</code> file.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Shared Bootstrap Layout</h5>
              <p className="card-text text-muted">
                The navbar and footer in <code>app/layout.tsx</code> wrap every page consistently.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Fast Navigation</h5>
              <p className="card-text text-muted">
                Using <code>next/link</code> enables instant client-side transitions without full reloads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
