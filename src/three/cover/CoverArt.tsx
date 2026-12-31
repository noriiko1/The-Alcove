import { lazy, useState } from "react";
import still from "../../assets/posters/crown.webp";
import { CanvasGate } from "../CanvasGate";
import { CrownHandle } from "./CrownHandle";
import { Orbit } from "./orbit";

// Three.js lives in this chunk and nowhere else, so other pages never load it.
const CoverScene = lazy(() => import("./CoverScene"));

export function CoverArt() {
  const [orbit] = useState(() => new Orbit());
  return (
    <CanvasGate
      still={<img src={still} alt="" width={960} height={960} fetchPriority="high" />}
      renderScene={(props) => <CoverScene {...props} orbit={orbit} />}
      controls={<CrownHandle orbit={orbit} />}
    />
  );
}
