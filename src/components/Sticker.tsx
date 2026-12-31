import styles from "./Sticker.module.css";

const POINTS = 18;
const burst = Array.from({ length: POINTS * 2 }, (_, i) => {
  const angle = (i * Math.PI) / POINTS;
  const radius = i % 2 ? 43 : 50;
  return `${(50 + radius * Math.sin(angle)).toFixed(1)},${(50 - radius * Math.cos(angle)).toFixed(1)}`;
}).join(" ");

/** A slapped-on starburst badge. Always real text. */
export function Sticker({ children }: { children: string }) {
  return (
    <span className={styles.sticker}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <polygon points={burst} fill="var(--cobalt)" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--ice)" strokeWidth="0.8" />
      </svg>
      <span>{children}</span>
    </span>
  );
}
