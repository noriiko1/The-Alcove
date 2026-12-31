import { Link } from "react-router";
import { AlcoveFrame } from "../components/AlcoveFrame";
import { Barcode } from "../components/Barcode";
import { Fill, FillLink } from "../components/Fill";
import { Masthead } from "../components/Masthead";
import { Sticker } from "../components/Sticker";
import { isFeature, projects } from "../content/projects";
import { site } from "../content/site";
import { CoverArt } from "../three/cover/CoverArt";
import { pageMeta } from "../seo";
import shine from "../styles/shine.module.css";
import styles from "./cover.module.css";

export function meta() {
  return pageMeta({
    title: `${site.owner}, ${site.jobTitle} | ${site.title}`,
    description: `The portfolio of ${site.owner}, ${site.jobTitle}, laid out as a tech magazine.`,
    path: "/",
    card: "cover",
  });
}

export default function Cover() {
  const lead = projects.find((project) => project.kind === "cover-story");
  const features = projects.filter(isFeature).filter((project) => project !== lead);
  const next = projects.find((project) => project.kind === "teaser");

  return (
    <main id="main" className={styles.cover}>
      <div className={styles.sheet}>
        <div className={styles.masthead}>
          <Masthead />
        </div>

        <section className={styles.person} aria-label="Who this is">
          <h1>{site.firstName}</h1>
          <p className={styles.role}>{site.role}</p>
          <p className={styles.actions}>
            <FillLink label="Resume" link={site.resume} />
            <a href={site.github}>GitHub</a>
            <Link to="/contact" viewTransition>Contact</Link>
          </p>
        </section>

        <div className={styles.art}>
          <AlcoveFrame>
            <CoverArt />
          </AlcoveFrame>
        </div>

        {lead && (
          <section className={styles.lead}>
            {lead.status === "in-progress" && <Sticker>In progress</Sticker>}
            <p className={styles.kicker}>Cover story</p>
            <h2>
              <Link className={shine.letters} to={`/features/${lead.slug}`} viewTransition>{lead.title}</Link>
            </h2>
            <p>
              <Fill value={lead.coverLine} />
            </p>
          </section>
        )}

        <section className={styles.lines} aria-label="Also in this issue">
          {features.map((project) => (
            <article key={project.slug}>
              <h2>
                <Link className={shine.letters} to={`/features/${project.slug}`} viewTransition>{project.title}</Link>
              </h2>
              <p>
                <Fill value={project.coverLine} />
              </p>
            </article>
          ))}
          {next && (
            <article className={styles.next}>
              <p>
                <strong>Next issue: {next.title}.</strong> <Fill value={next.coverLine} />
              </p>
            </article>
          )}
        </section>

        <div className={styles.barcode}>
          <Barcode code={`ALCOVE${site.issue}`} date={site.date} />
        </div>
      </div>
    </main>
  );
}
