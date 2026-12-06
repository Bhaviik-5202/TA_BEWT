import styles from "./template1.module.css";

export default function TemplateOnePage() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.banner}>
        <span className={styles.tag}>Template 1 · Agency Portfolio</span>
        <h1 className={styles.title}>NovaCraft Digital Studio</h1>
        <p className={styles.subtitle}>
          We design fast backend-powered web platforms and modern user interfaces.
        </p>
      </header>

      <section className={styles.projects}>
        <article className={styles.projectCard}>
          <h3>FinTrack API</h3>
          <p>High-throughput NestJS ledger service with JWT auth and automated tests.</p>
        </article>
        <article className={styles.projectCard}>
          <h3>CampusConnect</h3>
          <p>Full-stack MERN portal serving 4,000+ students and faculty schedules.</p>
        </article>
        <article className={styles.projectCard}>
          <h3>ShopEdge</h3>
          <p>Next.js App Router storefront with dynamic filtering and Prisma ORM.</p>
        </article>
      </section>
    </div>
  );
}
