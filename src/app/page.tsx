import { catalog, categories } from "../catalog";
import { Catalog } from "./catalog-grid";
import { Nav, RotatingRole } from "./client-bits";
import styles from "./home.module.css";

const skills = [
  { group: "Backend", items: ["Go", "Node.js / Express", "Python / FastAPI", "REST APIs", "Auth & RBAC"] },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Three.js / GSAP"] },
  { group: "Mobile", items: ["React Native", "Expo", "HealthKit", "Health Connect", "Widgets"] },
  { group: "Data & messaging", items: ["PostgreSQL", "Kafka", "Redis", "MongoDB", "TimescaleDB", "SQLite"] },
  { group: "Delivery", items: ["Docker", "Vercel", "Render", "Fly.io", "CI on GitHub Actions"] },
];

const orbit = ["Go", "React", "Next.js", "Kafka", "Postgres", "React Native", "Redis", "Docker"];

const contacts = [
  { label: "Email", value: "lakhans7@outlook.com", href: "mailto:lakhans7@outlook.com" },
  { label: "GitHub", value: "@lakhans7", href: "https://github.com/lakhans7" },
  { label: "LinkedIn", value: "lakhansinghd", href: "https://www.linkedin.com/in/lakhansinghd/" },
  { label: "WhatsApp", value: "+91 87449 65446", href: "https://wa.me/918744965446" },
  { label: "Medium", value: "@lakhans7", href: "https://medium.com/@lakhans7" },
];

export default function Home() {
  const live = catalog.filter((p) => p.live).length;
  const apps = catalog.filter((p) => p.download).length;
  const stats = [
    { value: catalog.length, label: "Projects" },
    { value: live, label: "Live demos" },
    { value: apps, label: "Mobile apps" },
    { value: catalog.filter((p) => p.repo).length, label: "Open repos" },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.bgGrid} aria-hidden />
      <div className={styles.bgGlowA} aria-hidden />
      <div className={styles.bgGlowB} aria-hidden />

      <Nav />

      <section className={styles.hero} id="home">
        <div className={styles.heroText}>
          <span className={styles.badge}>
            <span className={styles.dot} /> Full-stack · Backend · Mobile
          </span>
          <p className={styles.iam}>Hi, I&apos;m Lakhan Singh — I am a</p>
          <h1 className={styles.heroTitle}>
            <RotatingRole
              roles={["Full-Stack Engineer", "Backend Engineer", "Mobile App Developer", "Systems Builder"]}
            />
          </h1>
          <p className={styles.lede}>
            I build products end to end — Go services that survive failure, React and Next.js
            frontends, and native-feeling Android and iOS apps. Every project below has its source on
            GitHub, and most can be tried live.
          </p>
          <div className={styles.ctas}>
            <a className={styles.btnPrimary} href="#projects">
              View projects
            </a>
            <a className={styles.btnGhost} href="#contact">
              Contact me
            </a>
          </div>
        </div>

        <div className={styles.orbitWrap} aria-hidden>
          <div className={styles.core}>
            <span className={`${styles.coreText} glow-text`}>{"</>"}</span>
          </div>
          <div className={styles.ring1} />
          <div className={styles.ring2} />
          <ul className={styles.orbit}>
            {orbit.map((t, i) => (
              <li key={t} style={{ "--i": i, "--n": orbit.length } as React.CSSProperties}>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <strong className="glow-text">{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <section className={styles.section} id="about">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>About</p>
          <h2>
            Systems first, <span className={styles.accent}>polish always</span>
          </h2>
          <p>
            I start with the real constraint — an API that doesn&apos;t exist, a slow consumer, a
            timezone edge case — and design the boundaries so failure is explainable. Then I make it
            feel good to use.
          </p>
        </div>
        <div className={styles.skills} id="skills">
          {skills.map((g) => (
            <div key={g.group} className={styles.skillCard}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} id="projects">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>Projects</p>
          <h2>
            Everything I&apos;ve <span className={styles.accent}>shipped</span>
          </h2>
          <p>Filter by what you&apos;re looking for. Live demos, source and APKs are linked on each card.</p>
        </div>
        <Catalog items={catalog} categories={[...categories]} />
      </section>

      <section className={styles.section} id="contact">
        <div className={styles.sectionHead}>
          <p className={styles.kicker}>Contact</p>
          <h2>
            Let&apos;s build <span className={styles.accent}>something</span>
          </h2>
          <p>Have a product, a backend that needs to be reliable, or an app idea? Reach out.</p>
        </div>
        <div className={styles.contactGrid}>
          {contacts.map((c) => (
            <a
              key={c.label}
              className={styles.contactTile}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              <span>{c.label}</span>
              <strong>{c.value}</strong>
            </a>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span className={`${styles.brand} glow-text`}>LAKHAN.DEV</span>
        <span>© {new Date().getFullYear()} Lakhan Singh · Built with Next.js</span>
      </footer>
    </div>
  );
}
