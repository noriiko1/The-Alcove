import type { CSSProperties, ReactNode } from "react";
import styles from "./AlcoveFrame.module.css";

/**
 * The magazine's signature shape: a lit niche cut into the page.
 * "deep" is a square recess for cover art. "shallow" is a wider, flatter one
 * that keeps screenshots readable. With no children it shows an empty niche.
 */
export function AlcoveFrame({
  depth = "deep",
  ratio,
  children,
}: {
  depth?: "deep" | "shallow";
  /** Width divided by height. Pass a screenshot's own ratio so nothing is cropped. */
  ratio?: number;
  children?: ReactNode;
}) {
  return (
    <div
      className={`${styles.frame} ${styles[depth]}`}
      style={ratio ? ({ "--ratio": ratio } as CSSProperties) : undefined}
    >
      <div className={styles.bezel}>
        <div className={styles.niche}>
          <div className={styles.back} />
          {children}
        </div>
      </div>
    </div>
  );
}
