import {
  Component,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import styles from "./CanvasGate.module.css";

export type SceneProps = {
  /** False while offscreen or in a hidden tab: the scene must stop rendering. */
  active: boolean;
  /** Call once the first frame is on screen. */
  onReady: () => void;
  /** Call if the GPU context is lost or never arrives. */
  onFail: () => void;
};

const REDUCED = "(prefers-reduced-motion: reduce)";

function hasWebGL2() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/** Catches a failed chunk download or a renderer crash, leaving the still image. */
class SceneBoundary extends Component<{ onFail: () => void; children: ReactNode }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onFail();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Shows a still image, then swaps in a live scene only if the visitor's device
 * and settings allow it. The still never unmounts, so any failure at any point
 * simply reveals it again.
 */
export function CanvasGate({
  still,
  renderScene,
  controls,
}: {
  still: ReactNode;
  /** Called only once 3D is allowed, so a lazy component inside is not fetched before. */
  renderScene: (props: SceneProps) => ReactNode;
  /** Shown over the scene while it is running. Not hidden from screen readers. */
  controls?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [onscreen, setOnscreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  // Wait for the page to finish loading and the browser to go idle before
  // fetching any 3D code. This also follows live changes to reduced motion.
  useEffect(() => {
    const query = window.matchMedia(REDUCED);
    let idle = 0;
    let timer = 0;
    const cancel = () => {
      window.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
    };
    const start = () => {
      cancel();
      if (query.matches) {
        setAllowed(false);
        setReady(false);
        return;
      }
      const allow = () => setAllowed(hasWebGL2());
      // Safari has no requestIdleCallback.
      if (window.requestIdleCallback) idle = window.requestIdleCallback(allow, { timeout: 2000 });
      else timer = window.setTimeout(allow, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    query.addEventListener("change", start);
    return () => {
      cancel();
      window.removeEventListener("load", start);
      query.removeEventListener("change", start);
    };
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setOnscreen(entry?.isIntersecting ?? false));
    const onVisibility = () => setTabVisible(!document.hidden);
    observer.observe(element);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const fail = () => setFailed(true);

  return (
    <div ref={ref} className={styles.gate}>
      {still}
      {allowed && !failed && (
        <div className={styles.canvas} data-ready={ready} aria-hidden="true">
          <SceneBoundary onFail={fail}>
            <Suspense fallback={null}>
              {renderScene({ active: onscreen && tabVisible, onReady: () => setReady(true), onFail: fail })}
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      {allowed && !failed && ready && controls}
    </div>
  );
}
