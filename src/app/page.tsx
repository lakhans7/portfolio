import Link from "next/link";
import { projects } from "../data";
import { Flow } from "../flow";
import styles from "./page.module.css";

const methods = [
  {
    title: "Start with the pressure",
    text: "Name the real constraint first: an unavailable API, a slow consumer, a timezone change, or a learner who needs context.",
  },
  {
    title: "Give every boundary a name",
    text: "Separate business truth, integrations, raw evidence, and derived views so the system can evolve without becoming mysterious.",
  },
  {
    title: "Prove the recovery",
    text: "A feature is not finished when the happy path works. It is finished when the duplicate, outage, and replay path is explainable.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link className={styles.brand} href="/">
            Lakhan Singh
          </Link>
          <nav className={styles.navLinks}>
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a
              href="https://www.linkedin.com/in/lakhansinghd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a className={styles.navCta} href="#contact">
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Portfolio · 2026</p>
          <h1>
            Systems, products, and the <em>decisions</em> behind them.
          </h1>
          <p className={styles.heroLede}>
            I design and build useful products across AI, distributed systems, native mobile, and
            learning. This is a working archive of how they were made — and why.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.btnPrimary} href="#work">
              See the work
            </a>
            <a className={styles.btnText} href="#contact">
              Start a conversation
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} id="work">
        <div className={styles.sectionHead}>
          <h2>Selected work</h2>
          <p>Four systems, four kinds of care. Each links to a full case study.</p>
        </div>
        <ul className={styles.workList}>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link className={styles.workItem} href={`/projects/${project.slug}`}>
                <div className={styles.workText}>
                  <p className={styles.workCat}>{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className={styles.workSummary}>{project.summary}</p>
                  <p className={styles.workMeta}>{project.stack.slice(0, 4).join(" · ")}</p>
                </div>
                <div className={styles.workThumb} aria-hidden>
                  <Flow nodes={project.nodes} edges={project.edges} />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.sectionAlt} id="approach">
        <div className={styles.prose}>
          <h2>Make the invisible legible</h2>
          <p>
            I care about the parts users do not see: the retry policy, the boundary between a raw
            event and business truth, the empty state that tells the truth, and the test that proves
            recovery works.
          </p>
        </div>
        <div className={styles.methodGrid}>
          {methods.map((method) => (
            <article key={method.title}>
              <h4>{method.title}</h4>
              <p>{method.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer} id="contact">
        <div className={styles.footerInner}>
          <p className={styles.footerBig}>Have a difficult system worth making clearer?</p>
          <div className={styles.contactRow}>
            <a className={styles.btnPrimary} href="mailto:lakhans7@outlook.com">
              lakhans7@outlook.com
            </a>
            <a className={styles.contactLink} href="tel:+918744965446">
              +91 87449 65446
            </a>
            <a
              className={styles.contactLink}
              href="https://wa.me/918744965446"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <span aria-hidden>↗</span>
            </a>
            <a
              className={styles.contactLink}
              href="https://www.linkedin.com/in/lakhansinghd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden>↗</span>
            </a>
            <a
              className={styles.contactLink}
              href="https://medium.com/@lakhans7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medium <span aria-hidden>↗</span>
            </a>
          </div>
          <p className={styles.footerMeta}>Based in India · Working globally · © 2026 Lakhan Singh</p>
        </div>
      </footer>
    </div>
  );
}
