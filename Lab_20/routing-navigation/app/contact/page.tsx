import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="row g-4">
      <div className="col-md-7">
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h1 className="h2 fw-bold text-primary mb-3">Contact Us</h1>
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input type="text" id="name" className="form-control" placeholder="Enter your name" />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="student@darshan.ac.in"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea id="message" rows={4} className="form-control" placeholder="Your message..." />
              </div>
              <button type="button" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="col-md-5">
        <div className="card shadow-sm border-0 h-100">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-3">Campus Information</h5>
            <p className="mb-2">
              <strong>Course:</strong> 2501CS402 – Backend Web Technology
            </p>
            <p className="mb-2">
              <strong>Email:</strong> cs.dept@university.edu
            </p>
            <p className="mb-4">
              <strong>Location:</strong> Rajkot, Gujarat
            </p>
            <Link href="/" className="btn btn-outline-secondary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
