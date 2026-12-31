import type { Fill as FillValue } from "../content/types";
import { isTodo } from "../content/types";
import { Fill } from "./Fill";
import styles from "./PullQuote.module.css";

/** Jason's own words. The attribution appears only once there is a real quote. */
export function PullQuote({ quote, by }: { quote: FillValue<string>; by: string }) {
  return (
    <figure className={styles.quote}>
      <blockquote>
        <p>
          <Fill value={quote} />
        </p>
      </blockquote>
      {!isTodo(quote) && <figcaption>{by}</figcaption>}
    </figure>
  );
}
