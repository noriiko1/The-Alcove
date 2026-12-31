import type { ReactNode } from "react";
import type { Fill } from "../content/types";
import { isTodo } from "../content/types";
import { Todo } from "./Fill";
import styles from "./Prose.module.css";

/** A headed run of article text: calm, 65 characters wide, on a solid page. */
export function Prose({ heading, body }: { heading: ReactNode; body: Fill<string[]> }) {
  return (
    <section className={styles.prose}>
      <h2>{heading}</h2>
      {isTodo(body) ? (
        <p>
          <Todo>{body.todo}</Todo>
        </p>
      ) : (
        body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
      )}
    </section>
  );
}
