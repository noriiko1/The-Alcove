import { site } from "../content/site";
import styles from "./PageFooter.module.css";

export function PageFooter({ page, side }: { page: number; side: "left" | "right" }) {
  return (
    <p className={`${styles.footer} ${styles[side] ?? ""}`}>
      <span className={styles.folio}>{String(page).padStart(2, "0")}</span>
      <span>
        {site.title}, issue {site.issue}
      </span>
    </p>
  );
}
