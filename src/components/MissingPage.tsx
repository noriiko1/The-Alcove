import { Link } from "react-router";
import { isFeature, projects } from "../content/projects";
import styles from "./MissingPage.module.css";
import { PageFooter } from "./PageFooter";

// The torn edge: three waves of unrelated lengths added together never visibly repeat,
// but come out the same on every render, so server and browser draw the same tear.
const POINTS = 70;
const tear = (offset: number, roughness: number) =>
  Array.from({ length: POINTS + 1 }, (_, i) => {
    const x = 58 + 11 * Math.sin(i * 0.31) + 5 * Math.sin(i * 0.97 + 1) + roughness * Math.sin(i * 2.6 + offset);
    return `${(x + offset).toFixed(1)},${((i * 100) / POINTS).toFixed(1)}`;
  }).join(" ");

/** The 404: this page has been ripped out, leaving a stub in the binding. */
export function MissingPage() {
  return (
    <main id="main" className={styles.spread}>
      <div className={styles.page}>
        <h1>This page is missing.</h1>
        <p className={styles.lede}>Somebody tore it out, or the link was wrong. The rest of the issue is here:</p>
        <ul>
          <li>
            <Link to="/" viewTransition>Cover</Link>
          </li>
          <li>
            <Link to="/contents" viewTransition>Contents</Link>
          </li>
          {projects.filter(isFeature).map(({ slug, title }) => (
            <li key={slug}>
              <Link to={`/features/${slug}`} viewTransition>{title}</Link>
            </li>
          ))}
        </ul>
        <PageFooter page={404} side="left" />
      </div>
      <div className={styles.gone} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points={`0,0 ${tear(9, 3.5)} 0,100`} fill="#fff" />
          <polygon points={`0,0 ${tear(0, 2)} 0,100`} fill="var(--silver)" />
        </svg>
      </div>
    </main>
  );
}
