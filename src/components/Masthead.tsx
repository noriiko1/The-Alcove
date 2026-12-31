import { site } from "../content/site";
import styles from "./Masthead.module.css";

/** The cover logotype. Not a heading: the page's h1 is the person, not the magazine. */
export function Masthead() {
  return (
    <div className={styles.masthead}>
      <p className={styles.title}>
        <span>The</span> <span>Alcove</span>
      </p>
      <p className={styles.strip}>
        <span>Issue {site.issue}</span>
        <span>{site.date}</span>
        <span className={styles.wide}>The portfolio of {site.owner}</span>
      </p>
    </div>
  );
}
