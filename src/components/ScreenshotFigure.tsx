import type { Screenshot } from "../content/types";
import { HalftoneImage } from "../three/halftone/HalftoneImage";
import { AlcoveFrame } from "./AlcoveFrame";
import styles from "./ScreenshotFigure.module.css";

/** `lead`: the article's main picture, which develops from a halftone print. */
export function ScreenshotFigure({ shot, lead = false }: { shot: Screenshot; lead?: boolean }) {
  const { src, alt, width, height } = shot;
  return (
    <figure className={styles.figure}>
      <AlcoveFrame depth="shallow" ratio={width / height}>
        {lead ? (
          <HalftoneImage src={src} alt={alt} width={width} height={height} />
        ) : (
          <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        )}
      </AlcoveFrame>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
