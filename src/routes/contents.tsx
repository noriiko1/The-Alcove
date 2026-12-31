import { Link } from "react-router";
import { Fill } from "../components/Fill";
import { Spread } from "../components/Spread";
import { isFeature, pages, projects } from "../content/projects";
import { site } from "../content/site";
import { pageMeta } from "../seo";
import shine from "../styles/shine.module.css";
import styles from "./contents.module.css";

export function meta() {
  return pageMeta({
    title: `Contents | ${site.title}`,
    description: `Every project by ${site.owner} in this issue, with what is coming next.`,
    path: "/contents",
    card: "contents",
  });
}

const folio = (page: number) => String(page).padStart(2, "0");

export default function Contents() {
  const next = projects.find((project) => project.kind === "teaser");
  return (
    <main id="main">
      <Spread
        page={pages.contents}
        tones={["black", "metal"]}
        left={
          <>
            <h1 className={styles.title}>Contents</h1>
            <ol className={styles.list}>
              {projects.filter(isFeature).map((project) => (
                <li key={project.slug} data-lead={project.kind === "cover-story"}>
                  <span className={styles.number}>{folio(project.page)}</span>
                  <div>
                    <h2>
                      <Link className={shine.letters} to={`/features/${project.slug}`} viewTransition>{project.title}</Link>
                    </h2>
                    <p>
                      <Fill value={project.coverLine} />
                    </p>
                    {project.kind === "cover-story" && (
                      <p className={styles.tag}>
                        Cover story{project.status === "in-progress" && ", in progress"}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <ul className={styles.regulars}>
              <li>
                <span className={styles.number}>{folio(pages.profile)}</span>
                <Link to="/profile" viewTransition>Profile: {site.owner}</Link>
              </li>
              <li>
                <span className={styles.number}>{folio(pages.contact)}</span>
                <Link to="/contact" viewTransition>Contact</Link>
              </li>
            </ul>
          </>
        }
        right={
          next && (
            <section className={styles.next} aria-labelledby="next">
              <div className={styles.receipt}>
                <h2 id="next">Next issue</h2>
                <p className={styles.item}>{next.title}</p>
                <p>
                  <Fill value={next.coverLine} />
                </p>
                <p>
                  <Fill value={next.detail} />
                </p>
                <dl>
                  {next.status && (
                    <div>
                      <dt>Status</dt>
                      <dd>{next.status === "in-progress" ? "In progress" : "Planned"}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Article</dt>
                    <dd>Not written yet</dd>
                  </div>
                </dl>
              </div>
            </section>
          )
        }
      />
    </main>
  );
}
