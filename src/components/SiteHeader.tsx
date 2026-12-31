import { Link, NavLink } from "react-router";
import { site } from "../content/site";
import { isTodo } from "../content/types";
import styles from "./SiteHeader.module.css";

/** On every page. On phones the three actions dock to the bottom, in thumb reach. */
export function SiteHeader() {
  const { resume } = site;
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Site">
        <Link className={styles.brand} to="/">
          {site.title}
        </Link>
        <ul className={styles.pages}>
          <li>
            <NavLink to="/contents">Contents</NavLink>
          </li>
          <li>
            <NavLink to="/profile">Profile</NavLink>
          </li>
        </ul>
        <ul className={styles.actions}>
          <li>
            {!isTodo(resume) && "href" in resume ? (
              <a href={resume.href}>Resume</a>
            ) : (
              <span className={styles.missing}>
                Resume <small>[TODO]</small>
              </span>
            )}
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <NavLink className={styles.primary} to="/contact">
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
