import styles from "./Barcode.module.css";

// Code 39: each character is nine bars and spaces, three of them wide (w).
// Only the characters in this issue's code are listed.
const CODE39: Record<string, string> = {
  "*": "nwnnwnwnn",
  "0": "nnnwwnwnn",
  "1": "wnnwnnnnw",
  A: "wnnnnwnnw",
  C: "wnwnnwnnn",
  E: "wnnnwwnnn",
  L: "nnwnnnnww",
  O: "wnnnwnnwn",
  V: "nwwnnnnnw",
};
const QUIET = 10;

function encode(text: string) {
  const bars: { x: number; width: number }[] = [];
  let x = QUIET;
  for (const char of `*${text}*`) {
    const pattern = CODE39[char];
    if (!pattern) throw new Error(`No Code 39 pattern for "${char}"`);
    [...pattern].forEach((size, i) => {
      const width = size === "w" ? 3 : 1;
      if (i % 2 === 0) bars.push({ x, width });
      x += width;
    });
    x += 1; // gap between characters
  }
  return { bars, width: x - 1 + QUIET };
}

export function Barcode({ code, date }: { code: string; date: string }) {
  const { bars, width } = encode(code);
  return (
    <div className={styles.barcode}>
      <svg viewBox={`0 0 ${width} 40`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
        {bars.map((bar) => (
          <rect key={bar.x} x={bar.x} y="0" width={bar.width} height="40" />
        ))}
      </svg>
      <p>
        <span>{code}</span> <span>{date}</span>
      </p>
    </div>
  );
}
