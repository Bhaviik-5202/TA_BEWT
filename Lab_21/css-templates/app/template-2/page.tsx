import styles from "./template2.module.css";

export default function TemplateTwoPage() {
  return (
    <div className={styles.saasShell}>
      <section className={styles.hero}>
        <span className={styles.badge}>Template 2 · SaaS Pricing</span>
        <h1>CloudFlow Analytics</h1>
        <p>Simple plans for solo builders, growing teams, and enterprise workloads.</p>
      </section>

      <section className={styles.pricingGrid}>
        <div className={styles.tier}>
          <h3>Starter</h3>
          <p className={styles.price}>₹0 / mo</p>
          <ul className={styles.features}>
            <li>1 Project</li>
            <li>10,000 Events</li>
            <li>Community Support</li>
          </ul>
          <button type="button" className={styles.cta}>
            Start Free
          </button>
        </div>

        <div className={`${styles.tier} ${styles.featured}`}>
          <h3>Pro</h3>
          <p className={styles.price}>₹999 / mo</p>
          <ul className={styles.features}>
            <li>10 Projects</li>
            <li>500,000 Events</li>
            <li>Priority Support</li>
          </ul>
          <button type="button" className={styles.cta}>
            Choose Pro
          </button>
        </div>

        <div className={styles.tier}>
          <h3>Enterprise</h3>
          <p className={styles.price}>₹4,999 / mo</p>
          <ul className={styles.features}>
            <li>Unlimited Projects</li>
            <li>Custom Retention</li>
            <li>Dedicated SLA</li>
          </ul>
          <button type="button" className={styles.cta}>
            Contact Sales
          </button>
        </div>
      </section>
    </div>
  );
}
