import { type ComponentProps, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./HalftoneImage.module.css";
import type { Print } from "./print";

const REDUCED = "(prefers-reduced-motion: reduce)";
const PATIENCE = 500; // longest a visible, loaded image may wait for the effect
const never = () => () => {};

// The page is rendered ahead of time, where layout effects do not exist.
const useBeforePaint = typeof window === "undefined" ? () => {} : useLayoutEffect;

/**
 * An ordinary <img> that appears as a blood-red halftone print and develops once, when it
 * scrolls into view. One rule decides every awkward case: never turn a picture somebody
 * has already seen back into dots. If the effect is late, or cannot run, it is skipped.
 */
export function HalftoneImage({ alt, ...props }: ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);
  // True only for the first page of a visit, whose HTML was on screen before React was.
  const prerendered = useSyncExternalStore(never, () => false, () => true);
  const [wasOnScreen] = useState(prerendered);

  useBeforePaint(() => {
    const image = ref.current;
    if (!image || window.matchMedia(REDUCED).matches) return;

    const box = image.getBoundingClientRect();
    const inView = box.top < window.innerHeight && box.bottom > 0;
    if (wasOnScreen && inView && image.naturalWidth > 0) return; // already seen

    let print: Print | undefined;
    let over = false;
    let timer = 0;
    /** Back to the plain image, from any state. */
    const finish = () => {
      over = true;
      window.clearTimeout(timer);
      nearby.disconnect();
      arrived.disconnect();
      print?.dispose();
      delete image.dataset.waiting;
    };

    // The clock only runs while someone could be looking at the empty space.
    const nearby = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (entry?.isIntersecting && !print) {
        void image.decode().then(
          () => {
            if (!over && !print) timer = window.setTimeout(finish, PATIENCE);
          },
          () => finish(),
        );
      }
    });
    const arrived = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        arrived.disconnect();
        if (window.matchMedia(REDUCED).matches) finish();
        else print?.play(finish);
      },
      { threshold: 0.45 },
    );

    image.dataset.waiting = ""; // hidden by CSS until the print covers it
    nearby.observe(image);
    Promise.all([import("./print"), image.decode()])
      .then(([{ makePrint }]) => (over ? undefined : makePrint(image, finish)))
      .then((made) => {
        if (!made) return;
        print = made;
        if (over) {
          made.dispose();
          return;
        }
        window.clearTimeout(timer);
        nearby.disconnect();
        delete image.dataset.waiting;
        arrived.observe(image);
      })
      .catch(finish);
    return finish;
  }, [wasOnScreen]);

  return (
    <span className={styles.print}>
      <img ref={ref} alt={alt} {...props} />
    </span>
  );
}
