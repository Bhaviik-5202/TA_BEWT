import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="hero-box">
        <h1>Static Website Styled with Custom CSS</h1>
        <p>
          This Next.js application applies global CSS to the Home, About, and Contact pages from
          Lab 20 and demonstrates 3 distinct HTML/CSS templates built with CSS Modules.
        </p>
        <Link href="/template-1" className="btn-primary">
          Explore Templates
        </Link>
      </section>

      <section className="card-grid">
        <article className="css-card">
          <h3>Template 1: Agency Portfolio</h3>
          <p>Dark-slate hero, service showcase grid, and featured case-study cards.</p>
          <Link href="/template-1" className="btn-primary">
            Open Template 1
          </Link>
        </article>

        <article className="css-card">
          <h3>Template 2: SaaS Landing</h3>
          <p>Clean emerald SaaS layout with feature highlights and 3-tier pricing table.</p>
          <Link href="/template-2" className="btn-primary">
            Open Template 2
          </Link>
        </article>

        <article className="css-card">
          <h3>Template 3: Editorial Magazine</h3>
          <p>Classic serif editorial blog layout with featured story and sidebar topics.</p>
          <Link href="/template-3" className="btn-primary">
            Open Template 3
          </Link>
        </article>
      </section>
    </div>
  );
}
