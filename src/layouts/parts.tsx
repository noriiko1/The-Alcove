import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { AlcoveFrame } from "../components/AlcoveFrame";
import { Fill, FillLink, Todo } from "../components/Fill";
import { Prose } from "../components/Prose";
import { ScreenshotFigure } from "../components/ScreenshotFigure";
import { Sticker } from "../components/Sticker";
import { type Entry, nextFeature } from "../content/projects";
import { type Feature, isTodo } from "../content/types";
import styles from "./parts.module.css";

// The pieces every article has. Each layout in this folder arranges them differently.
export type LayoutProps = { feature: Entry<Feature> };

export function Kicker({ feature }: LayoutProps) {
  return <p className={styles.kicker}>{feature.kind === "cover-story" ? "Cover story" : "Feature"}</p>;
}

/** Sized so its longest word, or the whole line, just fills the space it is given. */
export function Title({
  feature,
  finish,
  oneLine = false,
}: LayoutProps & { finish: "chrome" | "plain"; oneLine?: boolean }) {
  const { title } = feature;
  const longest = Math.max(...title.split(" ").map((word) => word.length));
  return (
    <h1
      className={`${styles.title} ${finish === "chrome" ? styles.chrome : ""} ${oneLine ? styles.oneLine : ""}`}
      style={{ "--longest": longest, "--all": title.length } as CSSProperties}
    >
      {title}
    </h1>
  );
}

export function LeadArt({ feature, empty }: LayoutProps & { empty: "deep" | "shallow" }) {
  const { screenshots, status } = feature;
  const lead = isTodo(screenshots) ? undefined : screenshots[0];
  return (
    <div className={styles.art}>
      {status === "in-progress" && <Sticker>In progress</Sticker>}
      {lead ? (
        <ScreenshotFigure shot={lead} lead />
      ) : (
        <>
          <AlcoveFrame depth={empty} />
          <p className={styles.missing}>
            <Todo>{isTodo(screenshots) ? screenshots.todo : "screenshot"}</Todo>
          </p>
        </>
      )}
    </div>
  );
}

/** Every screenshot after the lead. `half` splits them between two facing columns. */
export function MoreShots({ feature, half }: LayoutProps & { half?: "first" | "second" }) {
  if (isTodo(feature.screenshots)) return null;
  const rest = feature.screenshots.slice(1);
  const middle = Math.ceil(rest.length / 2);
  const shots = half === "first" ? rest.slice(0, middle) : half === "second" ? rest.slice(middle) : rest;
  return shots.map((shot) => <ScreenshotFigure key={shot.src} shot={shot} />);
}

export function Intro({ feature }: LayoutProps) {
  return (
    <div>
      <p className={styles.headline}>
        <Fill value={feature.headline} />
      </p>
      <p className={styles.summary}>
        <Fill value={feature.summary} />
      </p>
      <p className={styles.credit}>
        <Fill value={feature.credit} />
      </p>
      <p className={styles.links}>
        <FillLink label="Demo" link={feature.links.demo} />
        <FillLink label="Code" link={feature.links.code} />
      </p>
    </div>
  );
}

export function Problem({ feature }: LayoutProps) {
  return <Prose heading="The problem" body={feature.problem} />;
}

export function Decision({ feature: { decision } }: LayoutProps) {
  return (
    <Prose
      heading={
        <>
          The hard part: <Fill value={decision.title} />
        </>
      }
      body={decision.body}
    />
  );
}

export function Result({ feature }: LayoutProps) {
  return <Prose heading="The result" body={feature.result} />;
}

export function NextUp({ feature }: LayoutProps) {
  const next = nextFeature(feature);
  return (
    <p className={styles.next}>
      Next: <Link to={`/features/${next.slug}`} viewTransition>{next.title}</Link>, page {next.page}
    </p>
  );
}

/** An even vertical rhythm for a page made of several parts. */
export function Stack({ children, pinned = false }: { children: ReactNode; pinned?: boolean }) {
  if (!pinned) return <div className={styles.stack}>{children}</div>;
  return (
    <div className={styles.track}>
      <div className={`${styles.stack} ${styles.pinned}`}>{children}</div>
    </div>
  );
}
