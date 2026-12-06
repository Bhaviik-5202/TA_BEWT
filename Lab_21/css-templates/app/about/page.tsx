export default function AboutPage() {
  return (
    <section className="hero-box">
      <h1>About Lab 21</h1>
      <p>
        Demonstrates applying external global CSS (`globals.css`) across static Next.js pages as
        well as scoping styles per template with CSS Modules (`*.module.css`).
      </p>
      <div className="card-grid">
        <div className="css-card">
          <h3>Global CSS</h3>
          <p>Shared header, navigation, grid, and footer styling across static pages.</p>
        </div>
        <div className="css-card">
          <h3>CSS Modules</h3>
          <p>Zero class-name collisions across 3 independently styled HTML/CSS templates.</p>
        </div>
      </div>
    </section>
  );
}
