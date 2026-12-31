import { Link } from "react-router";
import { Fill, FillLink } from "../components/Fill";
import { Spread } from "../components/Spread";
import { interview } from "../content/profile";
import { isFeature, pages, projects } from "../content/projects";
import { site } from "../content/site";
import { isTodo } from "../content/types";
import { pageMeta } from "../seo";
import styles from "./profile.module.css";

export function meta() {
  return pageMeta({
    title: `Profile: ${site.owner} | ${site.title}`,
    description: `A short Q&A with ${site.owner}, ${site.jobTitle}, and the skills behind each project.`,
    path: "/profile",
    card: "profile",
  });
}

export default function Profile() {
  return (
    <main id="main">
      <Spread
        page={pages.profile}
        tones={["blood", "ice"]}
        left={
          <div className={styles.subject}>
            <p className={styles.kicker}>The profile</p>
            <header>
              <h1>
                {site.owner.split(" ").map((name) => (
                  <span key={name}>{name} </span>
                ))}
              </h1>
              <p className={styles.role}>{site.role}</p>
              <p className={styles.links}>
                <FillLink label="Resume" link={site.resume} />
                <a href={site.github}>GitHub</a>
                <a href={`mailto:${site.email}`}>Email</a>
              </p>
            </header>
            <section aria-labelledby="skills" className={styles.skills}>
              <h2 id="skills">Skills, by where they were used</h2>
              <dl>
                {projects.filter(isFeature).map((project) => (
                  <div key={project.slug}>
                    <dt>
                      <Link to={`/features/${project.slug}`} viewTransition>{project.title}</Link>
                    </dt>
                    <dd>
                      {isTodo(project.skills) ? <Fill value={project.skills} /> : project.skills.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        }
        right={
          <div className={styles.interview}>
            {interview.map(({ question, answer }) => (
              <section key={question}>
                <h2>{question}</h2>
                {isTodo(answer) ? (
                  <p>
                    <Fill value={answer} />
                  </p>
                ) : (
                  answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                )}
              </section>
            ))}
          </div>
        }
      />
    </main>
  );
}
