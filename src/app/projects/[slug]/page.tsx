import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../../data";
import { highlight } from "../../../highlight";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const verdictClass: Record<string, string> = {
  Chose: styles.vChose,
  Rejected: styles.vRejected,
  Deferred: styles.vDeferred,
};

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;
  const codeHtml = await Promise.all(cs.code.map((c) => highlight(c.source, c.lang)));
  const diagramHtml = await highlight(project.diagram, "text");

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link className={styles.back} href="/">
            ← All work
          </Link>
          <span>Case study</span>
          <a href="mailto:lakhans7@outlook.com">Get in touch</a>
        </div>
      </header>

      <article className={styles.article}>
        <div className={styles.header}>
          <p className={styles.cat}>{project.category}</p>
          <h1>{project.title}</h1>
          <p className={styles.deck}>{project.detail}</p>
          <div className={styles.byline}>
            <span>
              <strong>Lakhan Singh</strong> · {cs.role}
            </span>
          </div>
        </div>

        <p className={styles.status}>
          <span className={styles.statusLabel}>Status</span>
          {cs.status}
        </p>

        <section className={styles.body}>
          <h2>The constraint</h2>
          <p>{cs.constraint}</p>

          <h2>Context</h2>
          {cs.context.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2>{cs.tradeoffs.heading}</h2>
        </section>

        <div className={styles.wide}>
          <table className={styles.tradeoffs}>
            <thead>
              <tr>
                <th>Option</th>
                <th>Verdict</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              {cs.tradeoffs.rows.map((row) => (
                <tr key={row.option}>
                  <td>{row.option}</td>
                  <td>
                    <span className={`${styles.verdict} ${verdictClass[row.verdict]}`}>
                      {row.verdict}
                    </span>
                  </td>
                  <td>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className={styles.body}>
          <h2>Architecture</h2>
        </section>
        <figure className={styles.wide}>
          <div className={styles.diagramBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cs.architecture.src}
              alt={`${project.title} architecture diagram`}
              className={styles.diagramImg}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>{cs.architecture.caption}</figcaption>
        </figure>
        <figure className={styles.wide}>
          <div className={styles.diagramBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cs.sequence.src}
              alt={`${project.title} sequence diagram`}
              className={styles.diagramImg}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>{cs.sequence.caption}</figcaption>
        </figure>

        <section className={styles.body}>
          <h2>Key decisions</h2>
          <dl className={styles.decisions}>
            {cs.decisions.map((d) => (
              <div key={d.title}>
                <dt>{d.title}</dt>
                <dd>{d.body}</dd>
              </div>
            ))}
          </dl>

          <h2>In the code</h2>
        </section>
        {cs.code.map((c, i) => (
          <figure key={c.title} className={styles.wide}>
            <p className={styles.codeTitle}>{c.title}</p>
            <div
              className={styles.code}
              // shiki output, generated at build time from source in this repo
              dangerouslySetInnerHTML={{ __html: codeHtml[i] }}
            />
            <figcaption>{c.caption}</figcaption>
          </figure>
        ))}

        {cs.failureModes && (
          <>
            <section className={styles.body}>
              <h2>{cs.failureModes.heading}</h2>
            </section>
            <div className={styles.wide}>
              <table className={styles.tradeoffs}>
                <thead>
                  <tr>
                    <th>Failure</th>
                    <th>Expected behaviour</th>
                    <th>Detection / recovery</th>
                  </tr>
                </thead>
                <tbody>
                  {cs.failureModes.rows.map((row) => (
                    <tr key={row.failure}>
                      <td>{row.failure}</td>
                      <td>{row.behavior}</td>
                      <td>{row.recovery}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {cs.shots && (
          <>
            <section className={styles.body}>
              <h2>The running app</h2>
            </section>
            <div className={styles.shots}>
              {cs.shots.map((shot) => (
                <figure key={shot.src} className={styles.wide}>
                  <div className={styles.shotBox}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className={styles.shotImg}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}

        <section className={styles.body}>
          <h2>What I&rsquo;d measure</h2>
          <ul>
            {cs.measure.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>

          <h2>What I&rsquo;d do differently</h2>
          <ul>
            {cs.retro.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <h2>PlantUML source</h2>
          <p>
            The diagrams above are rendered from editable PlantUML. This is the source for the
            headline view of the system.
          </p>
        </section>
        <figure className={styles.wide}>
          <div
            className={styles.code}
            dangerouslySetInnerHTML={{ __html: diagramHtml }}
          />
        </figure>
      </article>

      <nav className={styles.footerNav}>
        <Link href="/">← All work</Link>
        <a href="mailto:lakhans7@outlook.com">Discuss a similar problem →</a>
      </nav>
    </div>
  );
}
