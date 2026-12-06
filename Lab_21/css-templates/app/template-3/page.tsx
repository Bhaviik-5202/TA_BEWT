import styles from "./template3.module.css";

export default function TemplateThreePage() {
  return (
    <div className={styles.magazine}>
      <header className={styles.masthead}>
        <h1>The Backend Chronicle</h1>
        <p>Template 3 · Editorial Magazine &amp; Blog Layout</p>
      </header>

      <div className={styles.columns}>
        <article className={styles.article}>
          <h2>Why Server Components Changed Modern Web Architecture</h2>
          <p>
            By moving data fetching and template rendering closer to the database, Next.js App
            Router reduces client-side JavaScript bundles while preserving rich interactivity
            through targeted Client Components.
          </p>
          <p>
            Combined with CSS Modules and Route Groups, teams can maintain separate design systems
            across public marketing pages, customer dashboards, and admin portals within one app.
          </p>
        </article>

        <aside className={styles.sidebar}>
          <h3>Featured Topics</h3>
          <ul className={styles.topicList}>
            <li>App Router &amp; Layouts</li>
            <li>Prisma ORM with MySQL</li>
            <li>Server Actions Validation</li>
            <li>Playwright End-to-End Tests</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
