import type { CSSProperties } from "react";
import { useParams } from "react-router";
import crown from "../assets/posters/crown.webp";
import { AlcoveFrame } from "../components/AlcoveFrame";
import { findFeature } from "../content/projects";
import { site } from "../content/site";
import { isTodo } from "../content/types";
import styles from "./social.module.css";

type Card = { tone: "metal" | "black" | "blood"; title: string; line: string };

const cards: Record<string, Card> = {
  cover: { tone: "metal", title: site.title, line: `${site.owner}, ${site.role}` },
  contents: { tone: "black", title: "Contents", line: `Every project by ${site.owner} in this issue` },
  profile: { tone: "blood", title: site.owner, line: `${site.role}. A short Q&A` },
  contact: { tone: "black", title: "Get in touch.", line: `${site.owner}, ${site.role}` },
};
const tones = { versus: "blood", panorama: "metal", portrait: "black" } as const;

function article(slug: string): Card | undefined {
  const feature = findFeature(slug);
  if (!feature) return undefined;
  const { title, coverLine, layout } = feature;
  return { tone: tones[layout], title, line: isTodo(coverLine) ? "" : coverLine };
}

// Development only. `npm run social` photographs this page to make the link previews.
export default function SocialCard() {
  const { card: name = "" } = useParams();
  const card = cards[name] ?? article(name);
  if (!card) return null;
  const longest = Math.max(...card.title.split(" ").map((word) => word.length));
  return (
    <main id="main" className={`${styles.card} ${styles[card.tone]}`}>
      <div className={styles.words}>
        <h1 style={{ "--longest": longest } as CSSProperties}>{card.title}</h1>
        {card.line && <p>{card.line}</p>}
      </div>
      <div className={styles.art}>
        <AlcoveFrame>
          <img src={crown} alt="" />
        </AlcoveFrame>
      </div>
      <p className={styles.foot}>
        <span>
          {site.title}, issue {site.issue}
        </span>
        <span>By {site.owner}</span>
      </p>
    </main>
  );
}
