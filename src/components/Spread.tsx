import type { ReactNode } from "react";
import { PageFooter } from "./PageFooter";
import styles from "./Spread.module.css";

type Tone = "black" | "ice" | "blood" | "metal" | "cobalt";

/**
 * Two facing pages with a centre gutter. On phones they stack, left page first.
 * A banner runs across the top of both, straight over the fold.
 */
export function Spread({
  page,
  left,
  right,
  tones,
  banner,
}: {
  /** Page number of the left page. */
  page: number;
  tones: [left: Tone, right: Tone];
  left: ReactNode;
  right: ReactNode;
  banner?: { tone: Tone; content: ReactNode };
}) {
  return (
    <div className={styles.spread}>
      {banner && <div className={`${styles.banner} ${styles[banner.tone]}`}>{banner.content}</div>}
      <div className={`${styles.page} ${styles.left} ${styles[tones[0]]}`}>
        {left}
        <PageFooter page={page} side="left" />
      </div>
      <div className={`${styles.page} ${styles.right} ${styles[tones[1]]}`}>
        {right}
        <PageFooter page={page + 1} side="right" />
      </div>
    </div>
  );
}
