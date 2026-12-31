import type { CSSProperties } from "react";
import { Barcode } from "../components/Barcode";
import { PageFooter } from "../components/PageFooter";
import { Todo } from "../components/Fill";
import { pages } from "../content/projects";
import { site } from "../content/site";
import { isTodo } from "../content/types";
import { pageMeta } from "../seo";
import shine from "../styles/shine.module.css";
import styles from "./contact.module.css";

export function meta() {
  return pageMeta({
    title: `Contact ${site.owner} | ${site.title}`,
    description: `Email, GitHub and resume for ${site.owner}, ${site.jobTitle}.`,
    path: "/contact",
    card: "contact",
  });
}

/** The back cover: an advert for a handheld that does one thing, reach Jason. */
export default function Contact() {
  const { resume } = site;
  return (
    <main id="main" className={styles.back}>
      <div className={styles.sheet}>
        <div className={styles.pitch}>
          <h1>Get in touch.</h1>
          <p className={styles.sub}>
            {site.owner}, {site.role}. Three buttons, no manual.
          </p>
        </div>

        <div className={styles.device}>
          <p className={styles.badge} aria-hidden="true">
            Alcove {site.issue}
          </p>
          <div className={styles.screen}>
            <p>Send a message to</p>
            <p className={styles.address} style={{ "--length": site.email.length } as CSSProperties}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <ul className={styles.keys}>
            <li>
              <a className={`${styles.main} ${shine.band}`} href={`mailto:${site.email}`}>
                Email
              </a>
            </li>
            <li>
              <a className={shine.band} href={site.github}>GitHub</a>
            </li>
            <li>
              {isTodo(resume) ? (
                <span>
                  Resume <Todo>{resume.todo}</Todo>
                </span>
              ) : "href" in resume ? (
                <a className={shine.band} href={resume.href}>Resume</a>
              ) : (
                <span>Resume: {resume.unavailable}</span>
              )}
            </li>
          </ul>
          <div className={styles.speaker} aria-hidden="true" />
        </div>

        <div className={styles.small}>
          <Barcode code={`ALCOVE${site.issue}`} date={site.date} />
        </div>
        <div className={styles.folio}>
          <PageFooter page={pages.contact} side="left" />
        </div>
      </div>
    </main>
  );
}
