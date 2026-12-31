import { useState } from "react";
import { ScreenshotFigure } from "../components/ScreenshotFigure";
import sample from "../assets/posters/crown.webp";

// Development only: a stand-in screenshot for watching the halftone effect until the
// articles have real ones. Not part of the built site.
export default function HalftonePreview() {
  const [run, setRun] = useState(0);
  return (
    <main id="main" style={{ padding: "2rem var(--gutter)", maxWidth: "56rem", margin: "auto" }}>
      <h1>Halftone preview</h1>
      <p>
        <button type="button" onClick={() => setRun(run + 1)} style={{ font: "inherit", padding: "0.5rem 1rem" }}>
          Play again
        </button>
      </p>
      <ScreenshotFigure
        key={run}
        lead
        shot={{ src: sample, alt: "The cover crown", caption: "At the top of the page", width: 960, height: 600 }}
      />
      <p style={{ marginBlock: "60vh 2rem" }}>Scroll: this one develops when it comes into view.</p>
      <ScreenshotFigure
        lead
        shot={{ src: sample, alt: "The cover crown", caption: "Further down", width: 960, height: 600 }}
      />
    </main>
  );
}
